import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FileUp,
  Link2,
  MoreHorizontal,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Badge } from "ui/components/badge";
import { Button } from "ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "ui/components/dropdown-menu";
import { Separator } from "ui/components/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ui/components/table";
import {
  STATUS_LABELS,
  TEMPLATE_LABELS,
  useCvStore,
  type ApplicationSource,
  type ApplicationStatus,
} from "#/lib/cv-store";

export const Route = createFileRoute("/")({
  component: ApplicationsDashboard,
});

const STATUS_BADGE_STYLES: Record<ApplicationStatus, string> = {
  draft: "bg-muted text-muted-foreground border-transparent",
  ready:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900",
  sent: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
  interview:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900",
  rejected:
    "bg-neutral-100 text-neutral-500 border-neutral-200 dark:bg-neutral-900 dark:text-neutral-400",
};

const SOURCE_META: Record<
  ApplicationSource,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  url: { label: "Lien", icon: Link2 },
  text: { label: "Annonce", icon: FileText },
  pdf: { label: "PDF", icon: FileUp },
  spontaneous: { label: "Spontanée", icon: Send },
};

function ApplicationsDashboard() {
  const {
    applications,
    baseCvTemplate,
    setNewApplicationOpen,
    updateApplication,
    duplicateApplication,
    deleteApplication,
  } = useCvStore();

  const [filter, setFilter] = React.useState<"all" | ApplicationStatus>("all");

  const filtered = React.useMemo(() => {
    if (filter === "all") return applications;
    return applications.filter((a) => a.status === filter);
  }, [applications, filter]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Candidatures</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Un CV et une lettre adaptés à chaque offre, générés depuis ton profil maître.
          </p>
        </div>
        <Button onClick={() => setNewApplicationOpen(true)} className="hidden sm:inline-flex">
          <Plus className="size-4" />
          Nouvelle candidature
        </Button>
      </div>

      {/* Subtle Base CV Row (no heavy card) */}
      <div className="flex flex-col justify-between gap-3 py-1 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <FileText className="size-4 shrink-0 text-muted-foreground" />
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
            <span className="font-medium">CV passe-partout</span>
            <Badge variant="secondary" className="text-[11px]">
              {TEMPLATE_LABELS[baseCvTemplate].name}
            </Badge>
            <span className="text-xs text-muted-foreground">
              — synchronisé avec ton profil maître
            </span>
          </div>
        </div>
        <Link to="/base-cv" className="w-fit">
          <Button variant="ghost" size="sm" className="px-2">
            Voir le CV socle
            <ArrowUpRight className="size-3.5" />
          </Button>
        </Link>
      </div>

      <Separator />

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {(["all", "ready", "interview", "sent", "draft"] as Array<"all" | ApplicationStatus>).map(
          (key) => {
            const active = filter === key;
            const count =
              key === "all"
                ? applications.length
                : applications.filter((a) => a.status === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{key === "all" ? "Toutes" : STATUS_LABELS[key]}</span>
                <span className={active ? "text-background/75" : "text-muted-foreground/70"}>
                  {count}
                </span>
              </button>
            );
          },
        )}
      </div>

      {/* Applications Table with vertical separators */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-14 text-center">
          <Sparkles className="size-5 text-muted-foreground" />
          <p className="mt-3 text-sm font-medium">Aucune candidature dans ce filtre</p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            Colle le lien d'une offre ou lance une candidature spontanée pour générer un CV sur
            mesure.
          </p>
          <Button size="sm" className="mt-4" onClick={() => setNewApplicationOpen(true)}>
            <Plus className="size-3.5" />
            Nouvelle candidature
          </Button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow className="divide-x divide-border/70 bg-muted/40 hover:bg-muted/40">
                <TableHead className="w-[40%]">Entreprise & poste</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="hidden md:table-cell">Source</TableHead>
                <TableHead className="hidden sm:table-cell">Match</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead className="w-12 text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((app) => {
                const SourceIcon = SOURCE_META[app.source].icon;
                return (
                  <TableRow key={app.id} className="divide-x divide-border/60">
                    <TableCell className="whitespace-normal">
                      <Link
                        to="/applications/$applicationId"
                        params={{ applicationId: app.id }}
                        className="group block"
                      >
                        <p className="font-medium text-foreground group-hover:underline">
                          {app.company}
                        </p>
                        <p className="text-xs text-muted-foreground">{app.role}</p>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={STATUS_BADGE_STYLES[app.status]}>
                        {STATUS_LABELS[app.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground md:table-cell">
                      <span className="inline-flex items-center gap-1.5">
                        <SourceIcon className="size-3.5" />
                        {SOURCE_META[app.source].label}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                        <Sparkles className="size-3" />
                        {app.matchScore}%
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground lg:table-cell">
                      {app.createdAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Actions pour ${app.company}`}
                            />
                          }
                        >
                          <MoreHorizontal className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                            {(
                              [
                                "draft",
                                "ready",
                                "sent",
                                "interview",
                                "rejected",
                              ] as ApplicationStatus[]
                            ).map((status) => (
                              <DropdownMenuItem
                                key={status}
                                onClick={() => updateApplication(app.id, { status })}
                              >
                                {STATUS_LABELS[status]}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => duplicateApplication(app.id)}>
                              <Copy className="size-3.5" />
                              Dupliquer
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => deleteApplication(app.id)}
                            >
                              <Trash2 className="size-3.5" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
