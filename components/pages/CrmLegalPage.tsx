import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { getCv } from "@/lib/content";
import { getMessages, type Locale } from "@/lib/i18n";
import {
  CRM_LEGAL_META,
  CRM_LEGAL_UPDATED,
  crmLegalSections,
  type CrmLegalDoc,
} from "@/lib/crmLegal";
import LegalArticle from "@/components/LegalArticle";

function Inline({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => <>{children}</>,
        code: ({ children }) => (
          <code className="break-all font-mono text-sm text-ink">{children}</code>
        ),
        a: ({ href = "", children }) => (
          <Link href={href} className="text-signal hover:underline">
            {children}
          </Link>
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}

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
          <Inline key={markdown} markdown={markdown} />
        )),
      }))}
    />
  );
}
