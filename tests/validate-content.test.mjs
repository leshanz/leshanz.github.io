import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isValidIsoDate,
  validateContent,
  validatePublications,
  validateRecords,
  validateTalks,
  validateUrls,
} from "../scripts/validate-content.mjs";

function makePublication(overrides = {}) {
  return {
    id: "pub-1",
    title: "Sample Quantum Magnetism Paper",
    authors: "L Zhao, C Broholm, et al.",
    venue: "Physical Review B",
    year: 2026,
    citations: 1,
    scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&citation_for_view=abc:pub-1",
    journalUrl: "https://doi.org/10.1103/example",
    ...overrides,
  };
}

function makeTalk(overrides = {}) {
  return {
    id: "talk-1",
    title: "Sample Conference Talk",
    event: "APS Global Physics Summit",
    location: "Denver, CO, USA",
    date: "2026-03-15",
    type: "Contributed talk",
    url: "https://example.com/event",
    ...overrides,
  };
}

describe("isValidIsoDate", () => {
  it("accepts valid ISO calendar dates including leap days", () => {
    assert.equal(isValidIsoDate("2026-03-15"), true);
    assert.equal(isValidIsoDate("2024-02-29"), true);
  });

  it("rejects malformed strings and nonexistent calendar dates", () => {
    assert.equal(isValidIsoDate("2026-3-15"), false);
    assert.equal(isValidIsoDate("2026/03/15"), false);
    assert.equal(isValidIsoDate("2025-02-29"), false);
    assert.equal(isValidIsoDate("2026-02-30"), false);
    assert.equal(isValidIsoDate("2026-13-01"), false);
  });
});

describe("validateRecords and validateUrls", () => {
  it("rejects non-arrays, missing required fields, and duplicate IDs", () => {
    assert.throws(() => validateRecords(null, "items", ["id"]), /must be an array/);
    assert.throws(
      () => validateRecords([{ id: "a", title: "" }], "items", ["id", "title"]),
      /missing required field "title"/,
    );
    assert.throws(
      () => validateRecords([{ id: "dup" }, { id: "dup" }], "items", ["id"]),
      /duplicate id "dup"/,
    );
  });

  it("accepts HTTP(S) and empty optional URLs, and rejects invalid protocols", () => {
    assert.doesNotThrow(() =>
      validateUrls([{ url: "https://example.com", slidesUrl: "" }], "talks", ["url", "slidesUrl"]),
    );
    assert.throws(
      () => validateUrls([{ url: "javascript:alert(1)" }], "talks", ["url"]),
      /must be an HTTP\(S\) URL/,
    );
    assert.throws(
      () => validateUrls([{ url: "not-a-url" }], "talks", ["url"]),
      /must be an HTTP\(S\) URL/,
    );
  });
});

describe("validatePublications", () => {
  it("accepts valid publications ordered newest to oldest", () => {
    assert.doesNotThrow(() =>
      validatePublications([
        makePublication({ id: "p-2026", year: 2026 }),
        makePublication({ id: "p-2025", year: 2025 }),
      ]),
    );
  });

  it("rejects out-of-order publication years", () => {
    assert.throws(
      () =>
        validatePublications([
          makePublication({ id: "p-2025", year: 2025 }),
          makePublication({ id: "p-2026", year: 2026 }),
        ]),
      /newest to oldest/,
    );
  });

  it("rejects ellipsis in authors instead of et al.", () => {
    assert.throws(
      () => validatePublications([makePublication({ authors: "L Zhao, ..." })]),
      /et al\./,
    );
    assert.throws(
      () => validatePublications([makePublication({ authors: "L Zhao, …" })]),
      /et al\./,
    );
  });

  it("rejects preprintUrl fields and arxiv.org journal URLs", () => {
    assert.throws(
      () =>
        validatePublications([
          makePublication({ preprintUrl: "https://arxiv.org/abs/2601.00001" }),
        ]),
      /preprint URL/,
    );
    assert.throws(
      () =>
        validatePublications([
          makePublication({ journalUrl: "https://arxiv.org/abs/2601.00001" }),
        ]),
      /preprint URL/,
    );
  });
});

describe("validateTalks", () => {
  it("accepts valid talks and rejects invalid ISO dates", () => {
    assert.doesNotThrow(() => validateTalks([makeTalk()]));
    assert.throws(
      () => validateTalks([makeTalk({ date: "2026-02-30" })]),
      /valid ISO YYYY-MM-DD date/,
    );
  });
});

describe("repository content validation", () => {
  it("validates current publications, talks, and referenced public assets", async () => {
    const result = await validateContent();
    assert.ok(result.publicationCount > 0);
    assert.ok(result.talkCount > 0);
    assert.ok(result.assetCount >= 5);
  });
});
