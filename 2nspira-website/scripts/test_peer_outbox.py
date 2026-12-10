import concurrent.futures
import datetime as dt
import unittest
from peer_custody import Outbox
from test_peer_custody import NOW, proposal


class OutboxTests(unittest.TestCase):
    def setUp(self):
        import tempfile
        from pathlib import Path
        self.temp = tempfile.TemporaryDirectory()
        self.path = Path(self.temp.name) / 'custody.sqlite3'
        self.outbox = Outbox(self.path)

    def tearDown(self):
        self.outbox.close()
        self.temp.cleanup()

    def enqueue(self, **changes):
        self.outbox.enqueue(proposal(**changes), 'brian', NOW)

    def test_restart_and_uncertain_send_never_reexported(self):
        self.enqueue()
        self.outbox.close()
        self.outbox = Outbox(self.path)
        packet = self.outbox.prepare_export('message-0001', NOW)
        self.assertEqual(packet['envelope'], proposal())
        self.assertFalse(packet['execution_allowed'])
        self.outbox.close()
        self.outbox = Outbox(self.path)
        with self.assertRaises(ValueError):
            self.outbox.prepare_export('message-0001', NOW)

    def test_enqueue_is_immutable_and_idempotent(self):
        self.enqueue()
        self.enqueue()
        with self.assertRaises(ValueError):
            self.enqueue(scope='changed')
        self.assertEqual(self.outbox.db.execute('SELECT count(*) FROM peer_outbox_v1').fetchone()[0], 1)

    def test_local_sender_and_expiry_denied(self):
        with self.assertRaises(ValueError):
            self.outbox.enqueue(proposal(), 'adam', NOW)
        self.enqueue()
        with self.assertRaises(ValueError):
            self.outbox.prepare_export('message-0001', NOW + dt.timedelta(days=2))
        self.assertEqual(self.outbox.db.execute('SELECT state FROM peer_outbox_v1').fetchone()[0], 'queued')

    def test_publication_evidence_is_issue_bound_and_not_receipt(self):
        self.enqueue()
        url = proposal()['issue'] + '#issuecomment-12345'
        with self.assertRaises(ValueError):
            self.outbox.record_publication('message-0001', url)
        self.outbox.prepare_export('message-0001', NOW)
        for bad in [url.replace('/175#', '/176#'), url + '/bad']:
            with self.assertRaises(ValueError):
                self.outbox.record_publication('message-0001', bad)
        self.outbox.record_publication('message-0001', url)
        self.outbox.record_publication('message-0001', url)
        with self.assertRaises(ValueError):
            self.outbox.record_publication('message-0001', url + '1')
        with self.assertRaises(ValueError):
            self.outbox.prepare_export('message-0001', NOW)

    def test_concurrent_exports_have_one_winner(self):
        self.enqueue()
        def export(_):
            box = Outbox(self.path)
            try:
                try:
                    box.prepare_export('message-0001', NOW)
                    return True
                except ValueError:
                    return False
            finally:
                box.close()
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            self.assertEqual(list(pool.map(export, range(16))).count(True), 1)

if __name__ == '__main__':
    unittest.main()
