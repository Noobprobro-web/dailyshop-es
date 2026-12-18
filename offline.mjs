import { readFileSync as read, writeFileSync, readdirSync } from "node:fs";
const dir = "dist/assets/";
const files = readdirSync(dir);
const data = (p, type) =>
  "data:" + type + ";base64," + read(p).toString("base64");
const css = read(dir + files.find((f) => f.endsWith(".css")), "utf8").replace(
  /url\(([^)]+\.woff2)\)/g,
  (_, url) => "url(" + data(dir + url.split("/").pop(), "font/woff2") + ")",
);
const js = read(dir + files.find((f) => f.endsWith(".js")), "utf8");
const images = Object.fromEntries(
  ["hero.webp", ...readdirSync("dist/img").map((f) => "img/" + f)].map((f) => [
    f,
    data("dist/" + f, "image/webp"),
  ]),
);
const html = read("dist/index.html", "utf8")
  .replace(/<script[^>]+><\/script>/, "")
  .replace(/<link[^>]+>/, () => "<style>" + css + "</style>")
  .replace(
    "</body>",
    () =>
      "<script>window.dailyMedia=" +
      JSON.stringify(images) +
      '</script><script type="module">' +
      js.replaceAll("</script", "<\\/script") +
      "</script></body>",
  );
writeFileSync("DailyShop.html", html);
