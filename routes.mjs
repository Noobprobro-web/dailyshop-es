import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
const read = (f) =>
  JSON.parse(readFileSync("src/" + f + ".json", "utf8").replace(/^\uFEFF/, ""));
const slug = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-");
for (const path of [
  "catalogo",
  ...Object.keys(read("pages")),
  ...read("list").flatMap(([n, c]) => [slug(n), "categoria/" + slug(c)]),
]) {
  mkdirSync("dist/" + path, { recursive: true });
  copyFileSync("dist/index.html", "dist/" + path + "/index.html");
}
copyFileSync("dist/index.html", "dist/404.html");
