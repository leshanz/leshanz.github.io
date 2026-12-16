import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  decodeHtml,
  isExcludedPublication,
  mergePublicationRecord,
  normalizeTitle,
  parseScholar,
  textFromHtml,
  titleSimilarity,
} from "../scripts/sync-publications.mjs";

describe("HTML decoding and title matching helpers", () => {
  it("decodes named, decimal, and hexadecimal HTML entities", () => {
    assert.equal(decodeHtml("A &amp; B &#39;C&#39; &#65; &#x42;"), "A & B 'C' A B");
  });

  it("extracts readable text and SVG aria-labels while collapsing whitespace", () => {
    const html = `<span>Spin&#32;</span><svg aria-label="1/2"><path /></svg>  <b>Chain</b>`;
    assert.equal(textFromHtml(html), "Spin 1/2 Chain");
  });

  it("normalizes titles and computes word-overlap similarity", () => {
    assert.equal(normalizeTitle("Quenched Disorder: YbZn2GaO5!"), "quenched disorder ybzn2gao5");
    assert.equal(
      titleSimilarity("Quenched disorder in YbZn2GaO5", "quenched disorder in ybzn2gao5"),
      1,
    );
    assert.ok(
      titleSimilarity("Quenched disorder in YbZn2GaO5", "Cosmic ray radio detection") < 0.2,
    );
  });
});

describe("parseScholar", () => {
  it("parses Scholar rows, normalizes ellipsis to et al., strips trailing year, and skips incomplete rows", () => {
    const html = `
      <table>
        <tr class="gsc_a_tr">
          <td class="gsc_a_t">
            <a href="/citations?view_op=view_citation&amp;hl=en&amp;user=IcP_P_sAAAAJ&amp;citation_for_view=IcP_P_sAAAAJ:ABC123" class="gsc_a_at">Quenched disorder in YbZn2GaO5</a>
            <div class="gs_gray">L Zhao, T Chen, ...</div>
            <div class="gs_gray">Physical Review B 113 (1), 014437, 2026</div>
          </td>
          <td class="gsc_a_c"><a class="gsc_a_ac gs_ibl">4</a></td>
          <td class="gsc_a_y"><span class="gsc_a_h gsc_a_hc gs_ibl">2026</span></td>
        </tr>
        <tr class="gsc_a_tr">
          <td class="gsc_a_t">
            <a href="/citations?view_op=view_citation&amp;citation_for_view=IcP_P_sAAAAJ:NOYEAR" class="gsc_a_at">Undated Draft</a>
            <div class="gs_gray">L Zhao</div>
            <div class="gs_gray">Preprint</div>
          </td>
          <td class="gsc_a_c"><a class="gsc_a_ac gs_ibl"></a></td>
          <td class="gsc_a_y"><span class="gsc_a_h gsc_a_hc gs_ibl"></span></td>
        </tr>
      </table>
    `;

    const parsed = parseScholar(html);
    assert.equal(parsed.length, 1);
    assert.deepEqual(parsed[0], {
      id: "ABC123",
      title: "Quenched disorder in YbZn2GaO5",
      authors: "L Zhao, T Chen, et al.",
      venue: "Physical Review B 113 (1), 014437",
      year: 2026,
      citations: 4,
      scholarUrl:
        "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=IcP_P_sAAAAJ&citation_for_view=IcP_P_sAAAAJ:ABC123",
    });
  });
});

describe("mergePublicationRecord", () => {
  it("applies override precedence and strips preprintUrl", () => {
    const merged = mergePublicationRecord(
      { id: "pub-1", preprintUrl: "https://arxiv.org/abs/0000.00000", doi: "10.0000/old" },
      { id: "pub-1", title: "Paper", citations: 5 },
      { doi: "10.0000/crossref", journalUrl: "https://doi.org/10.0000/crossref" },
      {
        doi: "10.0000/override",
        journalUrl: "https://journals.aps.org/prb/abstract/10.0000/override",
        summary: "Custom summary",
      },
    );

    assert.equal(merged.doi, "10.0000/override");
    assert.equal(merged.journalUrl, "https://journals.aps.org/prb/abstract/10.0000/override");
    assert.equal(merged.summary, "Custom summary");
    assert.equal(merged.citations, 5);
    assert.equal("preprintUrl" in merged, false);
  });

  it("identifies excluded publications via override.exclude", () => {
    assert.equal(isExcludedPublication({ exclude: true }), true);
    assert.equal(isExcludedPublication({ exclude: false }), false);
    assert.equal(isExcludedPublication({ title: "Override" }), false);
    assert.equal(isExcludedPublication(undefined), false);
  });
});
