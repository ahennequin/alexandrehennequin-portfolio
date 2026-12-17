import assert from "node:assert/strict";
import { describe, it, test } from "node:test";
import { assertUniqueChunkIds, buildChunks, type Chunk } from "./chunks.ts";
import { getCv } from "./content.ts";
import { LOCALES } from "./i18n.ts";

function chunk(id: string, key: string): Chunk {
  return {
    id,
    text: key,
    metadata: { source: "cv", section: "Test", title: key, key, lang: "en" },
  };
}

describe("buildChunks", () => {
  it("gives every chunk a unique id, so no chunk overwrites another in Qdrant", async () => {
    const chunks = await buildChunks();
    const ids = chunks.map((c) => c.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  it("gives each degree its own point, even several from one institution", async () => {
    const chunks = await buildChunks();
    for (const locale of LOCALES) {
      const cv = await getCv(locale);
      const educationIds = chunks
        .filter((c) => c.metadata.lang === locale && c.metadata.section === "Education")
        .map((c) => c.id);
      assert.equal(
        new Set(educationIds).size,
        cv.education.length,
        `${locale}: education entries collapse onto fewer Qdrant points than degrees`
      );
    }
  });
});

describe("assertUniqueChunkIds", () => {
  it("accepts chunks with distinct ids", () => {
    assert.doesNotThrow(() =>
      assertUniqueChunkIds([chunk("a", "en-one"), chunk("b", "en-two")])
    );
  });

  it("throws and names both colliding keys when two chunks share an id", () => {
    assert.throws(
      () => assertUniqueChunkIds([chunk("a", "en-one"), chunk("a", "en-two")]),
      /en-one.*en-two/
    );
  });
});

test("experience chunks: Impact heading appears only when there are impact items", async () => {
  const chunks = await buildChunks();
  for (const lang of ["en", "fr"]) {
    const byKey = (slug: string) =>
      chunks.find((c) => c.metadata.key === `${lang}-cv-exp-${slug}`);
    const nosho = byKey("nosho");
    assert.ok(nosho);
    assert.doesNotMatch(nosho.text, /Impact:/);
    assert.match(byKey("o-kidia")?.text ?? "", /Impact:\n- /);
  }
});
