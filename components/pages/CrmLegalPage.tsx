import { getCv } from "@/lib/content";
import { getMessages, type Locale } from "@/lib/i18n";
import {
  CRM_LEGAL_META,
  CRM_LEGAL_UPDATED,
  crmLegalSections,
  type CrmLegalDoc,
} from "@/lib/crmLegal";
import LegalArticle from "@/components/LegalArticle";
import InlineMarkdown from "@/components/InlineMarkdown";

export default async function CrmLegalPage({
  doc,
  locale,
}: {
  doc: CrmLegalDoc;
  locale: Locale;
}) {
  const cv = await getCv(locale);
  const t = getMessages(locale);

  return (
    <LegalArticle
      eyebrow={doc === "terms" ? t.crmTerms.eyebrow : t.privacy.eyebrow}
      title={CRM_LEGAL_META[locale][doc].title}
      updated={CRM_LEGAL_UPDATED[locale]}
      sections={crmLegalSections(doc, locale, cv.email).map((section) => ({
        title: section.title,
        body: section.body.map((markdown) => (
          <InlineMarkdown key={markdown} markdown={markdown} />
        )),
      }))}
    />
  );
}
