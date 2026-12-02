import { access, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(new URL("../package.json", import.meta.url)));
const REQUIRED_FILES = [
  "index.html",
  "styles.css",
  "app.js",
  "data.json",
  "assets/logo.png",
  "assets/favicon.ico",
  "assets/favicon-32.png",
  "assets/favicon-192.png",
  "assets/apple-touch-icon.png",
];

for (const file of REQUIRED_FILES) {
  await access(join(ROOT, file));
}

const data = JSON.parse(await readFile(join(ROOT, "data.json"), "utf8"));
const lessons = data.books.flatMap((book) =>
  book.units.flatMap((unit) => unit.lessons),
);

if (data.books.length !== 12) throw new Error("Expected 12 books");
if (lessons.length !== 599) throw new Error(`Expected 599 lessons, got ${lessons.length}`);

const primary = data.books.slice(0, 6);
const upper = data.books.slice(6);
if (primary.some((book) => book.edition_status !== "new")) {
  throw new Error("Grades 1-3 must use new-curriculum resources");
}
if (upper.some((book) => book.edition_status !== "legacy")) {
  throw new Error("Grades 4-6 must use official legacy resources");
}

for (const lesson of lessons) {
  if (!lesson.page_url.startsWith("https://basic.smartedu.cn/")) {
    throw new Error(`Invalid official lesson URL: ${lesson.page_url}`);
  }
  if (!lesson.thumbnail?.startsWith("https://")) {
    throw new Error(`Invalid lesson thumbnail: ${lesson.thumbnail}`);
  }
}

console.log(`Tests passed: ${data.books.length} books, ${lessons.length} lessons`);

