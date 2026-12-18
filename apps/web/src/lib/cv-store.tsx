import * as React from "react";

export type SkillLevel = "notions" | "operationnel" | "avance" | "expert";
export type SkillCategory = "metier" | "logiciel" | "tech";
export type LanguageLevel = "A2" | "B1" | "B2" | "C1" | "C2" | "Natif";
export type ApplicationStatus = "draft" | "ready" | "sent" | "interview" | "rejected";
export type ApplicationSource = "url" | "text" | "pdf" | "spontaneous";
export type CvTemplate = "editorial" | "modern" | "compact";
export type LetterTone = "formel" | "direct" | "enthousiaste";

export interface ProfileIdentity {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level?: SkillLevel;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: LanguageLevel;
  certification?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface ExtraItem {
  id: string;
  type: "associatif" | "hobby";
  title: string;
  description: string;
}

export interface MasterProfile {
  identity: ProfileIdentity;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  certifications: CertificationItem[];
  extras: ExtraItem[];
}

export interface ApplicationItem {
  id: string;
  company: string;
  role: string;
  location: string;
  source: ApplicationSource;
  sourceLabel: string;
  status: ApplicationStatus;
  createdAt: string;
  matchScore: number;
  template: CvTemplate;
  letterTone: LetterTone;
  includedExperienceIds: string[];
  includedSkillIds: string[];
  includeExtras: boolean;
  customHeadline: string;
  adaptationReasons: string[];
  highlightedKeywords: string[];
  coverLetter: string;
  jobExcerpt: string;
}

export interface CreateApplicationInput {
  source: ApplicationSource;
  company: string;
  role: string;
  location: string;
  sourceLabel: string;
  jobExcerpt: string;
  tone?: LetterTone;
}

const INITIAL_PROFILE: MasterProfile = {
  identity: {
    fullName: "Camille Laurent",
    headline: "Product Designer & Design Systems Lead",
    email: "camille.laurent@exemple.fr",
    phone: "06 42 18 90 34",
    location: "Lyon, France (Hybride / Remote)",
    website: "camillelaurent.design",
    linkedin: "linkedin.com/in/camille-laurent",
    summary:
      "Product Designer avec 6 ans d'expérience dans la conception d'outils SaaS B2B complexes, la structuration de design systems multi-marques et la collaboration étroite avec les équipes produit et engineering.",
  },
  experiences: [
    {
      id: "exp-1",
      role: "Senior Product Designer",
      company: "Klara Pay",
      location: "Paris / Remote",
      startDate: "2023",
      endDate: "Aujourd'hui",
      current: true,
      highlights: [
        "Refonte complète du parcours d'onboarding B2B : +24 % de conversion sur les 14 premiers jours.",
        "Création et gouvernance du design system (42 composants Figma + tokens partagés avec React).",
        "Animation d'ateliers de discovery hebdomadaires avec 3 squads produit (18 personnes).",
      ],
    },
    {
      id: "exp-2",
      role: "Product Designer",
      company: "Atelier Nord",
      location: "Lyon",
      startDate: "2021",
      endDate: "2023",
      current: false,
      highlights: [
        "Conception d'une application mobile-first de gestion d'interventions terrain (4,7★ sur l'App Store).",
        "Mise en place de tests utilisateurs continus (5 entretiens / sprint) et synthèse dans Notion.",
        "Réduction de 35 % des tickets support liés à la facturation grâce à la simplification des écrans clés.",
      ],
    },
    {
      id: "exp-3",
      role: "UI/UX Designer Junior",
      company: "Studio Solis",
      location: "Lyon",
      startDate: "2019",
      endDate: "2021",
      current: false,
      highlights: [
        "Design de sites vitrines et plateformes e-commerce pour 12 clients PME et scale-ups.",
        "Prototypage interactif haute fidélité et handoff développeurs en CSS/Tailwind.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Master Design d'Interaction & Produit Numérique",
      school: "École de Design Nantes Atlantique",
      location: "Nantes",
      startDate: "2017",
      endDate: "2019",
      details: "Mémoire sur l'accessibilité mobile dans les services financiers.",
    },
    {
      id: "edu-2",
      degree: "Licence Arts Appliqués & Interfaces",
      school: "Université Lyon 2",
      location: "Lyon",
      startDate: "2014",
      endDate: "2017",
      details: "Mention Bien.",
    },
  ],
  skills: [
    { id: "sk-1", name: "Design Systems", category: "metier", level: "expert" },
    { id: "sk-2", name: "User Research & Tests", category: "metier", level: "avance" },
    { id: "sk-3", name: "Architecture d'information", category: "metier", level: "expert" },
    { id: "sk-4", name: "Accessibilité (RGAA / WCAG)", category: "metier", level: "avance" },
    { id: "sk-5", name: "Figma", category: "logiciel", level: "expert" },
    { id: "sk-6", name: "Linear & Notion", category: "logiciel", level: "avance" },
    { id: "sk-7", name: "Framer", category: "logiciel", level: "operationnel" },
    { id: "sk-8", name: "HTML / CSS / Tailwind", category: "tech", level: "avance" },
    { id: "sk-9", name: "React (notions composants)", category: "tech", level: "operationnel" },
  ],
  languages: [
    { id: "lang-1", name: "Français", level: "Natif" },
    { id: "lang-2", name: "Anglais", level: "C1", certification: "TOEIC 945" },
    { id: "lang-3", name: "Espagnol", level: "B1" },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Opquast — Maîtrise de la qualité en projet Web",
      issuer: "Opquast",
      year: "2023",
    },
  ],
  extras: [
    {
      id: "ext-1",
      type: "associatif",
      title: "Mentor bénévole — Design pour Tous",
      description: "Accompagnement de 4 étudiants en reconversion chaque année.",
    },
    {
      id: "ext-2",
      type: "hobby",
      title: "Escalade de bloc & photographie argentique",
      description: "Pratique hebdomadaire et tirage noir et blanc.",
    },
  ],
};

const INITIAL_APPLICATIONS: ApplicationItem[] = [
  {
    id: "app-1",
    company: "Alan",
    role: "Lead Product Designer — Design System",
    location: "Paris / Full Remote",
    source: "url",
    sourceLabel: "https://jobs.alan.com/lead-product-designer-ds",
    status: "interview",
    createdAt: "Il y a 2 jours",
    matchScore: 94,
    template: "editorial",
    letterTone: "direct",
    includedExperienceIds: ["exp-1", "exp-2"],
    includedSkillIds: ["sk-1", "sk-4", "sk-5", "sk-8", "sk-9"],
    includeExtras: false,
    customHeadline: "Lead Product Designer — Design Systems & Accessibilité",
    adaptationReasons: [
      "Expérience Klara Pay placée en tête avec focus sur les 42 composants Figma + tokens React.",
      "Expérience Studio Solis masquée pour garder un CV d'une page centré produit B2B.",
      "Compétences Accessibilité (WCAG) et React remontées en priorité selon l'offre.",
    ],
    highlightedKeywords: [
      "Design Systems",
      "Tokens Figma/React",
      "Accessibilité",
      "Remote",
      "SaaS B2B",
    ],
    jobExcerpt:
      "Nous recherchons un·e Lead Product Designer pour faire évoluer notre design system cross-plateforme (web & mobile), renforcer l'accessibilité et accompagner 25 designers et ingénieurs front-end.",
    coverLetter: `Bonjour l'équipe Alan,

Votre approche écrite, autonome et exigeante sur la qualité produit fait écho à la manière dont je travaille depuis six ans. En découvrant le poste de Lead Product Designer dédié au Design System, j'ai immédiatement reconnu les défis que je mène aujourd'hui chez Klara Pay.

Au cours des deux dernières années, j'y ai conçu et gouverné un design system de 42 composants partagés entre Figma et React, tout en travaillant main dans la main avec les équipes front-end sur l'accessibilité (WCAG) et la vélocité d'intégration. Auparavant chez Atelier Nord, j'ai piloté le design d'une application mobile-first notée 4,7★ en installant une cadence continue de tests utilisateurs.

Ce qui m'attire particulièrement chez Alan, c'est l'opportunité d'élever un système utilisé à grande échelle sur un produit de santé qui touche des centaines de milliers de membres au quotidien.

Je serais ravie d'échanger avec vous sur la feuille de route de votre design system.

Bien cordialement,
Camille Laurent`,
  },
  {
    id: "app-2",
    company: "Pennylane",
    role: "Senior Product Designer — Onboarding & Activation",
    location: "Paris / Hybride",
    source: "text",
    sourceLabel: "Annonce copiée-collée (LinkedIn)",
    status: "ready",
    createdAt: "Hier",
    matchScore: 89,
    template: "modern",
    letterTone: "enthousiaste",
    includedExperienceIds: ["exp-1", "exp-2", "exp-3"],
    includedSkillIds: ["sk-2", "sk-3", "sk-5", "sk-6"],
    includeExtras: true,
    customHeadline: "Senior Product Designer — SaaS Fintech & Onboarding B2B",
    adaptationReasons: [
      "Résultat +24 % de conversion onboarding mis en avant dès le résumé.",
      "Réduction de 35 % des tickets facturation chez Atelier Nord soulignée pour le contexte comptable.",
      "Mentoring associatif conservé pour illustrer la posture senior et transverse.",
    ],
    highlightedKeywords: [
      "Onboarding B2B",
      "Conversion",
      "Discovery",
      "Facturation",
      "Tests utilisateurs",
    ],
    jobExcerpt:
      "Rejoignez la squad Activation de Pennylane pour simplifier les premiers pas des dirigeants et experts-comptables sur la plateforme financière.",
    coverLetter: `Bonjour,

Concevoir des parcours financiers limpides pour des dirigeants qui manquent de temps est précisément ce qui m'anime au quotidien. Votre recherche d'un·e Senior Product Designer sur la squad Onboarding & Activation résonne directement avec mes dernières réalisations.

Chez Klara Pay, j'ai mené la refonte complète de l'onboarding B2B qui a permis d'augmenter la conversion à J+14 de 24 %. J'ai également l'habitude de simplifier des flux métier denses : chez Atelier Nord, la refonte de la facturation a réduit de 35 % les sollicitations support.

Je serais enthousiaste à l'idée de contribuer à l'activation des nouveaux clients Pennylane et d'échanger sur vos enjeux produit actuels.

À très vite,
Camille Laurent`,
  },
  {
    id: "app-3",
    company: "Qonto",
    role: "Staff Product Designer",
    location: "Paris",
    source: "spontaneous",
    sourceLabel: "Candidature spontanée",
    status: "draft",
    createdAt: "Il y a 5 jours",
    matchScore: 84,
    template: "compact",
    letterTone: "formel",
    includedExperienceIds: ["exp-1", "exp-2"],
    includedSkillIds: ["sk-1", "sk-2", "sk-3", "sk-5", "sk-8"],
    includeExtras: false,
    customHeadline: "Product Designer Senior — Produits Financiers B2B",
    adaptationReasons: [
      "Angle candidature spontanée orienté impact business et structuration d'équipes.",
      "Mise en avant des expériences Fintech/B2B et de la double culture Design + Front-end.",
    ],
    highlightedKeywords: ["Fintech B2B", "Design Systems", "Discovery", "Qualité d'exécution"],
    jobExcerpt:
      "Candidature spontanée ciblant l'équipe Design Produit de Qonto sur les sujets d'outils de gestion financière pour PME.",
    coverLetter: `Madame, Monsieur,

Je suis avec attention l'évolution de Qonto et l'exigence portée à l'expérience utilisateur de vos outils financiers pour PME. Je me permets de vous adresser ma candidature spontanée pour rejoindre votre équipe Design Produit.

Forte de six années d'expérience en design produit B2B, notamment dans le paiement chez Klara Pay, j'interviens aussi bien sur la discovery produit que sur la structuration de design systems à forte adoption technique.

Je reste à votre disposition pour un premier échange exploratoire afin de voir comment mon parcours pourrait contribuer à vos projets à venir.

Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées,
Camille Laurent`,
  },
];

export const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  notions: "Notions",
  operationnel: "Opérationnel",
  avance: "Avancé",
  expert: "Expert",
};

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  metier: "Métier",
  logiciel: "Logiciel",
  tech: "Technique",
};

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  draft: "Brouillon",
  ready: "Prête",
  sent: "Envoyée",
  interview: "Entretien",
  rejected: "Refusée",
};

export const TEMPLATE_LABELS: Record<CvTemplate, { name: string; description: string }> = {
  editorial: {
    name: "Éditorial",
    description: "Sobre, aéré, typographie nette — idéal SaaS & conseil.",
  },
  modern: {
    name: "Moderne",
    description: "En-tête structuré avec colonne latérale de compétences.",
  },
  compact: {
    name: "Compact",
    description: "Dense et lisible pour faire tenir un parcours riche sur 1 page.",
  },
};

export const TONE_LABELS: Record<LetterTone, string> = {
  formel: "Formel",
  direct: "Direct",
  enthousiaste: "Enthousiaste",
};

interface CvContextValue {
  profile: MasterProfile;
  applications: ApplicationItem[];
  baseCvTemplate: CvTemplate;
  setBaseCvTemplate: (t: CvTemplate) => void;
  newApplicationOpen: boolean;
  setNewApplicationOpen: (open: boolean) => void;
  updateIdentity: (patch: Partial<ProfileIdentity>) => void;
  addExperience: (exp: Omit<ExperienceItem, "id">) => void;
  updateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Omit<EducationItem, "id">) => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Omit<SkillItem, "id">) => void;
  updateSkill: (id: string, patch: Partial<SkillItem>) => void;
  removeSkill: (id: string) => void;
  addLanguage: (lang: Omit<LanguageItem, "id">) => void;
  updateLanguage: (id: string, patch: Partial<LanguageItem>) => void;
  removeLanguage: (id: string) => void;
  addCertification: (cert: Omit<CertificationItem, "id">) => void;
  updateCertification: (id: string, patch: Partial<CertificationItem>) => void;
  removeCertification: (id: string) => void;
  addExtra: (extra: Omit<ExtraItem, "id">) => void;
  updateExtra: (id: string, patch: Partial<ExtraItem>) => void;
  removeExtra: (id: string) => void;
  createApplication: (input: CreateApplicationInput) => ApplicationItem;
  updateApplication: (id: string, patch: Partial<ApplicationItem>) => void;
  duplicateApplication: (id: string) => ApplicationItem | null;
  deleteApplication: (id: string) => void;
  profileCompleteness: number;
}

const CvContext = React.createContext<CvContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateCoverLetter(
  profile: MasterProfile,
  company: string,
  role: string,
  tone: LetterTone,
  source: ApplicationSource,
) {
  const firstExp = profile.experiences[0];
  const greeting =
    tone === "formel"
      ? `Madame, Monsieur,`
      : tone === "direct"
        ? `Bonjour l'équipe ${company},`
        : `Bonjour ${company},`;

  const intro =
    source === "spontaneous"
      ? `Je suis avec grand intérêt le développement de ${company} et souhaite vous proposer ma candidature spontanée en tant que ${role}.`
      : `Votre annonce pour le poste de ${role} chez ${company} correspond exactement au type de défis produit que je recherche aujourd'hui.`;

  const body = firstExp
    ? `Lors de mon expérience en tant que ${firstExp.role} chez ${firstExp.company}, j'ai notamment travaillé sur : ${firstExp.highlights[0] ?? "la structuration de projets clés avec un fort impact utilisateur."}`
    : `Mon parcours m'a permis de développer une solide maîtrise des enjeux métier et une forte capacité d'exécution.`;

  const closing =
    tone === "formel"
      ? `Je reste à votre entière disposition pour convenir d'un entretien.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées,\n${profile.identity.fullName}`
      : tone === "direct"
        ? `Je serais ravie d'en discuter lors d'un premier échange de 20 minutes.\n\nBien cordialement,\n${profile.identity.fullName}`
        : `J'aurais beaucoup de plaisir à échanger avec vous sur vos prochains projets !\n\nÀ très bientôt,\n${profile.identity.fullName}`;

  return `${greeting}\n\n${intro}\n\n${body}\n\n${closing}`;
}

export function CvProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = React.useState<MasterProfile>(INITIAL_PROFILE);
  const [applications, setApplications] = React.useState<ApplicationItem[]>(INITIAL_APPLICATIONS);
  const [baseCvTemplate, setBaseCvTemplate] = React.useState<CvTemplate>("editorial");
  const [newApplicationOpen, setNewApplicationOpen] = React.useState(false);

  const profileCompleteness = React.useMemo(() => {
    let score = 0;
    if (profile.identity.fullName && profile.identity.headline) score += 20;
    if (profile.identity.summary) score += 10;
    if (profile.experiences.length > 0) score += 25;
    if (profile.education.length > 0) score += 15;
    if (profile.skills.length >= 3) score += 15;
    if (profile.languages.length > 0) score += 5;
    if (profile.certifications.length > 0) score += 5;
    if (profile.extras.length > 0) score += 5;
    return Math.min(100, score);
  }, [profile]);

  const updateIdentity = React.useCallback((patch: Partial<ProfileIdentity>) => {
    setProfile((prev) => ({
      ...prev,
      identity: { ...prev.identity, ...patch },
    }));
  }, []);

  const addExperience = React.useCallback((exp: Omit<ExperienceItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      experiences: [{ ...exp, id: makeId("exp") }, ...prev.experiences],
    }));
  }, []);

  const updateExperience = React.useCallback((id: string, patch: Partial<ExperienceItem>) => {
    setProfile((prev) => ({
      ...prev,
      experiences: prev.experiences.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeExperience = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((item) => item.id !== id),
    }));
  }, []);

  const addEducation = React.useCallback((edu: Omit<EducationItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      education: [{ ...edu, id: makeId("edu") }, ...prev.education],
    }));
  }, []);

  const updateEducation = React.useCallback((id: string, patch: Partial<EducationItem>) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeEducation = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  }, []);

  const addSkill = React.useCallback((skill: Omit<SkillItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: makeId("sk") }],
    }));
  }, []);

  const updateSkill = React.useCallback((id: string, patch: Partial<SkillItem>) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeSkill = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item.id !== id),
    }));
  }, []);

  const addLanguage = React.useCallback((lang: Omit<LanguageItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      languages: [...prev.languages, { ...lang, id: makeId("lang") }],
    }));
  }, []);

  const updateLanguage = React.useCallback((id: string, patch: Partial<LanguageItem>) => {
    setProfile((prev) => ({
      ...prev,
      languages: prev.languages.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeLanguage = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      languages: prev.languages.filter((item) => item.id !== id),
    }));
  }, []);

  const addCertification = React.useCallback((cert: Omit<CertificationItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      certifications: [...prev.certifications, { ...cert, id: makeId("cert") }],
    }));
  }, []);

  const updateCertification = React.useCallback((id: string, patch: Partial<CertificationItem>) => {
    setProfile((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    }));
  }, []);

  const removeCertification = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((item) => item.id !== id),
    }));
  }, []);

  const addExtra = React.useCallback((extra: Omit<ExtraItem, "id">) => {
    setProfile((prev) => ({
      ...prev,
      extras: [...prev.extras, { ...extra, id: makeId("ext") }],
    }));
  }, []);

  const updateExtra = React.useCallback((id: string, patch: Partial<ExtraItem>) => {
    setProfile((prev) => ({
      ...prev,
      extras: prev.extras.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeExtra = React.useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      extras: prev.extras.filter((item) => item.id !== id),
    }));
  }, []);

  const createApplication = React.useCallback(
    (input: CreateApplicationInput) => {
      const tone = input.tone ?? "direct";
      const created: ApplicationItem = {
        id: makeId("app"),
        company: input.company.trim() || "Entreprise cible",
        role: input.role.trim() || profile.identity.headline,
        location: input.location.trim() || profile.identity.location,
        source: input.source,
        sourceLabel: input.sourceLabel,
        status: "ready",
        createdAt: "À l'instant",
        matchScore: 91,
        template: baseCvTemplate,
        letterTone: tone,
        includedExperienceIds: profile.experiences.slice(0, 2).map((e) => e.id),
        includedSkillIds: profile.skills.slice(0, 5).map((s) => s.id),
        includeExtras: false,
        customHeadline: `${input.role.trim() || profile.identity.headline} — Adapté pour ${input.company.trim() || "l'offre"}`,
        adaptationReasons: [
          `Titre et accroche réécrits pour répondre au poste de ${input.role || "cible"}.`,
          `${Math.min(2, profile.experiences.length)} expériences les plus pertinentes sélectionnées pour tenir sur une page.`,
          `Lettre de motivation rédigée sur un ton ${TONE_LABELS[tone].toLowerCase()}.`,
        ],
        highlightedKeywords: profile.skills.slice(0, 4).map((s) => s.name),
        jobExcerpt:
          input.jobExcerpt.trim() || `Candidature ciblée pour ${input.company} (${input.role}).`,
        coverLetter: generateCoverLetter(
          profile,
          input.company.trim() || "votre entreprise",
          input.role.trim() || profile.identity.headline,
          tone,
          input.source,
        ),
      };
      setApplications((prev) => [created, ...prev]);
      return created;
    },
    [baseCvTemplate, profile],
  );

  const updateApplication = React.useCallback(
    (id: string, patch: Partial<ApplicationItem>) => {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.id !== id) return app;
          const next = { ...app, ...patch };
          if (patch.letterTone && patch.letterTone !== app.letterTone && !patch.coverLetter) {
            next.coverLetter = generateCoverLetter(
              profile,
              next.company,
              next.role,
              patch.letterTone,
              next.source,
            );
          }
          return next;
        }),
      );
    },
    [profile],
  );

  const duplicateApplication = React.useCallback(
    (id: string) => {
      const target = applications.find((a) => a.id === id);
      if (!target) return null;
      const copy: ApplicationItem = {
        ...target,
        id: makeId("app"),
        role: `${target.role} (copie)`,
        status: "draft",
        createdAt: "À l'instant",
      };
      setApplications((prev) => [copy, ...prev]);
      return copy;
    },
    [applications],
  );

  const deleteApplication = React.useCallback((id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = React.useMemo<CvContextValue>(
    () => ({
      profile,
      applications,
      baseCvTemplate,
      setBaseCvTemplate,
      newApplicationOpen,
      setNewApplicationOpen,
      updateIdentity,
      addExperience,
      updateExperience,
      removeExperience,
      addEducation,
      updateEducation,
      removeEducation,
      addSkill,
      updateSkill,
      removeSkill,
      addLanguage,
      updateLanguage,
      removeLanguage,
      addCertification,
      updateCertification,
      removeCertification,
      addExtra,
      updateExtra,
      removeExtra,
      createApplication,
      updateApplication,
      duplicateApplication,
      deleteApplication,
      profileCompleteness,
    }),
    [
      profile,
      applications,
      baseCvTemplate,
      newApplicationOpen,
      updateIdentity,
      addExperience,
      updateExperience,
      removeExperience,
      addEducation,
      updateEducation,
      removeEducation,
      addSkill,
      updateSkill,
      removeSkill,
      addLanguage,
      updateLanguage,
      removeLanguage,
      addCertification,
      updateCertification,
      removeCertification,
      addExtra,
      updateExtra,
      removeExtra,
      createApplication,
      updateApplication,
      duplicateApplication,
      deleteApplication,
      profileCompleteness,
    ],
  );

  return <CvContext.Provider value={value}>{children}</CvContext.Provider>;
}

export function useCvStore() {
  const ctx = React.useContext(CvContext);
  if (!ctx) {
    throw new Error("useCvStore must be used inside CvProvider");
  }
  return ctx;
}
