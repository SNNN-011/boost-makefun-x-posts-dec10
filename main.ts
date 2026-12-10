import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const besideMain = path.join(here, "POSTS.json");
const inCwd = path.join(process.cwd(), "POSTS.json");
const sourcePath = fs.existsSync(besideMain) ? besideMain : inCwd;

const parsed: unknown = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
const urlPattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !urlPattern.test(post)) {
    process.exit(1);
  }
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/POSTS.json", JSON.stringify({ posts }, null, 2) + "\n");
