"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";
import { getMessages, localizedPath } from "@/lib/i18n";
import { CRM_LEGAL_PATHS } from "@/lib/crmLegal";

export default function SiteFooter({
  location,
  linkedin,
  github,
}: {
  location: string;
  linkedin: string;
  github: string;
}) {
  const pathname = usePathname();
  const locale = pathname.startsWith("/fr") ? "fr" : "en";
  const t = getMessages(locale);
  const contactHref = locale === "fr" ? "/fr/contact" : "/contact";
  const privacyHref = locale === "fr" ? "/fr/privacy" : "/privacy";
  const city = location.split(" — ")[0];

  return (
    <footer className="border-t border-graphite/20">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-6 py-8 font-mono text-xs text-graphite sm:flex-row sm:items-center sm:justify-between">
        <p className="sm:shrink-0">© {new Date().getFullYear()} Alexandre Hennequin — {city}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end">
          <Link href={contactHref} className="hover:text-signal">
            {t.footer.contact}
          </Link>
          <Link href={privacyHref} className="hover:text-signal">
            {t.footer.privacy}
          </Link>
          <Link
            href={localizedPath(locale, CRM_LEGAL_PATHS.privacy)}
            className="hover:text-signal"
          >
            {t.footer.crmPrivacy}
          </Link>
          <Link
            href={localizedPath(locale, CRM_LEGAL_PATHS.terms)}
            className="hover:text-signal"
          >
            {t.footer.crmTerms}
          </Link>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-signal"
          >
            <ExternalLinkIcon className="h-3 w-3" />
            {t.footer.linkedin}
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-signal"
          >
            <ExternalLinkIcon className="h-3 w-3" />
            {t.footer.github}
          </a>
        </div>
      </div>
    </footer>
  );
}
