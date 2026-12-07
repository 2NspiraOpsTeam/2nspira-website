"""Local abrupt-process-loss checks, not live host/reboot acceptance."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from peer_custody import Custody, Outbox
from test_peer_custody import NOW, proposal


class CrashRecoveryTests(unittest.TestCase):
    def crash_worker(self, path, operation):
        # os._exit bypasses close/context-manager/finalizer cleanup.
        source = """
import datetime as dt
import json
import os
import sys
from peer_custody import Custody, Outbox
path, raw, clock, operation = sys.argv[1:]
packet = json.loads(raw)
now = dt.datetime.fromisoformat(clock)
if operation == 'export':
    box = Outbox(path)
    box.enqueue(packet, 'brian', now)
    box.prepare_export(packet['message_id'], now)
elif operation == 'receive':
    box = Custody(path)
    box.receive(packet, 'adam', now)
elif operation == 'uncommitted':
    box = Outbox(path)
    box.db.execute("BEGIN IMMEDIATE")
    box.db.execute("UPDATE peer_outbox_v1 SET state='uncertain'")
else:
    raise ValueError(operation)
os._exit(73)
"""
        result = subprocess.run(
            [sys.executable, "-c", source, str(path), json.dumps(proposal()),
             NOW.isoformat(), operation],
            cwd=Path(__file__).resolve().parent, capture_output=True, text=True,
            timeout=15)
        self.assertEqual(result.returncode, 73, result.stderr)

    def test_committed_export_survives_process_loss_without_resend(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "custody.sqlite3"
            self.crash_worker(path, "export")
            box = Outbox(path)
            try:
                self.assertEqual(box.db.execute(
                    "SELECT state FROM peer_outbox_v1").fetchone()[0], "uncertain")
                with self.assertRaises(ValueError):
                    box.prepare_export(proposal()["message_id"], NOW)
                box.enqueue(proposal(), "brian", NOW)
                with self.assertRaises(ValueError):
                    box.prepare_export(proposal()["message_id"], NOW)
            finally:
                box.close()

    def test_committed_receipt_survives_process_loss_without_second_receipt(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "custody.sqlite3"
            self.crash_worker(path, "receive")
            box = Custody(path)
            try:
                result = box.receive(proposal(), "adam", NOW)
                self.assertTrue(result["duplicate"])
                self.assertFalse(result["authenticated"])
                self.assertFalse(result["execution_allowed"])
                self.assertEqual(box.db.execute(
                    "SELECT count(*) FROM peer_proposals_v1").fetchone()[0], 1)
            finally:
                box.close()

    def test_uncommitted_transition_rolls_back_after_process_loss(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "custody.sqlite3"
            box = Outbox(path)
            box.enqueue(proposal(), "brian", NOW)
            box.close()
            self.crash_worker(path, "uncommitted")
            box = Outbox(path)
            try:
                self.assertEqual(box.db.execute(
                    "SELECT state FROM peer_outbox_v1").fetchone()[0], "queued")
                # Export was never exposed: prepare_export returns only after commit.
                packet = box.prepare_export(proposal()["message_id"], NOW)
                self.assertFalse(packet["execution_allowed"])
                with self.assertRaises(ValueError):
                    box.prepare_export(proposal()["message_id"], NOW)
            finally:
                box.close()


if __name__ == "__main__":
    unittest.main()
