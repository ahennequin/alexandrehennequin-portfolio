import type { Metadata } from "next";
import CrmLegalPage from "@/components/pages/CrmLegalPage";
import { CRM_LEGAL_META } from "@/lib/crmLegal";

export const metadata: Metadata = {
  title: `${CRM_LEGAL_META.fr.terms.title} — Alexandre Hennequin`,
  description: CRM_LEGAL_META.fr.terms.description,
};

export default function Page() {
  return <CrmLegalPage doc="terms" locale="fr" />;
}
