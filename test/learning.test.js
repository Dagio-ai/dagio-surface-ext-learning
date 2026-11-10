import { test } from "node:test";
import assert from "node:assert/strict";
import manifest from "../src/manifest.json" with { type: "json" };
import { definition } from "../src/definition.js";
import { execute } from "../src/server.js";

test("declares a native layout and a bar for an available command", () => {
  assert.equal(manifest.dataModule.id, definition.id);
  assert.equal(manifest.dataModule.version, definition.version);
  assert.equal(definition.views[0].renderer, "native-empty");
  for (const group of definition.actionBars[0].groups)
    for (const id of group.commands)
      assert.ok(Object.hasOwn(definition.commands, id));
});

test("copies the exact record reference through the native port", async () => {
  const target = { id: "d5fe1088-71d6-4cc6-9ce7-5bb3e81479c8", version: 2 };
  const result = await execute({
    command: "copy",
    target,
    ports: {
      copyRecord(record) {
        assert.deepEqual(record, target);
        return { records: [{ title: "Copy" }], count: 1 };
      },
    },
  });
  assert.deepEqual(definition.commands.copy.output.parse(result), result);
});
