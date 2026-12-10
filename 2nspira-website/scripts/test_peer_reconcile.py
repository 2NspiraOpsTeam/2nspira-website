import json
import unittest
import test_peer_outbox
from test_peer_custody import NOW, proposal


class ReconcileTests(unittest.TestCase):
    setUp = test_peer_outbox.OutboxTests.setUp
    tearDown = test_peer_outbox.OutboxTests.tearDown
    enqueue = test_peer_outbox.OutboxTests.enqueue
    def snapshot(self, **changes):
        packet = proposal()
        body = "<!-- peer-proposal-v1:message-0001 -->\n" + json.dumps(
            packet, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
        return dict(url=packet["issue"] + "#issuecomment-12345", body=body, **changes)

    def start(self):
        self.enqueue()
        self.outbox.prepare_export("message-0001", NOW)

    def state(self):
        return self.outbox.db.execute(
            "SELECT state,publication_url FROM peer_outbox_v1").fetchone()

    def test_match_restart_idempotency_and_no_authority(self):
        self.start()
        from peer_custody import Outbox
        self.outbox.close()
        self.outbox = Outbox(self.path)
        for _ in range(2):
            result = self.outbox.reconcile_snapshot("message-0001", [self.snapshot()])
            self.assertEqual(result["status"], "snapshot_match_unverified")
            for key in ("authenticated", "execution_allowed", "retry_allowed"):
                self.assertFalse(result[key])
        self.assertEqual(self.state(), ("published", self.snapshot()["url"]))
        with self.assertRaises(ValueError):
            self.outbox.prepare_export("message-0001", NOW)

    def test_absence_never_resets_uncertainty(self):
        self.start()
        self.assertEqual(self.outbox.reconcile_snapshot(
            "message-0001", [])["status"], "not_found")
        self.assertEqual(self.state(), ("uncertain", None))
        with self.assertRaises(ValueError):
            self.outbox.prepare_export("message-0001", NOW)

    def test_collisions_wrong_issue_and_duplicate_publications_are_atomic(self):
        self.start()
        original = self.snapshot()
        bad_body = dict(original, body=original["body"].replace('"proposal"', '"completed"'))
        wrong_issue = dict(original, url=original["url"].replace("/175#", "/176#"))
        other = dict(original, url=original["url"] + "1")
        for snapshot in ([original, bad_body], [wrong_issue], [original, other]):
            with self.assertRaises(ValueError):
                self.outbox.reconcile_snapshot("message-0001", snapshot)
            self.assertEqual(self.state(), ("uncertain", None))

    def test_snapshot_shape_and_queued_state_denied(self):
        self.enqueue()
        with self.assertRaises(ValueError):
            self.outbox.reconcile_snapshot("message-0001", [self.snapshot()])
        self.outbox.prepare_export("message-0001", NOW)
        for snapshot in (None, [self.snapshot()] * 1001, [{}],
                         [dict(self.snapshot(), body="x" * 65537)]):
            with self.assertRaises(ValueError):
                self.outbox.reconcile_snapshot("message-0001", snapshot)
            self.assertEqual(self.state(), ("uncertain", None))

    def test_competing_manual_and_snapshot_evidence_has_one_durable_winner(self):
        # Real independent connections race both evidence entry points. Conflicting
        # callers must not overwrite whichever URL first commits.
        import concurrent.futures
        import threading
        from peer_custody import Outbox

        self.start()
        barrier = threading.Barrier(8)
        original = self.snapshot()
        urls = (original["url"], original["url"] + "1")

        def publish(index):
            box = Outbox(self.path)
            url = urls[index % 2]
            try:
                barrier.wait(timeout=10)
                try:
                    if index < 4:
                        box.record_publication("message-0001", url)
                    else:
                        result = box.reconcile_snapshot(
                            "message-0001", [dict(original, url=url)])
                        for flag in ("authenticated", "execution_allowed", "retry_allowed"):
                            self.assertFalse(result[flag])
                    return url, True
                except ValueError:
                    return url, False
            finally:
                box.close()

        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(publish, range(8)))
        winner = self.state()[1]
        self.assertIn(winner, urls)
        self.assertEqual(sum(ok for _, ok in results), 4)
        for url, ok in results:
            self.assertEqual(ok, url == winner)
        self.outbox.close()
        self.outbox = Outbox(self.path)
        self.assertEqual(self.state(), ("published", winner))
        with self.assertRaises(ValueError):
            self.outbox.prepare_export("message-0001", NOW)

    def test_recorded_evidence_conflict_does_not_overwrite(self):
        self.start()
        original = self.snapshot()
        self.outbox.record_publication("message-0001", original["url"] + "1")
        before = self.state()
        with self.assertRaises(ValueError):
            self.outbox.reconcile_snapshot("message-0001", [original])
        self.assertEqual(self.state(), before)


if __name__ == "__main__":
    unittest.main()
