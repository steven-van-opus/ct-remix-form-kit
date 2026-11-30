import assert from "node:assert/strict";
import test from "node:test";
import { draftRequest } from "./draft.mjs";

test("normalizes a handoff and validates unsupported formats", () => {
  assert.deepEqual(draftRequest(new Map([
    ["title", " Studio North "], ["format", "Title card"], ["notes", " Keep the slate. "],
  ])), { title: "Studio North", format: "Title card", notes: "Keep the slate." });
  assert.throws(() => draftRequest(new Map([["title", "   "]])), /project name/);
  assert.throws(() => draftRequest(new Map([["title", "Draft"], ["format", "Invoice"]])), /available format/);
});
