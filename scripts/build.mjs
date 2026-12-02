import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(new URL("../package.json", import.meta.url)));
const DIST = join(ROOT, "dist");
const STATIC_FILES = ["index.html", "styles.css", "app.js", "data.json"];

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });

for (const file of STATIC_FILES) {
  await cp(join(ROOT, file), join(DIST, file));
}
await cp(join(ROOT, "assets"), join(DIST, "assets"), { recursive: true });
await writeFile(join(DIST, ".nojekyll"), "", "utf8");

const data = JSON.parse(await readFile(join(ROOT, "data.json"), "utf8"));
const lessonCount = data.books.reduce(
  (total, book) =>
    total +
    book.units.reduce(
      (bookTotal, unit) => bookTotal + unit.lessons.length,
      0,
    ),
  0,
);

if (data.books.length !== 12) {
  throw new Error(`Expected 12 books, received ${data.books.length}`);
}
if (lessonCount !== 599) {
  throw new Error(`Expected 599 lessons, received ${lessonCount}`);
}

console.log(`Built static site: 12 books, ${lessonCount} lessons`);

