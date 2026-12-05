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


def timestamp(value):
    if not isinstance(value, str) or not value.endswith("Z"):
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
    if not isinstance(envelope["issue"], str) or not ISSUE.fullmatch(envelope["issue"]):
        raise ValueError("organization issue required")
    if (not isinstance(envelope["scope"], str) or not envelope["scope"].strip()
            or len(envelope["scope"]) > 1000):
        raise ValueError("bounded scope required")
    if (not isinstance(envelope["evidence"], str)
            or not EVIDENCE.fullmatch(envelope["evidence"])):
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
