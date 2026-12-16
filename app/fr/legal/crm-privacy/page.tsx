import type { Metadata } from "next";
import CrmLegalPage from "@/components/pages/CrmLegalPage";
import { CRM_LEGAL_META } from "@/lib/crmLegal";

export const metadata: Metadata = {
  title: `${CRM_LEGAL_META.fr.privacy.title} — Alexandre Hennequin`,
  description: CRM_LEGAL_META.fr.privacy.description,
};

export default function Page() {
  return <CrmLegalPage doc="privacy" locale="fr" />;
}
