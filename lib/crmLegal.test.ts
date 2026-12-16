import { test } from "node:test";
import assert from "node:assert/strict";
import { CRM_LEGAL_PATHS, crmLegalSections, type CrmLegalDoc } from "./crmLegal.ts";

const EMAIL = "owner@example.com";
const DOCS: CrmLegalDoc[] = ["privacy", "terms"];
const text = (doc: CrmLegalDoc, locale: "en" | "fr") =>
  crmLegalSections(doc, locale, EMAIL).flatMap((s) => s.body).join("\n");

test("crm legal: consent screen paths are stable", () => {
  assert.deepEqual(CRM_LEGAL_PATHS, {
    privacy: "/legal/crm-privacy",
    terms: "/legal/crm-terms",
  });
});

test("crm privacy: names the scopes, Limited Use, revocation and contact in both languages", () => {
  for (const locale of ["en", "fr"] as const) {
    const body = text("privacy", locale);
    for (const required of [
      "https://www.googleapis.com/auth/calendar.events",
      "https://www.googleapis.com/auth/calendar.freebusy",
      "https://developers.google.com/terms/api-services-user-data-policy",
      "https://myaccount.google.com/permissions",
      "Limited Use",
      "Supabase",
      "Anthropic",
      `mailto:${EMAIL}`,
    ]) {
      assert.ok(body.includes(required), `${locale}: ${required}`);
    }
  }
});

test("crm legal: languages match and internal links stay in their language", () => {
  for (const doc of DOCS) {
    const en = crmLegalSections(doc, "en", EMAIL);
    const fr = crmLegalSections(doc, "fr", EMAIL);
    assert.deepEqual(
      fr.map((s) => s.body.length),
      en.map((s) => s.body.length)
    );
    const internal = (body: string) => [...body.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
    assert.deepEqual(internal(text(doc, "fr")), internal(text(doc, "en")).map((href) => `/fr${href}`));
  }
});
