import { content, validateContent } from "../lib/content";
import fs from "node:fs";
import path from "node:path";

validateContent(content);
const forbidden = "\u2014";
const root = process.cwd();
const paths = ["content", "app", "components", "lib", "scripts"];
for (const directory of paths) {
  const visit = (entry: string) => fs.readdirSync(entry, { withFileTypes: true }).forEach((item) => {
    const target = path.join(entry, item.name);
    if (item.isDirectory()) return visit(target);
    if (/\.(ts|tsx|css|yml)$/.test(item.name) && fs.readFileSync(target, "utf8").includes(forbidden)) throw new Error(`Unicode em dash found in ${path.relative(root, target)}`);
  });
  visit(path.join(root, directory));
}
console.log("Portfolio content is valid and locale-complete.");
