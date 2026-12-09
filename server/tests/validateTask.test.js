import test from "node:test";
import assert from "node:assert/strict";
import { validateTask } from "../src/middleware/validateTask.js";

test("valid task has no validation errors", () => {
  assert.deepEqual(validateTask({ title: "Read DBMS", description: "Chapter 1" }), {});
});
test("empty title is rejected", () => {
  assert.equal(validateTask({ title: " " }).title, "Task title is required");
});
test("invalid status is rejected", () => {
  assert.ok(validateTask({ title: "Study", status: "Doing" }).status);
});
test("long description is rejected", () => {
  assert.ok(validateTask({ title: "Study", description: "x".repeat(501) }).description);
});