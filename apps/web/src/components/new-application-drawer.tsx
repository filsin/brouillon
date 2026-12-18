import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, FileText, FileUp, Link2, Loader2, Send, Sparkles } from "lucide-react";
import { Button } from "ui/components/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "ui/components/drawer";
import { Input } from "ui/components/input";
import { Label } from "ui/components/label";
import { Progress } from "ui/components/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "ui/components/tabs";
import { Textarea } from "ui/components/textarea";
import { TONE_LABELS, useCvStore, type ApplicationSource, type LetterTone } from "#/lib/cv-store";

const GENERATION_STEPS = [
  "Analyse des exigences de l'offre",
  "Sélection des expériences pertinentes",
  "Mise en page du CV adapté",
  "Rédaction de la lettre de motivation",
];

export function NewApplicationDrawer() {
  const { newApplicationOpen, setNewApplicationOpen, createApplication } = useCvStore();
  const navigate = useNavigate();

  const [source, setSource] = React.useState<ApplicationSource>("url");
  const [url, setUrl] = React.useState("");
  const [jobText, setJobText] = React.useState("");
  const [pdfName, setPdfName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [role, setRole] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [spontaneousContext, setSpontaneousContext] = React.useState("");
  const [tone, setTone] = React.useState<LetterTone>("direct");
  const [generatingStep, setGeneratingStep] = React.useState<number | null>(null);

  const resetForm = React.useCallback(() => {
    setUrl("");
    setJobText("");
    setPdfName("");
    setCompany("");
    setRole("");
    setLocation("");
    setSpontaneousContext("");
    setTone("direct");
    setGeneratingStep(null);
  }, []);

  const canSubmit = React.useMemo(() => {
    if (generatingStep !== null) return false;
    if (source === "url") return url.trim().length > 4;
    if (source === "text") return jobText.trim().length > 10;
    if (source === "pdf") return pdfName.length > 0;
    return company.trim().length > 0 && role.trim().length > 0;
  }, [company, generatingStep, jobText, pdfName, role, source, url]);

  const handleGenerate = () => {
    if (!canSubmit) return;
    setGeneratingStep(0);

    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      if (step < GENERATION_STEPS.length) {
        setGeneratingStep(step);
      } else {
        window.clearInterval(interval);
        const inferredCompany =
          company.trim() ||
          (source === "url"
            ? url
                .replace(/^https?:\/\/(www\.)?/, "")
                .split(/[./]/)[0]
                ?.replace(/^./, (c) => c.toUpperCase()) || "Entreprise cible"
            : source === "pdf"
              ? pdfName.replace(/\.pdf$/i, "")
              : "Entreprise cible");

        const created = createApplication({
          source,
          company: inferredCompany,
          role: role.trim() || "Product Designer Senior",
          location: location.trim() || "Paris / Remote",
          sourceLabel:
            source === "url"
              ? url.trim()
              : source === "pdf"
                ? pdfName
                : source === "spontaneous"
                  ? "Candidature spontanée"
                  : "Annonce copiée-collée",
          jobExcerpt:
            source === "text"
              ? jobText.trim().slice(0, 260)
              : source === "spontaneous"
                ? spontaneousContext.trim() ||
                  `Candidature spontanée pour rejoindre ${inferredCompany} en tant que ${role.trim()}.`
                : `Offre importée depuis ${source === "url" ? url.trim() : pdfName}.`,
          tone,
        });

        setNewApplicationOpen(false);
        resetForm();
        void navigate({
          to: "/applications/$applicationId",
          params: { applicationId: created.id },
        });
      }
    }, 450);
  };

  return (
    <Drawer
      open={newApplicationOpen}
      onOpenChange={(open) => {
        if (generatingStep !== null) return;
        setNewApplicationOpen(open);
        if (!open) resetForm();
      }}
      showSwipeHandle
      swipeDirection="down"
    >
      <DrawerContent className="mx-auto max-w-xl">
        <DrawerHeader className="text-left">
          <DrawerTitle>Nouvelle candidature</DrawerTitle>
          <DrawerDescription>
            Dépose une offre ou lance une candidature spontanée : on adapte ton CV et ta lettre à
            partir de ton profil.
          </DrawerDescription>
        </DrawerHeader>

        <div className="overflow-y-auto px-4 py-4">
          {generatingStep !== null ? (
            <div className="space-y-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Génération du dossier sur mesure…</p>
                  <p className="text-xs text-muted-foreground">
                    Adaptation à partir de ton profil maître
                  </p>
                </div>
              </div>
              <Progress value={((generatingStep + 1) / GENERATION_STEPS.length) * 100} />
              <ul className="space-y-2.5">
                {GENERATION_STEPS.map((label, index) => {
                  const done = index < generatingStep;
                  const active = index === generatingStep;
                  return (
                    <li key={label} className="flex items-center gap-2.5 text-sm">
                      {done ? (
                        <CheckCircle2 className="size-4 text-emerald-600" />
                      ) : active ? (
                        <Loader2 className="size-4 animate-spin text-foreground" />
                      ) : (
                        <span className="size-4 rounded-full border border-border" />
                      )}
                      <span
                        className={done || active ? "text-foreground" : "text-muted-foreground"}
                      >
                        {label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <Tabs
              value={source}
              onValueChange={(val) => {
                if (val) setSource(val as ApplicationSource);
              }}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="url">
                  <Link2 className="size-3.5" />
                  <span className="hidden sm:inline">Lien</span>
                </TabsTrigger>
                <TabsTrigger value="text">
                  <FileText className="size-3.5" />
                  <span className="hidden sm:inline">Annonce</span>
                </TabsTrigger>
                <TabsTrigger value="pdf">
                  <FileUp className="size-3.5" />
                  <span className="hidden sm:inline">PDF</span>
                </TabsTrigger>
                <TabsTrigger value="spontaneous">
                  <Send className="size-3.5" />
                  <span className="hidden sm:inline">Spontanée</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="url" className="mt-4 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="offer-url">Lien de l'offre d'emploi</Label>
                  <Input
                    id="offer-url"
                    type="url"
                    placeholder="https://www.welcometothejungle.com/fr/companies/..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-company-url">Entreprise (optionnel)</Label>
                    <Input
                      id="offer-company-url"
                      placeholder="Ex. Doctolib"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-role-url">Poste (optionnel)</Label>
                    <Input
                      id="offer-role-url"
                      placeholder="Ex. Product Designer"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="text" className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-company-text">Entreprise</Label>
                    <Input
                      id="offer-company-text"
                      placeholder="Ex. PayFit"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-role-text">Intitulé du poste</Label>
                    <Input
                      id="offer-role-text"
                      placeholder="Ex. Senior Product Designer"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="offer-text">Contenu de l'annonce</Label>
                  <Textarea
                    id="offer-text"
                    rows={5}
                    placeholder="Colle ici les missions, le profil recherché et les compétences attendues..."
                    value={jobText}
                    onChange={(e) => setJobText(e.target.value)}
                  />
                </div>
              </TabsContent>

              <TabsContent value="pdf" className="mt-4 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="offer-pdf">Fiche de poste (PDF)</Label>
                  <label
                    htmlFor="offer-pdf"
                    className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center transition-colors hover:bg-muted/50"
                  >
                    <FileUp className="size-6 text-muted-foreground" />
                    <div className="text-sm font-medium">
                      {pdfName || "Sélectionner un fichier PDF"}
                    </div>
                    <p className="text-xs text-muted-foreground">PDF jusqu'à 10 Mo</p>
                    <input
                      id="offer-pdf"
                      type="file"
                      accept=".pdf,application/pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setPdfName(file.name);
                      }}
                    />
                  </label>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-company-pdf">Entreprise</Label>
                    <Input
                      id="offer-company-pdf"
                      placeholder="Ex. Back Market"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="offer-role-pdf">Poste</Label>
                    <Input
                      id="offer-role-pdf"
                      placeholder="Ex. Staff Designer"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="spontaneous" className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="spont-company">Entreprise visée</Label>
                    <Input
                      id="spont-company"
                      placeholder="Ex. Mistral AI"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="spont-role">Poste souhaité</Label>
                    <Input
                      id="spont-role"
                      placeholder="Ex. Product Designer"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="spont-location">Localisation</Label>
                  <Input
                    id="spont-location"
                    placeholder="Ex. Paris / Remote"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="spont-context">Pourquoi cette entreprise ? (optionnel)</Label>
                  <Textarea
                    id="spont-context"
                    rows={3}
                    placeholder="Un produit que tu utilises, un lancement récent, une équipe précise..."
                    value={spontaneousContext}
                    onChange={(e) => setSpontaneousContext(e.target.value)}
                  />
                </div>
              </TabsContent>

              <div className="mt-4 space-y-1.5 border-t border-border pt-4">
                <Label>Ton de la lettre de motivation</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(["formel", "direct", "enthousiaste"] as LetterTone[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTone(item)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        tone === item
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {TONE_LABELS[item]}
                    </button>
                  ))}
                </div>
              </div>
            </Tabs>
          )}
        </div>

        {generatingStep === null && (
          <DrawerFooter className="flex-row justify-end gap-2 border-t border-border pt-3">
            <Button variant="outline" onClick={() => setNewApplicationOpen(false)}>
              Annuler
            </Button>
            <Button disabled={!canSubmit} onClick={handleGenerate}>
              <Sparkles className="size-4" />
              Générer le CV et la lettre
            </Button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
