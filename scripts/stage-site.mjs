import { cp, mkdir, rm } from "node:fs/promises";

const publish = new URL("../dist/", import.meta.url);
await rm(publish, { recursive: true, force: true });
await mkdir(publish, { recursive: true });

for (const path of ["index.html", "auth.js", "robots.txt", "sitemap.xml", "social-card.png", "assets"]) {
  await cp(new URL(`../${path}`, import.meta.url), new URL(path, publish), { recursive: true });
}
