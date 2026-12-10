import concurrent.futures
import datetime as dt
import pathlib
import sqlite3
import tempfile
import unittest
from peer_custody import Custody

NOW = dt.datetime(2026, 12, 5, 22, 0, tzinfo=dt.timezone.utc)

def proposal(**changes):
    value = dict(message_id="message-0001", correlation_id="request-0001",
                 sender="brian", recipient="adam",
                 issue="https://github.com/2NspiraOpsTeam/2nspira-website/issues/175",
                 scope="Review bounded nonsecret implementation evidence",
                 created_at="2026-12-05T21:00:00Z", expires_at="2026-12-06T21:00:00Z",
                 attempt=0, status="proposal",
                 evidence="https://github.com/2NspiraOpsTeam/2nspira-website/issues/175#issuecomment-7445151275")
    return value | changes

class Tests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.path = pathlib.Path(self.temp.name) / "intake.sqlite3"
        self.custody = Custody(self.path)

    def tearDown(self):
        self.custody.close()
        self.temp.cleanup()

    def receive(self, **changes):
        return self.custody.receive(proposal(**changes), "adam", NOW)

    def test_receipt_is_never_authority(self):
        result = self.receive()
        self.assertFalse(result["authenticated"])
        self.assertFalse(result["execution_allowed"])
        self.assertEqual(result["status"], "received_untrusted")
        self.assertEqual(result["correlation_id"], "request-0001")

    def test_restart_duplicate(self):
        self.assertFalse(self.receive()["duplicate"])
        self.custody.close()
        self.custody = Custody(self.path)
        self.assertTrue(self.receive()["duplicate"])

    def test_collision_denied(self):
        self.receive()
        with self.assertRaises(ValueError):
            self.receive(scope="Different instruction")
        self.assertTrue(self.receive()["duplicate"])

    def test_denials_have_no_custody_side_effect(self):
        for changes in [
            {"sender":"mallory"}, {"recipient":"maya"}, {"sender":"adam"},
            {"sender":[]}, {"recipient":None}, {"created_at":"invalidZ"},
            {"issue":"https://github.com/elsewhere/repo/issues/175"},
            {"evidence":"https://github.com.evil.test/2NspiraOpsTeam/repo"},
            {"scope":""}, {"scope":"x"*1001}, {"attempt":1}, {"attempt":True},
            {"status":"completed"}, {"created_at":"2026-12-06T21:00:00Z"},
            {"created_at":"2026-12-05T21:00:00"},
            {"created_at":"2026-12-05T21:00:00+05:00Z"}, {"expires_at":"2026-12-05T22:00:00Z"},
            {"expires_at":"2026-12-20T21:00:00Z"}, {"message_id":"bad"},
            {"command":"execute something"},
        ]:
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                self.receive(**changes)
        self.assertEqual(self.custody.db.execute("SELECT count(*) FROM peer_proposals_v1").fetchone()[0], 0)

    def test_noncanonical_links_denied_without_receipt(self):
        prefix = "https://github.com/2NspiraOpsTeam/"
        for field, suffix in [
            ("evidence", "../../elsewhere/repo"),
            ("evidence", "repo/../../../elsewhere/repo"),
            ("evidence", "./repo/issues/175"),
            ("evidence", "repo//issues/175"),
            ("evidence", "repo/%2e%2e/issues/175"),
            ("issue", "../issues/175"),
            ("issue", "./issues/175"),
        ]:
            with self.subTest(field=field, suffix=suffix), self.assertRaises(ValueError):
                self.receive(**{field: prefix + suffix})
        self.assertEqual(self.custody.db.execute(
            "SELECT count(*) FROM peer_proposals_v1").fetchone()[0], 0)

    def test_canonical_links_preserve_repo_punctuation_and_fragments(self):
        self.receive(
            issue="https://github.com/2NspiraOpsTeam/repo.name-test_1/issues/175",
            evidence="https://github.com/2NspiraOpsTeam/repo.name-test_1/blob/main/docs/a.md#scope")

    def test_expired_replay_denied_even_after_receipt(self):
        self.receive()
        with self.assertRaises(ValueError):
            self.custody.receive(proposal(), "adam", NOW + dt.timedelta(days=2))

    def test_existing_intake_table_untouched(self):
        self.custody.db.execute("CREATE TABLE assignments(number INTEGER PRIMARY KEY, state TEXT)")
        self.custody.db.execute("INSERT INTO assignments VALUES(175, 'in progress')")
        self.custody.db.commit()
        self.receive()
        self.assertEqual(self.custody.db.execute("SELECT * FROM assignments").fetchall(), [(175, "in progress")])

    def test_concurrent_receipt_one_winner(self):
        def receive(_):
            custody = Custody(self.path)
            try:
                return custody.receive(proposal(), "adam", NOW)["duplicate"]
            finally:
                custody.close()
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(receive, range(16)))
        self.assertEqual(results.count(False), 1)
        self.assertEqual(results.count(True), 15)

    def test_invalid_recipient_and_naive_clock(self):
        for recipient, now in [("unknown", NOW), ("adam", NOW.replace(tzinfo=None))]:
            with self.assertRaises(ValueError):
                self.custody.receive(proposal(), recipient, now)

if __name__ == "__main__":
    unittest.main()
