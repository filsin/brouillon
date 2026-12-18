import * as React from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { cn } from "cn";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CornerDownLeft,
  FileUp,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Badge } from "ui/components/badge";
import { Button } from "ui/components/button";
import { Checkbox } from "ui/components/checkbox";
import { Input } from "ui/components/input";
import { Label } from "ui/components/label";
import { Progress } from "ui/components/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui/components/select";
import { Separator } from "ui/components/separator";
import { Textarea } from "ui/components/textarea";
import { CvPreview } from "#/components/cv-preview";
import {
  EmailSuggestInput,
  MonthYearPicker,
  SearchableSuggestInput,
} from "#/components/smart-inputs";
import {
  SKILL_LEVEL_LABELS,
  useCvStore,
  type LanguageLevel,
  type SkillLevel,
} from "#/lib/cv-store";

export const Route = createFileRoute("/onboarding")({
  component: OnboardingPage,
});

const TOTAL_STEPS = 7;

const ROLE_SUGGESTIONS = [
  "Product Designer",
  "Product Designer & Design Systems Lead",
  "Développeur Full-Stack",
  "Développeur Front-End",
  "Product Manager",
  "Data Analyst",
  "Chef de projet digital",
  "Consultant en stratégie",
  "Ingénieur DevOps",
  "UX Researcher",
] as const;

const LOCATION_SUGGESTIONS = [
  "Paris, France",
  "Lyon, France",
  "Lyon, France (Hybride / Remote)",
  "Bordeaux, France",
  "Nantes, France",
  "Toulouse, France",
  "Lille, France",
  "Full Remote (France)",
  "Full Remote (Europe)",
] as const;

const SKILL_SUGGESTIONS = [
  "Figma",
  "Design Systems",
  "User Research & Tests",
  "Accessibilité (RGAA / WCAG)",
  "HTML / CSS / Tailwind",
  "React",
  "TypeScript",
  "SQL",
  "Python",
  "Notion",
  "Linear",
  "Excel / Google Sheets",
  "Gestion de projet Agile",
  "Framer",
] as const;

const MAIN_LANGUAGES = [
  "Français",
  "Anglais",
  "Espagnol",
  "Portugais",
  "Italien",
  "Arabe",
  "Chinois",
  "Japonais",
] as const;

/** Smooth Typeform-style height + opacity + slide reveal */
function RevealBlock({
  show,
  autoScroll = false,
  className,
  children,
}: {
  show: boolean;
  autoScroll?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (show && autoScroll && ref.current) {
      const id = window.setTimeout(() => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [show, autoScroll]);

  return (
    <div
      ref={ref}
      aria-hidden={!show}
      className={cn(
        "grid transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        show
          ? "grid-rows-[1fr] translate-y-0 opacity-100"
          : "pointer-events-none grid-rows-[0fr] translate-y-3 opacity-0",
        className,
      )}
    >
      <div className="overflow-hidden">
        <div className={show ? "pt-1 pb-0.5" : ""}>{children}</div>
      </div>
    </div>
  );
}

function OnboardingPage() {
  const navigate = useNavigate();
  const {
    profile,
    baseCvTemplate,
    updateIdentity,
    addExperience,
    removeExperience,
    addEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    setNewApplicationOpen,
  } = useCvStore();

  const [step, setStep] = React.useState(0);
  const [importedFile, setImportedFile] = React.useState("");

  // Step 1 (Identity) progressive reveal count: 1 -> 2 -> 3 -> 4
  const [identityStage, setIdentityStage] = React.useState(1);

  // Step 2 (Experiences) inline progressive form
  const [addingExp, setAddingExp] = React.useState(false);
  const [expStage, setExpStage] = React.useState(1);
  const [expRole, setExpRole] = React.useState("");
  const [expCompany, setExpCompany] = React.useState("");
  const [expStart, setExpStart] = React.useState("");
  const [expEnd, setExpEnd] = React.useState("Aujourd'hui");
  const [expHighlight, setExpHighlight] = React.useState("");

  // Step 3 (Education) inline progressive form
  const [addingEdu, setAddingEdu] = React.useState(false);
  const [eduStage, setEduStage] = React.useState(1);
  const [eduDegree, setEduDegree] = React.useState("");
  const [eduSchool, setEduSchool] = React.useState("");
  const [eduStart, setEduStart] = React.useState("");
  const [eduEnd, setEduEnd] = React.useState("");

  // Step 4 (Skills): first list freely, then optionally reveal expertise level controls
  const [skillQuery, setSkillQuery] = React.useState("");
  const [showSkillLevels, setShowSkillLevels] = React.useState(false);

  // Step 5 (Languages + final optional bio revealed after)
  const [customLanguage, setCustomLanguage] = React.useState("");
  const [showFinalBio, setShowFinalBio] = React.useState(false);

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  const filteredSkillSuggestions = React.useMemo(() => {
    const existing = new Set(profile.skills.map((s) => s.name.toLowerCase()));
    const q = skillQuery.trim().toLowerCase();
    return SKILL_SUGGESTIONS.filter(
      (s) => !existing.has(s.toLowerCase()) && (!q || s.toLowerCase().includes(q)),
    ).slice(0, 6);
  }, [profile.skills, skillQuery]);

  const handleAddSkillByName = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const exists = profile.skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase());
    if (!exists) {
      addSkill({ name: trimmed, category: "logiciel" });
    }
    setSkillQuery("");
  };

  const toggleMainLanguage = (langName: string, checked: boolean) => {
    const existing = profile.languages.find((l) => l.name.toLowerCase() === langName.toLowerCase());
    if (checked && !existing) {
      addLanguage({
        name: langName,
        level: langName === "Français" ? "Natif" : "B2",
      });
    } else if (!checked && existing) {
      removeLanguage(existing.id);
    }
  };

  const extraLanguages = profile.languages.filter(
    (l) => !MAIN_LANGUAGES.some((m) => m.toLowerCase() === l.name.toLowerCase()),
  );

  const goNextStep = () => {
    // On Identity step, "Continuer" reveals next field first if not all revealed
    if (step === 1 && identityStage < 4) {
      setIdentityStage((s) => s + 1);
      return;
    }
    // On Languages & Bio step, reveal the final bio first before moving to preview
    if (step === 5 && !showFinalBio) {
      setShowFinalBio(true);
      return;
    }
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  };

  const goPrevStep = () => {
    setStep((s) => Math.max(0, s - 1));
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      {/* Top Progress Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
        <Progress value={progress} className="h-1 rounded-none transition-all duration-500" />
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-md bg-foreground text-[11px] font-bold text-background">
              b
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              Étape {step + 1} sur {TOTAL_STEPS}
            </span>
          </div>
          <Link to="/" className="text-xs font-medium text-muted-foreground hover:text-foreground">
            Quitter
          </Link>
        </div>
      </header>

      {/* Main Step Container */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-8 sm:py-12">
        <div key={step} className="animate-step-in">
          {/* STEP 0: Welcome */}
          {step === 0 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge variant="secondary">Profil maître</Badge>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Construisons ta base de carrière une bonne fois pour toutes.
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Les champs apparaissent au fil de tes réponses. Ensuite, à chaque offre d'emploi,
                  brouillon adapte ton CV et ta lettre.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer flex-col justify-between gap-4 rounded-xl border border-border p-5 transition-colors hover:border-foreground/40">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
                    <FileUp className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Importer un CV existant</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {importedFile
                        ? `Importé : ${importedFile}`
                        : "PDF — on pré-remplit les étapes suivantes."}
                    </p>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setImportedFile(file.name);
                        setStep(1);
                      }
                    }}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border p-5 text-left transition-colors hover:border-foreground/40"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-foreground text-background">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Partir de zéro</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Environ 3 minutes, étape par étape.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 1: Identity — grouped page with progressive animated fields */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight">Faisons connaissance</h1>
                <p className="text-sm text-muted-foreground">
                  Valide chaque champ avec Entrée pour passer au suivant.
                </p>
              </div>

              <div className="space-y-5">
                {/* Field 1: Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="ob-name" className="text-sm font-medium">
                    1. Comment t'appelles-tu ?
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="ob-name"
                      autoFocus
                      placeholder="Ex. Camille Laurent"
                      value={profile.identity.fullName}
                      onChange={(e) => updateIdentity({ fullName: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && profile.identity.fullName.trim()) {
                          e.preventDefault();
                          setIdentityStage((s) => Math.max(s, 2));
                        }
                      }}
                      className="h-10 text-base"
                    />
                    {identityStage === 1 && (
                      <Button
                        type="button"
                        size="sm"
                        disabled={!profile.identity.fullName.trim()}
                        onClick={() => setIdentityStage(2)}
                      >
                        OK
                        <CornerDownLeft className="size-3.5" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Field 2: Headline (searchable suggestions) */}
                <RevealBlock show={identityStage >= 2} autoScroll>
                  <div className="space-y-2 border-t border-border/70 pt-5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="ob-role" className="text-sm font-medium">
                        2. Quel est ton métier principal ?
                      </Label>
                      {identityStage === 2 && profile.identity.headline.trim() && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() => setIdentityStage(3)}
                        >
                          OK <CornerDownLeft className="size-3" />
                        </Button>
                      )}
                    </div>
                    <SearchableSuggestInput
                      id="ob-role"
                      value={profile.identity.headline}
                      onChange={(val) => {
                        updateIdentity({ headline: val });
                        if (ROLE_SUGGESTIONS.some((r) => r.toLowerCase() === val.toLowerCase())) {
                          setIdentityStage((s) => Math.max(s, 3));
                        }
                      }}
                      options={ROLE_SUGGESTIONS}
                      placeholder="Rechercher un métier ou en taper un autre..."
                    />
                  </div>
                </RevealBlock>

                {/* Field 3: Location (searchable suggestions) */}
                <RevealBlock show={identityStage >= 3} autoScroll>
                  <div className="space-y-2 border-t border-border/70 pt-5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="ob-loc" className="text-sm font-medium">
                        3. Où es-tu basé·e ?
                      </Label>
                      {identityStage === 3 && profile.identity.location.trim() && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() => setIdentityStage(4)}
                        >
                          OK <CornerDownLeft className="size-3" />
                        </Button>
                      )}
                    </div>
                    <SearchableSuggestInput
                      id="ob-loc"
                      value={profile.identity.location}
                      onChange={(val) => {
                        updateIdentity({ location: val });
                        if (
                          LOCATION_SUGGESTIONS.some((l) => l.toLowerCase() === val.toLowerCase())
                        ) {
                          setIdentityStage((s) => Math.max(s, 4));
                        }
                      }}
                      options={LOCATION_SUGGESTIONS}
                      placeholder="Rechercher une ville ou indiquer Remote..."
                    />
                  </div>
                </RevealBlock>

                {/* Field 4: Email with smart domain suggestions */}
                <RevealBlock show={identityStage >= 4} autoScroll>
                  <div className="space-y-2 border-t border-border/70 pt-5">
                    <Label htmlFor="ob-email" className="text-sm font-medium">
                      4. Quelle adresse email afficher sur tes CV ?
                    </Label>
                    <EmailSuggestInput
                      id="ob-email"
                      value={profile.identity.email}
                      onChange={(val) => updateIdentity({ email: val })}
                    />
                  </div>
                </RevealBlock>
              </div>
            </div>
          )}

          {/* STEP 2: Experiences (inline progressive form + MonthYearPicker) */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Ton parcours professionnel
                </h1>
                <p className="text-sm text-muted-foreground">
                  Ajoute tes expériences clés. brouillon sélectionnera les plus pertinentes selon
                  chaque offre.
                </p>
              </div>

              <div className="divide-y divide-border/70 border-y border-border/70">
                {profile.experiences.map((exp) => (
                  <div key={exp.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div>
                      <p className="text-sm font-semibold">{exp.role}</p>
                      <p className="text-xs text-muted-foreground">
                        {exp.company} · {exp.startDate} — {exp.endDate}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Supprimer ${exp.role}`}
                      onClick={() => removeExperience(exp.id)}
                    >
                      <Trash2 className="size-3.5 text-muted-foreground" />
                    </Button>
                  </div>
                ))}
              </div>

              {!addingExp ? (
                <Button
                  variant="outline"
                  className="w-full border-dashed"
                  onClick={() => {
                    setAddingExp(true);
                    setExpStage(1);
                  }}
                >
                  <Plus className="size-4" />
                  Ajouter une expérience
                </Button>
              ) : (
                <div className="animate-step-in space-y-4 rounded-xl border border-border p-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-exp-role">Intitulé du poste</Label>
                    <div className="flex gap-2">
                      <Input
                        id="ob-exp-role"
                        autoFocus
                        placeholder="Ex. Product Designer"
                        value={expRole}
                        onChange={(e) => setExpRole(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && expRole.trim()) {
                            e.preventDefault();
                            setExpStage((s) => Math.max(s, 2));
                          }
                        }}
                      />
                      {expStage === 1 && (
                        <Button
                          type="button"
                          size="sm"
                          disabled={!expRole.trim()}
                          onClick={() => setExpStage(2)}
                        >
                          OK
                        </Button>
                      )}
                    </div>
                  </div>

                  <RevealBlock show={expStage >= 2} autoScroll>
                    <div className="space-y-1.5">
                      <Label htmlFor="ob-exp-comp">Entreprise</Label>
                      <div className="flex gap-2">
                        <Input
                          id="ob-exp-comp"
                          placeholder="Ex. Doctolib"
                          value={expCompany}
                          onChange={(e) => setExpCompany(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && expCompany.trim()) {
                              e.preventDefault();
                              setExpStage((s) => Math.max(s, 3));
                            }
                          }}
                        />
                        {expStage === 2 && (
                          <Button
                            type="button"
                            size="sm"
                            disabled={!expCompany.trim()}
                            onClick={() => setExpStage(3)}
                          >
                            OK
                          </Button>
                        )}
                      </div>
                    </div>
                  </RevealBlock>

                  <RevealBlock show={expStage >= 3} autoScroll>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label htmlFor="ob-exp-start">Début</Label>
                          <MonthYearPicker
                            id="ob-exp-start"
                            value={expStart}
                            onChange={(val) => {
                              setExpStart(val);
                              setExpStage((s) => Math.max(s, 4));
                            }}
                            placeholder="Mois / Année"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="ob-exp-end">Fin</Label>
                          <MonthYearPicker
                            id="ob-exp-end"
                            value={expEnd}
                            onChange={setExpEnd}
                            allowCurrent
                            placeholder="Aujourd'hui"
                          />
                        </div>
                      </div>
                    </div>
                  </RevealBlock>

                  <RevealBlock show={expStage >= 4} autoScroll>
                    <div className="space-y-1.5">
                      <Label htmlFor="ob-exp-high">Réalisation clé (optionnel)</Label>
                      <Textarea
                        id="ob-exp-high"
                        rows={2}
                        placeholder="Ex. Refonte du tunnel d'inscription (+20 % de conversion)..."
                        value={expHighlight}
                        onChange={(e) => setExpHighlight(e.target.value)}
                      />
                    </div>
                  </RevealBlock>

                  <div className="flex justify-end gap-2 pt-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setAddingExp(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={!expRole.trim() || !expCompany.trim()}
                      onClick={() => {
                        addExperience({
                          role: expRole.trim(),
                          company: expCompany.trim(),
                          location: "France",
                          startDate: expStart || "Janvier 2023",
                          endDate: expEnd || "Aujourd'hui",
                          current: expEnd === "Aujourd'hui",
                          highlights: expHighlight.trim() ? [expHighlight.trim()] : [],
                        });
                        setExpRole("");
                        setExpCompany("");
                        setExpStart("");
                        setExpEnd("Aujourd'hui");
                        setExpHighlight("");
                        setAddingExp(false);
                      }}
                    >
                      Enregistrer l'expérience
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Education (inline progressive form + MonthYearPicker) */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight">Tes formations & diplômes</h1>
                <p className="text-sm text-muted-foreground">
                  Études supérieures, écoles ou formations certifiantes.
                </p>
              </div>

              <div className="divide-y divide-border/70 border-y border-border/70">
                {profile.education.map((edu) => (
                  <div key={edu.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div>
                      <p className="text-sm font-semibold">{edu.degree}</p>
                      <p className="text-xs text-muted-foreground">
                        {edu.school} · {edu.startDate} — {edu.endDate}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Supprimer ${edu.degree}`}
                      onClick={() => removeEducation(edu.id)}
                    >
                      <Trash2 className="size-3.5 text-muted-foreground" />
                    </Button>
                  </div>
                ))}
              </div>

              {!addingEdu ? (
                <Button
                  variant="outline"
                  className="w-full border-dashed"
                  onClick={() => {
                    setAddingEdu(true);
                    setEduStage(1);
                  }}
                >
                  <Plus className="size-4" />
                  Ajouter une formation
                </Button>
              ) : (
                <div className="animate-step-in space-y-4 rounded-xl border border-border p-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-edu-deg">Diplôme ou formation</Label>
                    <div className="flex gap-2">
                      <Input
                        id="ob-edu-deg"
                        autoFocus
                        placeholder="Ex. Master Design d'Interaction"
                        value={eduDegree}
                        onChange={(e) => setEduDegree(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && eduDegree.trim()) {
                            e.preventDefault();
                            setEduStage((s) => Math.max(s, 2));
                          }
                        }}
                      />
                      {eduStage === 1 && (
                        <Button
                          type="button"
                          size="sm"
                          disabled={!eduDegree.trim()}
                          onClick={() => setEduStage(2)}
                        >
                          OK
                        </Button>
                      )}
                    </div>
                  </div>

                  <RevealBlock show={eduStage >= 2} autoScroll>
                    <div className="space-y-1.5">
                      <Label htmlFor="ob-edu-school">École ou université</Label>
                      <div className="flex gap-2">
                        <Input
                          id="ob-edu-school"
                          placeholder="Ex. Université Lyon 2"
                          value={eduSchool}
                          onChange={(e) => setEduSchool(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && eduSchool.trim()) {
                              e.preventDefault();
                              setEduStage((s) => Math.max(s, 3));
                            }
                          }}
                        />
                        {eduStage === 2 && (
                          <Button
                            type="button"
                            size="sm"
                            disabled={!eduSchool.trim()}
                            onClick={() => setEduStage(3)}
                          >
                            OK
                          </Button>
                        )}
                      </div>
                    </div>
                  </RevealBlock>

                  <RevealBlock show={eduStage >= 3} autoScroll>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="ob-edu-start">Début</Label>
                        <MonthYearPicker
                          id="ob-edu-start"
                          value={eduStart}
                          onChange={setEduStart}
                          placeholder="Mois / Année"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="ob-edu-end">Fin</Label>
                        <MonthYearPicker
                          id="ob-edu-end"
                          value={eduEnd}
                          onChange={setEduEnd}
                          allowCurrent
                          placeholder="Mois / Année"
                        />
                      </div>
                    </div>
                  </RevealBlock>

                  <div className="flex justify-end gap-2 pt-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setAddingEdu(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={!eduDegree.trim() || !eduSchool.trim()}
                      onClick={() => {
                        addEducation({
                          degree: eduDegree.trim(),
                          school: eduSchool.trim(),
                          location: "France",
                          startDate: eduStart || "Septembre 2018",
                          endDate: eduEnd || "Juin 2020",
                          details: "",
                        });
                        setEduDegree("");
                        setEduSchool("");
                        setEduStart("");
                        setEduEnd("");
                        setAddingEdu(false);
                      }}
                    >
                      Enregistrer la formation
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Skills — free entry first, then smooth animated reveal of levels */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Tes compétences & logiciels
                </h1>
                <p className="text-sm text-muted-foreground">
                  Ajoute-les librement d'abord. Tu pourras ensuite préciser ton niveau sur celles de
                  ton choix.
                </p>
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-2.5 left-2.5 size-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher ou saisir (ex. Figma, SQL, Python...)"
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    className="pl-8"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && skillQuery.trim()) {
                        e.preventDefault();
                        handleAddSkillByName(skillQuery);
                      }
                    }}
                  />
                </div>
                <Button
                  type="button"
                  disabled={!skillQuery.trim()}
                  onClick={() => handleAddSkillByName(skillQuery)}
                >
                  Ajouter
                </Button>
              </div>

              {filteredSkillSuggestions.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-muted-foreground">Suggestions rapides</p>
                  <div className="divide-y divide-border/60 overflow-hidden rounded-lg border border-border">
                    {filteredSkillSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleAddSkillByName(suggestion)}
                        className="flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors hover:bg-muted/60"
                      >
                        <span>{suggestion}</span>
                        <Plus className="size-3.5 text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {profile.skills.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-muted-foreground">
                      Ta liste ({profile.skills.length})
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => setShowSkillLevels((v) => !v)}
                    >
                      {showSkillLevels ? "Masquer les niveaux" : "Préciser mes niveaux (optionnel)"}
                    </Button>
                  </div>

                  <div className="divide-y divide-border/70 border-y border-border/70">
                    {profile.skills.map((skill) => (
                      <div key={skill.id} className="py-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <div className="flex items-center gap-1.5">
                            {!showSkillLevels && skill.level && (
                              <span className="text-xs text-muted-foreground">
                                {SKILL_LEVEL_LABELS[skill.level]}
                              </span>
                            )}
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Retirer ${skill.name}`}
                              onClick={() => removeSkill(skill.id)}
                            >
                              <Trash2 className="size-3.5 text-muted-foreground" />
                            </Button>
                          </div>
                        </div>

                        <RevealBlock show={showSkillLevels}>
                          <div className="mt-2 grid grid-cols-4 gap-1">
                            {(["notions", "operationnel", "avance", "expert"] as SkillLevel[]).map(
                              (lvl) => {
                                const active = skill.level === lvl;
                                return (
                                  <button
                                    key={lvl}
                                    type="button"
                                    onClick={() =>
                                      updateSkill(skill.id, {
                                        level: active ? undefined : lvl,
                                      })
                                    }
                                    className={cn(
                                      "rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
                                      active
                                        ? "border-foreground bg-foreground text-background"
                                        : "border-border text-muted-foreground hover:text-foreground",
                                    )}
                                  >
                                    {SKILL_LEVEL_LABELS[lvl]}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        </RevealBlock>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Languages (smooth expand on select) + final bio revealed at the end */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight">Langues & dernière touche</h1>
                <p className="text-sm text-muted-foreground">
                  Sélectionne tes langues, précise ton niveau et une éventuelle certification.
                </p>
              </div>

              <div className="divide-y divide-border/70 overflow-hidden rounded-lg border border-border">
                {MAIN_LANGUAGES.map((langName) => {
                  const selected = profile.languages.find(
                    (l) => l.name.toLowerCase() === langName.toLowerCase(),
                  );
                  return (
                    <div key={langName} className="px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                          <Checkbox
                            checked={Boolean(selected)}
                            onCheckedChange={(val) => toggleMainLanguage(langName, Boolean(val))}
                          />
                          <span>{langName}</span>
                        </label>

                        {selected && (
                          <Select
                            value={selected.level}
                            onValueChange={(val) => {
                              if (val) {
                                updateLanguage(selected.id, {
                                  level: val as LanguageLevel,
                                });
                              }
                            }}
                          >
                            <SelectTrigger
                              size="sm"
                              aria-label={`Niveau pour ${langName}`}
                              className="h-7 w-24 text-xs"
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {(["A2", "B1", "B2", "C1", "C2", "Natif"] as LanguageLevel[]).map(
                                (lvl) => (
                                  <SelectItem key={lvl} value={lvl}>
                                    {lvl}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                        )}
                      </div>

                      <RevealBlock show={Boolean(selected && selected.level !== "Natif")}>
                        <div className="mt-2 pl-6">
                          <Input
                            placeholder="Certification optionnelle (ex. TOEIC 945, IELTS 7.5, DELE B2...)"
                            value={selected?.certification ?? ""}
                            onChange={(e) => {
                              if (selected) {
                                updateLanguage(selected.id, {
                                  certification: e.target.value,
                                });
                              }
                            }}
                            className="h-7 text-xs"
                          />
                        </div>
                      </RevealBlock>
                    </div>
                  );
                })}

                {extraLanguages.map((lang) => (
                  <div key={lang.id} className="px-3.5 py-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-sm font-medium">
                        <Check className="size-3.5 text-foreground" />
                        {lang.name}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Select
                          value={lang.level}
                          onValueChange={(val) => {
                            if (val) {
                              updateLanguage(lang.id, {
                                level: val as LanguageLevel,
                              });
                            }
                          }}
                        >
                          <SelectTrigger size="sm" className="h-7 w-24 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {(["A2", "B1", "B2", "C1", "C2", "Natif"] as LanguageLevel[]).map(
                              (lvl) => (
                                <SelectItem key={lvl} value={lvl}>
                                  {lvl}
                                </SelectItem>
                              ),
                            )}
                          </SelectContent>
                        </Select>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          aria-label={`Supprimer ${lang.name}`}
                          onClick={() => removeLanguage(lang.id)}
                        >
                          <Trash2 className="size-3.5 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Autre langue (ex. Allemand, Néerlandais...)"
                  value={customLanguage}
                  onChange={(e) => setCustomLanguage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && customLanguage.trim()) {
                      e.preventDefault();
                      addLanguage({ name: customLanguage.trim(), level: "B1" });
                      setCustomLanguage("");
                    }
                  }}
                />
                <Button
                  variant="outline"
                  disabled={!customLanguage.trim()}
                  onClick={() => {
                    addLanguage({ name: customLanguage.trim(), level: "B1" });
                    setCustomLanguage("");
                  }}
                >
                  Ajouter
                </Button>
              </div>

              {/* Final optional bio glides in smoothly at the very end */}
              <RevealBlock show={showFinalBio} autoScroll>
                <div className="space-y-3 pt-4">
                  <Separator />
                  <div className="space-y-1 pt-2">
                    <Badge variant="outline">Optionnel · Dernière touche</Badge>
                    <Label htmlFor="ob-bio" className="block text-base font-medium">
                      En deux phrases, comment te présentes-tu ?
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Tu peux aussi laisser brouillon la rédiger à partir de ton parcours.
                    </p>
                  </div>
                  <Textarea
                    id="ob-bio"
                    rows={3}
                    placeholder="Ex. Product Designer avec 6 ans d'expérience sur des outils SaaS B2B..."
                    value={profile.identity.summary}
                    onChange={(e) => updateIdentity({ summary: e.target.value })}
                  />
                </div>
              </RevealBlock>
            </div>
          )}

          {/* STEP 6: Ready + Base CV Preview */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="space-y-2 text-center">
                <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                  <CheckCircle2 className="size-6" />
                </div>
                <h1 className="text-2xl font-semibold tracking-tight">
                  Ton CV passe-partout est prêt
                </h1>
                <p className="text-sm text-muted-foreground">
                  Dépose maintenant une première offre d'emploi pour voir ton CV s'adapter
                  automatiquement.
                </p>
              </div>

              <div className="max-h-80 overflow-hidden rounded-xl border border-border bg-muted/30 p-3">
                <div className="origin-top scale-[0.85]">
                  <CvPreview profile={profile} template={baseCvTemplate} />
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Button
                  onClick={() => {
                    void navigate({ to: "/" });
                    setNewApplicationOpen(true);
                  }}
                >
                  <Sparkles className="size-4" />
                  Déposer ma première offre
                </Button>
                <Button variant="outline" onClick={() => void navigate({ to: "/" })}>
                  Accéder à brouillon
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Navigation */}
      {step < TOTAL_STEPS - 1 && (
        <footer className="sticky bottom-0 border-t border-border bg-background/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-3">
            <Button variant="ghost" disabled={step === 0} onClick={goPrevStep}>
              <ArrowLeft className="size-4" />
              Précédent
            </Button>

            <div className="flex items-center gap-2">
              {(step === 4 || step === 5) && (
                <Button
                  variant="ghost"
                  onClick={() => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1))}
                >
                  Passer
                </Button>
              )}
              <Button onClick={goNextStep}>
                {step === 1 && identityStage < 4
                  ? "Champ suivant"
                  : step === 5 && !showFinalBio
                    ? "Dernière touche"
                    : "Continuer"}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
