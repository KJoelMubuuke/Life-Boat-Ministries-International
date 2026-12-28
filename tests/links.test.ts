import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const sources = ["app", "components"].flatMap((folder) =>
  readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => readFileSync(join(folder, file), "utf8"))
);
const find = (pattern: RegExp) => [
  ...new Set(sources.flatMap((source) => [...source.matchAll(pattern)].map((match) => match[1]))),
];

it.each(find(/href="(\/[a-z-]*)"/g))("the page %s exists", (path) => {
  expect(existsSync(join("app", path, "page.tsx"))).toBe(true);
});

it.each(find(/["'](\/church\/[^"'$]+\.\w+)["']/g))("the image %s exists", (path) => {
  expect(existsSync(join("public", path))).toBe(true);
});
