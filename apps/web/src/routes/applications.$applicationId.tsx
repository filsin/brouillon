import * as React from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Mail,
  MoreHorizontal,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Badge } from "ui/components/badge";
import { Button } from "ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "ui/components/card";
import { Checkbox } from "ui/components/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "ui/components/dropdown-menu";
import { Input } from "ui/components/input";
import { Label } from "ui/components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui/components/select";
import { Separator } from "ui/components/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "ui/components/sheet";
import { Switch } from "ui/components/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "ui/components/tabs";
import { Textarea } from "ui/components/textarea";
import { CvPreview } from "#/components/cv-preview";
import {
  STATUS_LABELS,
  TEMPLATE_LABELS,
  TONE_LABELS,
  useCvStore,
  type ApplicationStatus,
  type CvTemplate,
  type LetterTone,
} from "#/lib/cv-store";

export const Route = createFileRoute("/applications/$applicationId")({
  component: ApplicationDossierPage,
});

function ApplicationDossierPage() {
  const { applicationId } = Route.useParams();
  const navigate = useNavigate();
  const { profile, applications, updateApplication, deleteApplication } = useCvStore();

  const application = applications.find((a) => a.id === applicationId);
  const [activeTab, setActiveTab] = React.useState<"cv" | "letter" | "match">("cv");
  const [copiedLetter, setCopiedLetter] = React.useState(false);
  const [refineOpen, setRefineOpen] = React.useState(false);
  const [customPrompt, setCustomPrompt] = React.useState("");

  if (!application) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center py-12 text-center">
          <p className="text-sm font-medium">Candidature introuvable</p>
          <Link to="/" className="mt-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="size-3.5" />
              Retour aux candidatures
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const toggleExperience = (expId: string, checked: boolean) => {
    const next = checked
      ? Array.from(new Set([...application.includedExperienceIds, expId]))
      : application.includedExperienceIds.filter((id) => id !== expId);
    updateApplication(application.id, { includedExperienceIds: next });
  };

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(application.coverLetter);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS previews.
    }
    setCopiedLetter(true);
    window.setTimeout(() => setCopiedLetter(false), 2000);
  };

  const handleApplyPrompt = () => {
    if (!customPrompt.trim()) return;
    updateApplication(application.id, {
      adaptationReasons: [
        `Consigne appliquée : « ${customPrompt.trim()} »`,
        ...application.adaptationReasons,
      ],
    });
    setCustomPrompt("");
    setRefineOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Candidatures
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
              {application.company}
            </h1>
            <Badge variant="secondary" className="gap-1 text-xs">
              <Sparkles className="size-3" />
              {application.matchScore}% match
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {application.role} · {application.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={application.status}
            onValueChange={(value) => {
              if (value) {
                updateApplication(application.id, {
                  status: value as ApplicationStatus,
                });
              }
            }}
          >
            <SelectTrigger size="sm" aria-label="Statut de la candidature" className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["draft", "ready", "sent", "interview", "rejected"] as ApplicationStatus[]).map(
                (status) => (
                  <SelectItem key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>

          <Sheet open={refineOpen} onOpenChange={setRefineOpen}>
            <SheetTrigger render={<Button variant="outline" size="sm" />}>
              <SlidersHorizontal className="size-3.5" />
              Affiner
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle>Affiner ce dossier</SheetTitle>
                <SheetDescription>
                  Ces réglages ne modifient que la candidature pour {application.company}.
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto px-4 pb-4">
                <div className="space-y-2">
                  <Label>Modèle de CV</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["editorial", "modern", "compact"] as CvTemplate[]).map((tpl) => (
                      <button
                        key={tpl}
                        type="button"
                        onClick={() => updateApplication(application.id, { template: tpl })}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                          application.template === tpl
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {TEMPLATE_LABELS[tpl].name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="custom-headline">Titre affiché sur ce CV</Label>
                  <Input
                    id="custom-headline"
                    value={application.customHeadline}
                    onChange={(e) =>
                      updateApplication(application.id, {
                        customHeadline: e.target.value,
                      })
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-2.5">
                  <Label>Expériences incluses</Label>
                  <div className="space-y-2">
                    {profile.experiences.map((exp) => {
                      const checked = application.includedExperienceIds.includes(exp.id);
                      return (
                        <label
                          key={exp.id}
                          className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border p-2.5 text-xs"
                        >
                          <Checkbox
                            checked={checked}
                            onCheckedChange={(val) => toggleExperience(exp.id, Boolean(val))}
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-foreground">{exp.role}</p>
                            <p className="text-muted-foreground">
                              {exp.company} · {exp.startDate} — {exp.endDate}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-xs font-medium">Engagements & hobbies</p>
                    <p className="text-[11px] text-muted-foreground">
                      Afficher la section en bas du CV
                    </p>
                  </div>
                  <Switch
                    checked={application.includeExtras}
                    onCheckedChange={(checked) =>
                      updateApplication(application.id, {
                        includeExtras: Boolean(checked),
                      })
                    }
                    aria-label="Inclure engagements et hobbies"
                  />
                </div>

                <Separator />

                <div className="space-y-1.5">
                  <Label htmlFor="custom-prompt">Consigne d'ajustement rapide</Label>
                  <Textarea
                    id="custom-prompt"
                    rows={3}
                    placeholder="Ex. Insiste sur l'accessibilité WCAG et raccourcis la lettre..."
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                  />
                </div>
              </div>

              <SheetFooter className="border-t border-border">
                <Button
                  disabled={!customPrompt.trim()}
                  onClick={handleApplyPrompt}
                  className="w-full"
                >
                  <Sparkles className="size-4" />
                  Appliquer la consigne
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Button size="sm" onClick={() => window.print()}>
            <Download className="size-3.5" />
            <span className="hidden sm:inline">PDF</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" aria-label="Plus d'actions" />}
            >
              <MoreHorizontal className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  deleteApplication(application.id);
                  void navigate({ to: "/" });
                }}
              >
                <Trash2 className="size-3.5" />
                Supprimer le dossier
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Segmented Navigation: CV | Lettre | Adaptation */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => {
          if (v) setActiveTab(v as "cv" | "letter" | "match");
        }}
        className="w-full"
      >
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="cv">
            <FileText className="size-3.5" />
            CV adapté
          </TabsTrigger>
          <TabsTrigger value="letter">
            <Mail className="size-3.5" />
            Lettre
          </TabsTrigger>
          <TabsTrigger value="match">
            <Sparkles className="size-3.5" />
            Adaptation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cv" className="mt-4">
          <Card className="bg-muted/30">
            <CardContent className="p-3 sm:p-8">
              <CvPreview
                profile={profile}
                template={application.template}
                headline={application.customHeadline}
                includedExperienceIds={application.includedExperienceIds}
                includedSkillIds={application.includedSkillIds}
                includeExtras={application.includeExtras}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="letter" className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Ton :</span>
              {(["formel", "direct", "enthousiaste"] as LetterTone[]).map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => updateApplication(application.id, { letterTone: tone })}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    application.letterTone === tone
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {TONE_LABELS[tone]}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={handleCopyLetter}>
              {copiedLetter ? (
                <>
                  <Check className="size-3.5 text-emerald-600" />
                  Copiée
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  Copier le texte
                </>
              )}
            </Button>
          </div>

          <Card>
            <CardContent className="p-6 sm:p-10">
              <div className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-foreground/90 whitespace-pre-line">
                {application.coverLetter}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="match" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">
                  Ce qui a été adapté pour {application.company}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2.5 text-sm">
                  {application.adaptationReasons.map((reason) => (
                    <li key={reason} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span className="text-foreground/90">{reason}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Mots-clés mis en avant
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {application.highlightedKeywords.map((kw) => (
                      <Badge key={kw} variant="secondary">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Contexte de l'offre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-xs text-muted-foreground break-all">
                  Source : {application.sourceLabel}
                </p>
                <p className="leading-relaxed text-foreground/90">{application.jobExcerpt}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
