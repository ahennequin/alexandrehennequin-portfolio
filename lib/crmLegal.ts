// Legal pages of the owner's Lead CRM (crm.alexandrehennequin.com), linked from
// its Google OAuth consent screen. They describe what that application does with
// Google user data: keep them in step with it, and update both languages together.
// Paragraphs may hold Markdown links.

import type { Locale } from "./i18n";

export type CrmLegalDoc = "privacy" | "terms";
export type LegalSection = { title: string; body: string[] };

export const CRM_LEGAL_PATHS: Record<CrmLegalDoc, string> = {
  privacy: "/legal/crm-privacy",
  terms: "/legal/crm-terms",
};

export const CRM_LEGAL_META: Record<
  Locale,
  Record<CrmLegalDoc, { title: string; description: string }>
> = {
  en: {
    privacy: {
      title: "Lead CRM privacy policy",
      description:
        "How the Lead CRM application accesses, uses, stores, shares and deletes Google user data, including Google Calendar data.",
    },
    terms: {
      title: "Lead CRM terms of use",
      description:
        "Terms of use of Lead CRM, Alexandre Hennequin's private, single-user application.",
    },
  },
  fr: {
    privacy: {
      title: "Lead CRM — politique de confidentialité",
      description:
        "Comment l'application Lead CRM accède aux données utilisateur Google, dont celles de Google Agenda, les utilise, les conserve, les transmet et les supprime.",
    },
    terms: {
      title: "Lead CRM — conditions d'utilisation",
      description:
        "Conditions d'utilisation de Lead CRM, l'application privée et mono-utilisateur d'Alexandre Hennequin.",
    },
  },
};

export const CRM_LEGAL_UPDATED: Record<Locale, string> = {
  en: "Last updated: 16 December 2026",
  fr: "Dernière mise à jour : 16 décembre 2026",
};

const APP_URL = "https://crm.alexandrehennequin.com";
const POLICY_URL =
  "https://developers.google.com/terms/api-services-user-data-policy";
const PERMISSIONS_URL = "https://myaccount.google.com/permissions";

export function crmLegalSections(
  doc: CrmLegalDoc,
  locale: Locale,
  email: string
): LegalSection[] {
  return SECTIONS[doc][locale](email);
}

// Summary shown on the site privacy page (/privacy), the URL registered on the
// Google consent screen.
export function crmPrivacySummary(locale: Locale): LegalSection {
  return SUMMARY[locale];
}

const SUMMARY: Record<Locale, LegalSection> = {
  en: {
    title: "Lead CRM application and Google user data",
    body: [
      "Lead CRM is my private, single-user application: only I can sign in, and it connects to my own Google account.",
      "Data accessed: my name, email address and profile picture at sign-in; my Google Calendar's free/busy times and events, including their guests.",
      "Purpose: only to schedule and prepare my own meetings.",
      "Google user data is never sold, never shared for advertising and never used to train AI models. It is passed only to the service providers and tools needed to run these features.",
      `Lead CRM's use and transfer to any other app of information received from Google APIs adheres to the [Google API Services User Data Policy](${POLICY_URL}), including the Limited Use requirements.`,
      `Access can be revoked in Lead CRM's Settings or on the Google account's [third-party access page](${PERMISSIONS_URL}).`,
      `Full details: [Lead CRM privacy policy](${CRM_LEGAL_PATHS.privacy}).`,
    ],
  },
  fr: {
    title: "Application Lead CRM et données utilisateur Google",
    body: [
      "Lead CRM est mon application privée et mono-utilisateur : je suis seul à pouvoir m'y connecter et elle se connecte à mon propre compte Google.",
      "Données consultées : mon nom, mon adresse email et ma photo de profil à la connexion ; les disponibilités et les événements de mon Google Agenda, invités compris.",
      "Finalité : uniquement planifier et préparer mes propres rendez-vous.",
      "Les données utilisateur Google ne sont jamais vendues, jamais partagées à des fins publicitaires et jamais utilisées pour entraîner des modèles d'IA. Elles ne sont transmises qu'aux prestataires et outils nécessaires à ces fonctions.",
      `L'utilisation par Lead CRM des informations reçues des API Google, et leur transfert à toute autre application, respectent le [règlement Google API Services User Data Policy](${POLICY_URL}), y compris les exigences d'utilisation limitée (Limited Use).`,
      `L'accès peut être retiré dans les réglages (Settings) de Lead CRM ou depuis la [page des accès tiers](${PERMISSIONS_URL}) du compte Google.`,
      `Détails complets : [politique de confidentialité de Lead CRM](/fr${CRM_LEGAL_PATHS.privacy}).`,
    ],
  },
};

const SECTIONS: Record<
  CrmLegalDoc,
  Record<Locale, (email: string) => LegalSection[]>
> = {
  privacy: {
    en: (email) => [
      {
        title: "The application",
        body: [
          `Lead CRM ([crm.alexandrehennequin.com](${APP_URL})) is a private tool that Alexandre Hennequin, independent AI & Data Science consultant in Marseille, France, built and runs for their own use. Only its owner can sign in; it is not offered to anyone else.`,
          "This policy covers how Lead CRM handles Google user data. How data about professional contacts and visitors of this site is processed is described in the [site privacy policy](/privacy).",
        ],
      },
      {
        title: "Google user data accessed",
        body: [
          "Sign-in with Google gives Lead CRM the owner's name, email address and profile picture, used only to check that the person signing in is the owner.",
          "Lead CRM also connects to the owner's own Google Calendar, with offline access, using two scopes:",
          "`https://www.googleapis.com/auth/calendar.freebusy`: to read when the owner is free or busy.",
          "`https://www.googleapis.com/auth/calendar.events`: to read, create, update and delete calendar events, including their title, time, description, location and guests.",
        ],
      },
      {
        title: "Why it is used",
        body: [
          "Only to schedule and prepare the owner's own meetings: proposing free time slots, holding proposed times, detecting new, changed and cancelled bookings, matching a booking to a contact (creating the contact from the guest's name and email if needed), and writing a short preparation note for a call into the owner's calendar.",
        ],
      },
      {
        title: "Storage and security",
        body: [
          "The Google refresh token is stored server-side, encrypted (AES-256-GCM). It never reaches the browser.",
          "The token, booking and held-time records (event identifier and times) and the contact details and notes taken from bookings are kept in the application's database, hosted by Supabase in the European Union. The web application is hosted by Vercel, and its background tasks run on the owner's own computer. Connections are encrypted and access requires the owner's sign-in.",
        ],
      },
      {
        title: "Sharing",
        body: [
          "Google user data is never sold, never used for advertising and never used to train AI models, whether generalised or personalised.",
          "It is transferred only as needed to provide the features above: to the hosting providers named above; to the email provider, for messages the application sends about meetings; to Anthropic's AI service, which processes text to draft replies and prepare calls; and to the owner's private knowledge base, which keeps summaries of exchanges, bookings included. It is otherwise disclosed only if the law requires it.",
        ],
      },
      {
        title: "Google Limited Use",
        body: [
          `Lead CRM's use and transfer to any other app of information received from Google APIs adheres to the [Google API Services User Data Policy](${POLICY_URL}), including the Limited Use requirements.`,
        ],
      },
      {
        title: "Revoking access",
        body: [
          "The owner can disconnect Google Calendar at any time in Lead CRM's Settings: the stored token is deleted and Lead CRM asks Google to revoke it.",
          `Access can also be removed from the Google account's [third-party access page](${PERMISSIONS_URL}).`,
        ],
      },
      {
        title: "Retention and deletion",
        body: [
          "The token is kept until Calendar is disconnected. Booking records and contact data are deleted with the contact's record, at the latest 3 years after the last exchange, or earlier on request. Disconnecting does not by itself delete these records. Database backups may hold deleted data until the backup is deleted.",
          "Events in Google Calendar stay in the owner's Google account, under the owner's control.",
        ],
      },
      {
        title: "Contact",
        body: [
          `To ask a question or request deletion, including if you were a guest at one of these meetings, write to [${email}](mailto:${email}) or use the [contact page](/contact).`,
        ],
      },
    ],
    fr: (email) => [
      {
        title: "L'application",
        body: [
          `Lead CRM ([crm.alexandrehennequin.com](${APP_URL})) est un outil privé qu'Alexandre Hennequin, consultant indépendant en IA et Data Science à Marseille, a développé et exploite pour son propre usage. Seul son propriétaire peut s'y connecter ; l'application n'est proposée à personne d'autre.`,
          "Cette politique décrit le traitement des données utilisateur Google par Lead CRM. Le traitement des données sur les contacts professionnels et les visiteurs de ce site est décrit dans la [politique de confidentialité du site](/fr/privacy).",
        ],
      },
      {
        title: "Données utilisateur Google consultées",
        body: [
          "La connexion avec Google fournit à Lead CRM le nom, l'adresse email et la photo de profil du propriétaire, utilisés uniquement pour vérifier que la personne qui se connecte est bien le propriétaire.",
          "Lead CRM se connecte aussi au Google Agenda du propriétaire, avec un accès hors connexion, au moyen de deux autorisations (scopes) :",
          "`https://www.googleapis.com/auth/calendar.freebusy` : lire les disponibilités du propriétaire.",
          "`https://www.googleapis.com/auth/calendar.events` : lire, créer, modifier et supprimer des événements, y compris leur titre, horaire, description, lieu et invités.",
        ],
      },
      {
        title: "Finalité",
        body: [
          "Uniquement planifier et préparer les rendez-vous du propriétaire : proposer des créneaux libres, réserver les créneaux proposés, détecter les réservations nouvelles, modifiées ou annulées, rattacher une réservation à un contact (en créant au besoin le contact à partir du nom et de l'email de l'invité) et écrire dans l'agenda du propriétaire une courte note de préparation d'appel.",
        ],
      },
      {
        title: "Conservation et sécurité",
        body: [
          "Le jeton d'actualisation Google est conservé côté serveur, chiffré (AES-256-GCM). Il n'est jamais transmis au navigateur.",
          "Le jeton, les réservations et créneaux retenus (identifiant et horaires de l'événement) ainsi que les coordonnées et notes issues des réservations sont conservés dans la base de données de l'application, hébergée par Supabase dans l'Union européenne. L'application web est hébergée par Vercel et ses tâches de fond s'exécutent sur l'ordinateur du propriétaire. Les connexions sont chiffrées et l'accès exige la connexion du propriétaire.",
        ],
      },
      {
        title: "Partage",
        body: [
          "Les données utilisateur Google ne sont jamais vendues, jamais utilisées à des fins publicitaires et jamais utilisées pour entraîner des modèles d'IA, généralistes ou personnalisés.",
          "Elles ne sont transmises que dans la mesure nécessaire aux fonctions ci-dessus : aux hébergeurs cités ; au fournisseur d'email, pour les messages que l'application envoie au sujet des rendez-vous ; au service d'IA d'Anthropic, qui traite du texte pour rédiger des réponses et préparer les appels ; et à la base de connaissances privée du propriétaire, qui conserve des résumés des échanges, réservations comprises. Elles ne sont sinon communiquées que si la loi l'exige.",
        ],
      },
      {
        title: "Utilisation limitée (Google Limited Use)",
        body: [
          `L'utilisation par Lead CRM des informations reçues des API Google, et leur transfert à toute autre application, respectent le [règlement Google API Services User Data Policy](${POLICY_URL}), y compris les exigences d'utilisation limitée (Limited Use).`,
        ],
      },
      {
        title: "Retirer l'accès",
        body: [
          "Le propriétaire peut déconnecter Google Agenda à tout moment dans les réglages (Settings) de Lead CRM : le jeton conservé est supprimé et Lead CRM demande à Google de le révoquer.",
          `L'accès peut aussi être retiré depuis la [page des accès tiers](${PERMISSIONS_URL}) du compte Google.`,
        ],
      },
      {
        title: "Durée de conservation et suppression",
        body: [
          "Le jeton est conservé jusqu'à la déconnexion de l'agenda. Les réservations et les données de contact sont supprimées avec la fiche du contact, au plus tard 3 ans après le dernier échange, ou plus tôt sur demande. La déconnexion ne supprime pas à elle seule ces données. Les sauvegardes de la base peuvent contenir des données supprimées jusqu'à la suppression de la sauvegarde.",
          "Les événements de Google Agenda restent dans le compte Google du propriétaire, sous son contrôle.",
        ],
      },
      {
        title: "Contact",
        body: [
          `Pour toute question ou demande de suppression, y compris si vous avez été invité à l'un de ces rendez-vous, écrivez à [${email}](mailto:${email}) ou utilisez la [page de contact](/fr/contact).`,
        ],
      },
    ],
  },
  terms: {
    en: (email) => [
      {
        title: "The service",
        body: [
          `These terms apply to Lead CRM ([crm.alexandrehennequin.com](${APP_URL})), a private customer relationship tool that Alexandre Hennequin, independent consultant in Marseille, France, runs to manage their own prospecting and meetings.`,
        ],
      },
      {
        title: "Who may use it",
        body: [
          "Lead CRM is for its owner only. No account is offered to anyone else, and any attempt to access it without authorisation is prohibited.",
        ],
      },
      {
        title: "Google services",
        body: [
          `Lead CRM connects to the owner's Google account and Google Calendar. Google's own terms apply to those services. How Google user data is handled is set out in the [Lead CRM privacy policy](${CRM_LEGAL_PATHS.privacy}).`,
          "The owner can disconnect Google Calendar at any time.",
        ],
      },
      {
        title: "Availability and liability",
        body: [
          "Lead CRM is provided as is, for the owner's own use, with no guarantee of availability or fitness for a particular purpose. To the extent the law allows, no liability is accepted for loss arising from its use or unavailability. Nothing here limits rights that the law does not allow to be limited, including data protection rights.",
        ],
      },
      {
        title: "Changes and governing law",
        body: [
          "These terms may change; the date above shows the current version. They are governed by French law.",
        ],
      },
      {
        title: "Contact",
        body: [
          `Questions: [${email}](mailto:${email}) or the [contact page](/contact).`,
        ],
      },
    ],
    fr: (email) => [
      {
        title: "Le service",
        body: [
          `Ces conditions s'appliquent à Lead CRM ([crm.alexandrehennequin.com](${APP_URL})), un outil privé de gestion de la relation client qu'Alexandre Hennequin, consultant indépendant à Marseille, exploite pour gérer sa propre prospection et ses rendez-vous.`,
        ],
      },
      {
        title: "Qui peut l'utiliser",
        body: [
          "Lead CRM est réservé à son propriétaire. Aucun compte n'est proposé à d'autres personnes et toute tentative d'accès non autorisé est interdite.",
        ],
      },
      {
        title: "Services Google",
        body: [
          `Lead CRM se connecte au compte Google et au Google Agenda du propriétaire. Les conditions de Google s'appliquent à ces services. Le traitement des données utilisateur Google est décrit dans la [politique de confidentialité de Lead CRM](/fr${CRM_LEGAL_PATHS.privacy}).`,
          "Le propriétaire peut déconnecter Google Agenda à tout moment.",
        ],
      },
      {
        title: "Disponibilité et responsabilité",
        body: [
          "Lead CRM est fourni en l'état, pour le seul usage de son propriétaire, sans garantie de disponibilité ni d'adéquation à un usage particulier. Dans les limites permises par la loi, aucune responsabilité n'est acceptée pour les pertes liées à son utilisation ou à son indisponibilité. Rien ici ne limite les droits que la loi ne permet pas de limiter, notamment en matière de protection des données.",
        ],
      },
      {
        title: "Modifications et droit applicable",
        body: [
          "Ces conditions peuvent évoluer ; la date ci-dessus indique la version en vigueur. Elles sont régies par le droit français.",
        ],
      },
      {
        title: "Contact",
        body: [
          `Questions : [${email}](mailto:${email}) ou la [page de contact](/fr/contact).`,
        ],
      },
    ],
  },
};
