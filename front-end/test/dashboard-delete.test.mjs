import test from "node:test";
import assert from "node:assert/strict";

import { getDeleteDialogContent } from "../app/src/dashboard/dashboard-delete.ts";

test("provides custom delete dialog copy", () => {
  const content = getDeleteDialogContent("pengguna");

  assert.equal(content.title, "Hapus data pengguna?");
  assert.equal(content.description, "Data yang sudah dihapus tidak dapat dikembalikan.");
  assert.equal(content.cancelLabel, "Batal");
  assert.equal(content.confirmLabel, "Ya, Hapus");
});
