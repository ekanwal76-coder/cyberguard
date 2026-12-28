import { expect, test } from "vitest";
import { analyze } from "../lib/password";

test("short passwords are very weak", () => expect(analyze("ab1!").score).toBe(0));
test("common words cap the score", () => expect(analyze("MyPassword-is-very-long-2026").score).toBe(1));
test("repeats cap the score", () => expect(analyze("aaaaaaaaaaaaaaaaaaaa").score).toBe(1));
test("long passphrase is strong", () => expect(analyze("violet-harbor-mango-tunnel").label).toBe("Strong"));
