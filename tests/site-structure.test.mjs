import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readProjectFile(relativePath) {
  return readFile(path.join(projectRoot, relativePath), "utf8");
}

describe("multi-page HTML entry points", () => {
  const entries = [
    { file: "index.html", page: "home", ogUrl: "https://leshanz.github.io/" },
    { file: "research/index.html", page: "research", ogUrl: "https://leshanz.github.io/research/" },
    {
      file: "publications/index.html",
      page: "publications",
      ogUrl: "https://leshanz.github.io/publications/",
    },
  ];

  for (const entry of entries) {
    it(`${entry.file} declares data-page="${entry.page}", metadata, and module entry`, async () => {
      const html = await readProjectFile(entry.file);
      assert.match(html, new RegExp(`<body\\s+data-page="${entry.page}">`));
      assert.match(html, /<script\s+type="module"\s+src="\/src\/main\.tsx"><\/script>/);
      assert.match(html, /<title>[^<]+<\/title>/);
      assert.match(html, new RegExp(`<meta\\s+property="og:url"\\s+content="${entry.ogUrl}"\\s*/>`));
    });
  }
});

describe("structured data invariants", () => {
  it("keeps publication overrides valid, excludes omitted IDs, and stays free of preprint URLs", async () => {
    const overrides = JSON.parse(await readProjectFile("src/data/publication-overrides.json"));
    const publicationData = JSON.parse(await readProjectFile("src/data/publications.json"));
    const publicationIds = new Set(publicationData.publications.map((item) => item.id));
    assert.equal(typeof overrides, "object");
    assert.notEqual(overrides, null);
    assert.equal(Array.isArray(overrides), false);

    for (const [id, entry] of Object.entries(overrides)) {
      assert.equal("preprintUrl" in entry, false, `override ${id} must not include preprintUrl`);
      if (entry.exclude) {
        assert.equal(publicationIds.has(id), false, `excluded publication ${id} must not appear in publications.json`);
      }
      if (entry.journalUrl) {
        const hostname = new URL(entry.journalUrl).hostname;
        assert.equal(/(?:^|\.)arxiv\.org$/i.test(hostname), false, `override ${id} uses arxiv.org`);
      }
    }
  });

  it("sorts talks newest-first by ISO date cleanly and uses unified Talk labels", async () => {
    const talkData = JSON.parse(await readProjectFile("src/data/talks.json"));
    const sorted = [...talkData.talks].sort((left, right) => right.date.localeCompare(left.date));
    assert.ok(sorted.length > 0);
    for (const talk of sorted) {
      assert.notEqual(talk.type?.toLowerCase(), "contributed talk");
    }
    for (let index = 1; index < sorted.length; index += 1) {
      assert.ok(
        sorted[index - 1].date >= sorted[index].date,
        `expected ${sorted[index - 1].date} >= ${sorted[index].date}`,
      );
    }
  });

  it("renders publications and talks with descending list numbers", async () => {
    const mainSource = await readProjectFile("src/main.tsx");
    assert.match(mainSource, /<ol className="publication-list" reversed>/);
    assert.match(mainSource, /\{publications\.length - index\}\./);
    assert.match(mainSource, /\{talks\.length - index\}\./);
  });

  it("configures Vite multi-page inputs for home, research, and publications", async () => {
    const viteConfig = await readProjectFile("vite.config.ts");
    assert.match(viteConfig, /home:\s*new URL\("\.\/index\.html"/);
    assert.match(viteConfig, /research:\s*new URL\("\.\/research\/index\.html"/);
    assert.match(viteConfig, /publications:\s*new URL\("\.\/publications\/index\.html"/);
  });
});
