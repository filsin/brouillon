import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Download, Share2, SlidersHorizontal } from "lucide-react";
import { Button } from "ui/components/button";
import { Card, CardContent } from "ui/components/card";
import { CvPreview } from "#/components/cv-preview";
import { TEMPLATE_LABELS, useCvStore, type CvTemplate } from "#/lib/cv-store";

export const Route = createFileRoute("/base-cv")({
  component: BaseCvPage,
});

function BaseCvPage() {
  const { profile, baseCvTemplate, setBaseCvTemplate } = useCvStore();
  const [copiedLink, setCopiedLink] = React.useState(false);

  const handleShare = () => {
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">CV passe-partout</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ta version socle générée depuis ton profil maître, prête pour les échanges rapides.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/profile">
            <Button variant="outline" size="sm">
              <SlidersHorizontal className="size-3.5" />
              Modifier mon profil
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={handleShare}>
            {copiedLink ? (
              <>
                <Check className="size-3.5 text-emerald-600" />
                Lien copié
              </>
            ) : (
              <>
                <Share2 className="size-3.5" />
                Partager
              </>
            )}
          </Button>
          <Button size="sm" onClick={() => window.print()}>
            <Download className="size-3.5" />
            Exporter PDF
          </Button>
        </div>
      </div>

      {/* Template Picker */}
      <div className="grid gap-3 sm:grid-cols-3">
        {(["editorial", "modern", "compact"] as CvTemplate[]).map((tpl) => {
          const active = baseCvTemplate === tpl;
          return (
            <button
              key={tpl}
              type="button"
              onClick={() => setBaseCvTemplate(tpl)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? "border-foreground bg-muted/50"
                  : "border-border bg-background hover:border-foreground/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{TEMPLATE_LABELS[tpl].name}</span>
                {active && <span className="size-2 rounded-full bg-foreground" />}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {TEMPLATE_LABELS[tpl].description}
              </p>
            </button>
          );
        })}
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-4 sm:p-8">
          <CvPreview profile={profile} template={baseCvTemplate} />
        </CardContent>
      </Card>
    </div>
  );
}
