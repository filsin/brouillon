import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "cn";
import { Check, Plus, Sparkles, Trash2 } from "lucide-react";
import { Button } from "ui/components/button";
import { Progress } from "ui/components/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui/components/select";
import { Separator } from "ui/components/separator";
import { MonthYearPicker } from "#/components/smart-inputs";
import {
  SKILL_LEVEL_LABELS,
  useCvStore,
  type LanguageLevel,
  type MasterProfile,
  type SkillLevel,
} from "#/lib/cv-store";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

const INLINE_INPUT_CLASS =
  "w-full rounded-md border border-transparent bg-transparent px-1.5 py-0.5 -mx-1.5 transition-colors outline-none hover:bg-muted/60 focus:border-input focus:bg-background focus:ring-2 focus:ring-ring/30";

function ProfileSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-3 py-6 md:grid-cols-[176px_1fr] md:gap-8">
      <div className="md:pt-1 md:text-right">
        <h2 className="text-sm font-medium text-foreground">{title}</h2>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function ProfilePage() {
  const {
    profile,
    profileCompleteness,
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
  } = useCvStore();

  const [draft, setDraft] = React.useState<MasterProfile>(profile);
  const [savedNotice, setSavedNotice] = React.useState(false);

  // Sync draft when items are added/removed via store actions
  React.useEffect(() => {
    setDraft(profile);
  }, [profile]);

  const isDirty = React.useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(profile),
    [draft, profile],
  );

  const handleSave = () => {
    updateIdentity(draft.identity);
    for (const exp of draft.experiences) {
      updateExperience(exp.id, exp);
    }
    for (const edu of draft.education) {
      updateEducation(edu.id, edu);
    }
    for (const skill of draft.skills) {
      updateSkill(skill.id, skill);
    }
    for (const lang of draft.languages) {
      updateLanguage(lang.id, lang);
    }
    for (const cert of draft.certifications) {
      updateCertification(cert.id, cert);
    }
    for (const extra of draft.extras) {
      updateExtra(extra.id, extra);
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="relative pb-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Mon profil</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Clique directement sur n'importe quel texte pour le modifier.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{profileCompleteness}%</span>
            <Progress value={profileCompleteness} className="h-1.5 w-24" />
          </div>
          <Link to="/onboarding">
            <Button variant="outline" size="sm">
              <Sparkles className="size-3.5" />
              Mode guidé
            </Button>
          </Link>
        </div>
      </div>

      <Separator />

      {/* Identité */}
      <ProfileSection title="Identité" hint="En-tête de tes CV">
        <div className="space-y-2">
          <input
            aria-label="Nom complet"
            value={draft.identity.fullName}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                identity: { ...prev.identity, fullName: e.target.value },
              }))
            }
            className={cn(
              INLINE_INPUT_CLASS,
              "text-lg font-semibold tracking-tight text-foreground",
            )}
          />
          <input
            aria-label="Titre professionnel"
            value={draft.identity.headline}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                identity: { ...prev.identity, headline: e.target.value },
              }))
            }
            className={cn(INLINE_INPUT_CLASS, "text-sm text-muted-foreground")}
          />
          <div className="grid gap-1.5 pt-1 sm:grid-cols-3">
            <input
              aria-label="Localisation"
              placeholder="Ville / Mobilité"
              value={draft.identity.location}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  identity: { ...prev.identity, location: e.target.value },
                }))
              }
              className={cn(INLINE_INPUT_CLASS, "text-xs text-muted-foreground")}
            />
            <input
              aria-label="Email"
              placeholder="Email"
              value={draft.identity.email}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  identity: { ...prev.identity, email: e.target.value },
                }))
              }
              className={cn(INLINE_INPUT_CLASS, "text-xs text-muted-foreground")}
            />
            <input
              aria-label="Téléphone"
              placeholder="Téléphone"
              value={draft.identity.phone}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  identity: { ...prev.identity, phone: e.target.value },
                }))
              }
              className={cn(INLINE_INPUT_CLASS, "text-xs text-muted-foreground")}
            />
          </div>
          <textarea
            aria-label="Résumé de profil"
            rows={3}
            placeholder="Ajoute une courte présentation de ton profil..."
            value={draft.identity.summary}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                identity: { ...prev.identity, summary: e.target.value },
              }))
            }
            className={cn(
              INLINE_INPUT_CLASS,
              "mt-1 resize-none text-sm leading-relaxed text-foreground/90",
            )}
          />
        </div>
      </ProfileSection>

      <Separator />

      {/* Expériences */}
      <ProfileSection
        title="Expériences"
        hint={`${draft.experiences.length} poste${draft.experiences.length > 1 ? "s" : ""}`}
      >
        <div className="space-y-6">
          {draft.experiences.map((exp, idx) => (
            <div key={exp.id} className="group space-y-2">
              {idx > 0 && <Separator className="mb-5 opacity-60" />}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 space-y-1">
                  <input
                    aria-label="Intitulé du poste"
                    placeholder="Intitulé du poste"
                    value={exp.role}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        experiences: prev.experiences.map((item) =>
                          item.id === exp.id ? { ...item, role: e.target.value } : item,
                        ),
                      }))
                    }
                    className={cn(INLINE_INPUT_CLASS, "text-sm font-semibold text-foreground")}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      aria-label="Entreprise"
                      placeholder="Entreprise"
                      value={exp.company}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experiences: prev.experiences.map((item) =>
                            item.id === exp.id ? { ...item, company: e.target.value } : item,
                          ),
                        }))
                      }
                      className={cn(
                        INLINE_INPUT_CLASS,
                        "w-40 text-xs font-medium text-muted-foreground",
                      )}
                    />
                    <input
                      aria-label="Ville"
                      placeholder="Ville"
                      value={exp.location}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experiences: prev.experiences.map((item) =>
                            item.id === exp.id ? { ...item, location: e.target.value } : item,
                          ),
                        }))
                      }
                      className={cn(INLINE_INPUT_CLASS, "w-32 text-xs text-muted-foreground")}
                    />
                    <div className="flex items-center gap-1.5">
                      <MonthYearPicker
                        value={exp.startDate}
                        onChange={(val) =>
                          setDraft((prev) => ({
                            ...prev,
                            experiences: prev.experiences.map((item) =>
                              item.id === exp.id ? { ...item, startDate: val } : item,
                            ),
                          }))
                        }
                        placeholder="Début"
                        className="h-7 w-32 border-transparent bg-transparent px-1.5 text-xs hover:bg-muted/60"
                      />
                      <span className="text-xs text-muted-foreground">—</span>
                      <MonthYearPicker
                        value={exp.endDate}
                        allowCurrent
                        onChange={(val) =>
                          setDraft((prev) => ({
                            ...prev,
                            experiences: prev.experiences.map((item) =>
                              item.id === exp.id
                                ? {
                                    ...item,
                                    endDate: val,
                                    current: val === "Aujourd'hui",
                                  }
                                : item,
                            ),
                          }))
                        }
                        placeholder="Fin"
                        className="h-7 w-32 border-transparent bg-transparent px-1.5 text-xs hover:bg-muted/60"
                      />
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Supprimer ${exp.role}`}
                  className="opacity-60 hover:opacity-100"
                  onClick={() => removeExperience(exp.id)}
                >
                  <Trash2 className="size-3.5 text-muted-foreground" />
                </Button>
              </div>

              <textarea
                aria-label="Réalisations"
                rows={Math.max(2, exp.highlights.length)}
                placeholder="Une réalisation par ligne..."
                value={exp.highlights.join("\n")}
                onChange={(e) => {
                  const lines = e.target.value.split("\n");
                  setDraft((prev) => ({
                    ...prev,
                    experiences: prev.experiences.map((item) =>
                      item.id === exp.id ? { ...item, highlights: lines } : item,
                    ),
                  }));
                }}
                className={cn(
                  INLINE_INPUT_CLASS,
                  "resize-none text-xs leading-relaxed text-foreground/85",
                )}
              />
            </div>
          ))}

          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 text-muted-foreground hover:text-foreground"
            onClick={() =>
              addExperience({
                role: "Nouveau poste",
                company: "Entreprise",
                location: "Paris",
                startDate: "Janvier 2024",
                endDate: "Aujourd'hui",
                current: true,
                highlights: ["Décris ton impact principal ici..."],
              })
            }
          >
            <Plus className="size-3.5" />
            Ajouter une expérience
          </Button>
        </div>
      </ProfileSection>

      <Separator />

      {/* Formations */}
      <ProfileSection title="Formations" hint="Diplômes & écoles">
        <div className="space-y-4">
          {draft.education.map((edu, idx) => (
            <div key={edu.id} className="space-y-1">
              {idx > 0 && <Separator className="mb-4 opacity-60" />}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 space-y-1">
                  <input
                    aria-label="Diplôme"
                    value={edu.degree}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        education: prev.education.map((item) =>
                          item.id === edu.id ? { ...item, degree: e.target.value } : item,
                        ),
                      }))
                    }
                    className={cn(INLINE_INPUT_CLASS, "text-sm font-semibold text-foreground")}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      aria-label="École"
                      value={edu.school}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id ? { ...item, school: e.target.value } : item,
                          ),
                        }))
                      }
                      className={cn(INLINE_INPUT_CLASS, "w-52 text-xs text-muted-foreground")}
                    />
                    <MonthYearPicker
                      value={edu.startDate}
                      onChange={(val) =>
                        setDraft((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id ? { ...item, startDate: val } : item,
                          ),
                        }))
                      }
                      placeholder="Début"
                      className="h-7 w-28 border-transparent bg-transparent px-1.5 text-xs hover:bg-muted/60"
                    />
                    <span className="text-xs text-muted-foreground">—</span>
                    <MonthYearPicker
                      value={edu.endDate}
                      onChange={(val) =>
                        setDraft((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id ? { ...item, endDate: val } : item,
                          ),
                        }))
                      }
                      placeholder="Fin"
                      className="h-7 w-28 border-transparent bg-transparent px-1.5 text-xs hover:bg-muted/60"
                    />
                  </div>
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
            </div>
          ))}

          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 text-muted-foreground hover:text-foreground"
            onClick={() =>
              addEducation({
                degree: "Nouveau diplôme",
                school: "Établissement",
                location: "France",
                startDate: "2020",
                endDate: "2022",
                details: "",
              })
            }
          >
            <Plus className="size-3.5" />
            Ajouter une formation
          </Button>
        </div>
      </ProfileSection>

      <Separator />

      {/* Compétences & logiciels */}
      <ProfileSection title="Compétences" hint="Savoir-faire & logiciels">
        <div className="divide-y divide-border/60">
          {draft.skills.map((skill) => (
            <div key={skill.id} className="flex items-center justify-between gap-3 py-2 first:pt-0">
              <input
                aria-label="Nom de la compétence"
                value={skill.name}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    skills: prev.skills.map((item) =>
                      item.id === skill.id ? { ...item, name: e.target.value } : item,
                    ),
                  }))
                }
                className={cn(INLINE_INPUT_CLASS, "max-w-xs text-sm font-medium")}
              />

              <div className="flex items-center gap-1.5">
                <Select
                  value={skill.level ?? "none"}
                  onValueChange={(val) => {
                    setDraft((prev) => ({
                      ...prev,
                      skills: prev.skills.map((item) =>
                        item.id === skill.id
                          ? {
                              ...item,
                              level: !val || val === "none" ? undefined : (val as SkillLevel),
                            }
                          : item,
                      ),
                    }));
                  }}
                >
                  <SelectTrigger
                    size="sm"
                    aria-label={`Niveau pour ${skill.name}`}
                    className="h-7 w-32 border-transparent bg-transparent text-xs text-muted-foreground hover:bg-muted/60"
                  >
                    <SelectValue placeholder="Non précisé" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Non précisé</SelectItem>
                    {(["notions", "operationnel", "avance", "expert"] as SkillLevel[]).map(
                      (lvl) => (
                        <SelectItem key={lvl} value={lvl}>
                          {SKILL_LEVEL_LABELS[lvl]}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Supprimer ${skill.name}`}
                  onClick={() => removeSkill(skill.id)}
                >
                  <Trash2 className="size-3.5 text-muted-foreground" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="mt-2 -ml-2 text-muted-foreground hover:text-foreground"
          onClick={() =>
            addSkill({
              name: "Nouvelle compétence",
              category: "logiciel",
            })
          }
        >
          <Plus className="size-3.5" />
          Ajouter une compétence
        </Button>
      </ProfileSection>

      <Separator />

      {/* Langues */}
      <ProfileSection title="Langues" hint="Niveau & certification">
        <div className="divide-y divide-border/60">
          {draft.languages.map((lang) => (
            <div
              key={lang.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2 first:pt-0"
            >
              <input
                aria-label="Langue"
                value={lang.name}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    languages: prev.languages.map((item) =>
                      item.id === lang.id ? { ...item, name: e.target.value } : item,
                    ),
                  }))
                }
                className={cn(INLINE_INPUT_CLASS, "w-32 text-sm font-medium")}
              />

              <div className="flex items-center gap-2">
                <input
                  aria-label={`Certification pour ${lang.name}`}
                  placeholder="Certification (ex. TOEIC)"
                  value={lang.certification ?? ""}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      languages: prev.languages.map((item) =>
                        item.id === lang.id ? { ...item, certification: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "w-40 text-xs text-muted-foreground")}
                />
                <Select
                  value={lang.level}
                  onValueChange={(val) => {
                    if (!val) return;
                    setDraft((prev) => ({
                      ...prev,
                      languages: prev.languages.map((item) =>
                        item.id === lang.id ? { ...item, level: val as LanguageLevel } : item,
                      ),
                    }));
                  }}
                >
                  <SelectTrigger
                    size="sm"
                    aria-label={`Niveau pour ${lang.name}`}
                    className="h-7 w-24 border-transparent bg-transparent text-xs hover:bg-muted/60"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(["A2", "B1", "B2", "C1", "C2", "Natif"] as LanguageLevel[]).map((lvl) => (
                      <SelectItem key={lvl} value={lvl}>
                        {lvl}
                      </SelectItem>
                    ))}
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
          ))}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 -ml-2 text-muted-foreground hover:text-foreground"
          onClick={() => addLanguage({ name: "Allemand", level: "B1" })}
        >
          <Plus className="size-3.5" />
          Ajouter une langue
        </Button>
      </ProfileSection>

      <Separator />

      {/* Certifications */}
      <ProfileSection title="Certifications">
        <div className="space-y-2.5">
          {draft.certifications.map((cert) => (
            <div key={cert.id} className="flex items-center justify-between gap-2">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <input
                  aria-label="Nom de la certification"
                  value={cert.name}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      certifications: prev.certifications.map((item) =>
                        item.id === cert.id ? { ...item, name: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "min-w-48 flex-1 text-sm font-medium")}
                />
                <input
                  aria-label="Organisme"
                  value={cert.issuer}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      certifications: prev.certifications.map((item) =>
                        item.id === cert.id ? { ...item, issuer: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "w-28 text-xs text-muted-foreground")}
                />
                <input
                  aria-label="Année"
                  value={cert.year}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      certifications: prev.certifications.map((item) =>
                        item.id === cert.id ? { ...item, year: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "w-16 text-xs text-muted-foreground")}
                />
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={`Supprimer ${cert.name}`}
                onClick={() => removeCertification(cert.id)}
              >
                <Trash2 className="size-3.5 text-muted-foreground" />
              </Button>
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 text-muted-foreground hover:text-foreground"
            onClick={() =>
              addCertification({
                name: "Nouvelle certification",
                issuer: "Organisme",
                year: "2026",
              })
            }
          >
            <Plus className="size-3.5" />
            Ajouter une certification
          </Button>
        </div>
      </ProfileSection>

      <Separator />

      {/* Associatif & Hobbies */}
      <ProfileSection title="Associatif & hobbies" hint="Optionnel sur les CV">
        <div className="space-y-3">
          {draft.extras.map((extra) => (
            <div key={extra.id} className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-0.5">
                <input
                  aria-label="Titre"
                  value={extra.title}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      extras: prev.extras.map((item) =>
                        item.id === extra.id ? { ...item, title: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "text-sm font-medium")}
                />
                <input
                  aria-label="Description"
                  placeholder="Courte description..."
                  value={extra.description}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      extras: prev.extras.map((item) =>
                        item.id === extra.id ? { ...item, description: e.target.value } : item,
                      ),
                    }))
                  }
                  className={cn(INLINE_INPUT_CLASS, "text-xs text-muted-foreground")}
                />
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={`Supprimer ${extra.title}`}
                onClick={() => removeExtra(extra.id)}
              >
                <Trash2 className="size-3.5 text-muted-foreground" />
              </Button>
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 text-muted-foreground hover:text-foreground"
            onClick={() =>
              addExtra({
                type: "hobby",
                title: "Nouvel engagement ou centre d'intérêt",
                description: "",
              })
            }
          >
            <Plus className="size-3.5" />
            Ajouter
          </Button>
        </div>
      </ProfileSection>

      {/* Floating Save Bar (appears only when editing) */}
      {(isDirty || savedNotice) && (
        <div className="fixed right-4 bottom-20 z-40 flex items-center gap-2 rounded-xl border border-border bg-background/95 p-2 shadow-lg backdrop-blur-md lg:right-8 lg:bottom-6">
          {savedNotice && !isDirty ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-600">
              <Check className="size-3.5" />
              Modifications sauvegardées
            </span>
          ) : (
            <>
              <span className="hidden px-2 text-xs text-muted-foreground sm:inline">
                Modifications non enregistrées
              </span>
              <Button variant="ghost" size="sm" onClick={() => setDraft(profile)}>
                Annuler
              </Button>
              <Button size="sm" onClick={handleSave}>
                Sauvegarder
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
