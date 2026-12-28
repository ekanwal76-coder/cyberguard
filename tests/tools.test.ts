import { expect, test } from "vitest";
import { generate, sets } from "../lib/generator";
import { inspectUrl } from "../lib/url";

test("generator respects length and types", () => {
  const p = generate(16, ["numbers", "symbols"]);
  expect(p).toHaveLength(16);
  expect([...p].every((c) => (sets.numbers + sets.symbols).includes(c))).toBe(true);
});
test("generator rejects bad options", () => expect(() => generate(4, [])).toThrow());
test("url shows the real host", () => expect(inspectUrl("http://bank.example@192.0.2.1")?.host).toBe("192.0.2.1"));
test("url rejects other schemes", () => expect(inspectUrl("ftp://example.com")).toBeNull());
