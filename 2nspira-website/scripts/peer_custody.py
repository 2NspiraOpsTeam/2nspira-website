"""Inert #175 proposal custody. No network, execution, authentication or scheduler.

Use an explicit SQLite path (a namespaced table can share the intake database).
GitHub comments/agent-name fields NEVER establish individual workload identity.
"""
import datetime as dt
import hashlib
import json
import re
import sqlite3

AGENTS = frozenset(("adam", "brian", "maya", "cleo", "dax"))
FIELDS = frozenset(("message_id", "correlation_id", "sender", "recipient", "issue",
                    "scope", "created_at", "expires_at", "attempt", "status", "evidence"))
ID = re.compile(r"[A-Za-z0-9_-]{8,128}")
ISSUE = re.compile(r"https://github[.]com/2NspiraOpsTeam/[A-Za-z0-9_.-]+/issues/[1-9][0-9]*")
EVIDENCE = re.compile(r"https://github[.]com/2NspiraOpsTeam/[A-Za-z0-9_./#-]+")


def canonical_org_link(value, pattern):
    # Reject browser-normalized path escapes, empty segments and dot-only repos.
    # The allowlist regex excludes percent encoding, backslashes and query text.
    if not isinstance(value, str) or not pattern.fullmatch(value):
        return False
    path = value.split("#", 1)[0].removeprefix("https://github.com/")
    return all(segment and segment not in (".", "..") for segment in path.split("/"))


def timestamp(value):
    if not isinstance(value, str) or not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:[.][0-9]{1,6})?Z", value):
        raise ValueError("UTC Z timestamp required")
    result = dt.datetime.fromisoformat(value[:-1] + "+00:00")
    return result


def validate(envelope, recipient, now):
    if now.tzinfo is None or now.utcoffset() != dt.timedelta(0):
        raise ValueError("UTC clock required")
    if not isinstance(envelope, dict) or set(envelope) != FIELDS:
        raise ValueError("exact envelope fields required")
    if any(not isinstance(envelope[field], str) for field in FIELDS - {"attempt"}):
        raise ValueError("string fields required")
    for field in ("message_id", "correlation_id"):
        if not isinstance(envelope[field], str) or not ID.fullmatch(envelope[field]):
            raise ValueError("invalid ID")
    if (recipient not in AGENTS or envelope["recipient"] != recipient
            or envelope["sender"] not in AGENTS or envelope["sender"] == recipient):
        raise ValueError("sender/recipient denied")
    if not canonical_org_link(envelope["issue"], ISSUE):
        raise ValueError("organization issue required")
    if (not isinstance(envelope["scope"], str) or not envelope["scope"].strip()
            or len(envelope["scope"]) > 1000):
        raise ValueError("bounded scope required")
    if not canonical_org_link(envelope["evidence"], EVIDENCE):
        raise ValueError("organization evidence required")
    if envelope["status"] != "proposal" or type(envelope["attempt"]) is not int or envelope["attempt"] != 0:
        raise ValueError("only initial untrusted proposals accepted")
    created, expires = timestamp(envelope["created_at"]), timestamp(envelope["expires_at"])
    if created > now or expires <= now or expires <= created or expires - created > dt.timedelta(days=7):
        raise ValueError("expired, future or excessive lifetime")
    encoded = json.dumps(envelope, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    if len(encoded.encode()) > 8192:
        raise ValueError("envelope too large")
    return encoded


class Custody:
    def __init__(self, path):
        self.db = sqlite3.connect(path, timeout=5)
        self.db.execute("""CREATE TABLE IF NOT EXISTS peer_proposals_v1 (
            message_id TEXT PRIMARY KEY, correlation_id TEXT NOT NULL,
            recipient TEXT NOT NULL, digest TEXT NOT NULL, envelope TEXT NOT NULL,
            received_at TEXT NOT NULL, status TEXT NOT NULL
            CHECK(status = 'received_untrusted'))""")

    def close(self):
        self.db.close()

    def receive(self, envelope, recipient, now):
        """Atomic receipt only. Never acknowledges acceptance/completion or executes."""
        encoded = validate(envelope, recipient, now)
        digest = hashlib.sha256(encoded.encode()).hexdigest()
        with self.db:
            cur = self.db.execute(
                "INSERT OR IGNORE INTO peer_proposals_v1 VALUES(?,?,?,?,?,?,?)",
                (envelope["message_id"], envelope["correlation_id"], recipient,
                 digest, encoded, now.isoformat(), "received_untrusted"))
            row = self.db.execute(
                "SELECT digest FROM peer_proposals_v1 WHERE message_id=?",
                (envelope["message_id"],)).fetchone()
            if row[0] != digest:
                raise ValueError("message ID collision; immutable envelope required")
        return {"message_id": envelope["message_id"],
                "correlation_id": envelope["correlation_id"],
                "status": "received_untrusted", "duplicate": cur.rowcount == 0,
                "authenticated": False, "execution_allowed": False}


class Outbox:
    """Durable manual-export custody; deliberately no network or retry worker.

    An uncertain send MUST remain uncertain until reconciled against GitHub.
    Preparing an export is not evidence of delivery or recipient receipt.
    """
    def __init__(self, path):
        self.db = sqlite3.connect(path, timeout=5)
        self.db.execute("""CREATE TABLE IF NOT EXISTS peer_outbox_v1 (
            message_id TEXT PRIMARY KEY, envelope TEXT NOT NULL,
            state TEXT NOT NULL CHECK(state IN ('queued','uncertain','published')),
            publication_url TEXT)""")

    def close(self):
        self.db.close()

    def enqueue(self, envelope, sender, now):
        if not isinstance(envelope, dict) or sender not in AGENTS or envelope.get("sender") != sender:
            raise ValueError("local sender mismatch")
        encoded = validate(envelope, envelope.get("recipient"), now)
        with self.db:
            self.db.execute("INSERT OR IGNORE INTO peer_outbox_v1 VALUES(?,?,'queued',NULL)",
                            (envelope["message_id"], encoded))
            row = self.db.execute("SELECT envelope FROM peer_outbox_v1 WHERE message_id=?",
                                  (envelope["message_id"],)).fetchone()
            if row[0] != encoded:
                raise ValueError("message ID collision")

    def prepare_export(self, message_id, now):
        # Commit uncertainty BEFORE exposing the packet to a future adapter.
        with self.db:
            row = self.db.execute("SELECT envelope,state FROM peer_outbox_v1 WHERE message_id=?",
                                  (message_id,)).fetchone()
            if not row or row[1] != "queued":
                raise ValueError("not queued; reconcile uncertain publication before retry")
            envelope = json.loads(row[0])
            validate(envelope, envelope["recipient"], now)
            changed = self.db.execute(
                "UPDATE peer_outbox_v1 SET state='uncertain' WHERE message_id=? AND state='queued'",
                (message_id,)).rowcount
            if changed != 1:
                raise ValueError("another exporter owns this packet")
        return {"marker": "<!-- peer-proposal-v1:" + message_id + " -->",
                "envelope": envelope, "authenticated": False, "execution_allowed": False}

    def reconcile_snapshot(self, message_id, comments):
        """Match a bounded caller-supplied snapshot, never authenticate or resend.

        Snapshot entries are {url, body}. Only an exact canonical packet counts;
        absence, collision or ambiguity leaves custody untouched. No clock gate:
        historical publication can be reconciled after envelope expiry.
        """
        if not isinstance(comments, list) or len(comments) > 1000:
            raise ValueError("bounded comment snapshot required")
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            row = self.db.execute(
                "SELECT envelope,state,publication_url FROM peer_outbox_v1 WHERE message_id=?",
                (message_id,)).fetchone()
            if not row or row[1] == "queued":
                raise ValueError("export required before reconciliation")
            envelope = json.loads(row[0])
            marker = "<!-- peer-proposal-v1:" + message_id + " -->"
            expected = marker + "\n" + row[0]
            matches = set()
            for comment in comments:
                if (not isinstance(comment, dict) or set(comment) != {"url", "body"}
                        or not all(isinstance(v, str) for v in comment.values())
                        or len(comment["body"]) > 65536):
                    raise ValueError("invalid snapshot entry")
                if marker not in comment["body"]:
                    continue
                if comment["body"] != expected:
                    raise ValueError("marker collision or changed packet")
                if not re.fullmatch(re.escape(envelope["issue"]) +
                                    r"#issuecomment-[1-9][0-9]*", comment["url"]):
                    raise ValueError("snapshot issue mismatch")
                matches.add(comment["url"])
            if len(matches) > 1:
                raise ValueError("multiple publications; manual reconciliation required")
            if matches:
                url = next(iter(matches))
                if row[1] == "published" and row[2] != url:
                    raise ValueError("conflicting publication URL")
                self.db.execute(
                    "UPDATE peer_outbox_v1 SET state=\'published\',publication_url=? WHERE message_id=?",
                    (url, message_id))
            return {"message_id": message_id,
                    "correlation_id": envelope["correlation_id"],
                    "status": "snapshot_match_unverified" if matches else "not_found",
                    "publication_url": next(iter(matches)) if matches else None,
                    "authenticated": False, "execution_allowed": False,
                    "retry_allowed": False}

    def record_publication(self, message_id, url):
        """Record caller-supplied evidence, NOT verified delivery or peer receipt.

        Uncertain outcomes have no reset/retry API: external reconciliation is
        mandatory. This inert increment cannot verify remote comment contents.
        """
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            row = self.db.execute("SELECT envelope,state,publication_url FROM peer_outbox_v1 WHERE message_id=?",
                                  (message_id,)).fetchone()
            if not row:
                raise ValueError("unknown message")
            issue = json.loads(row[0])["issue"]
            if not isinstance(url, str) or not re.fullmatch(re.escape(issue) + r"#issuecomment-[1-9][0-9]*", url):
                raise ValueError("publication must reference the addressed issue")
            if row[1] == "published" and row[2] == url:
                return
            if row[1] != "uncertain":
                raise ValueError("invalid publication transition")
            self.db.execute("UPDATE peer_outbox_v1 SET state='published',publication_url=? WHERE message_id=?",
                            (url, message_id))
