import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { cn } from "cn";
import { Briefcase, FileText, Plus, Sparkles, UserRound } from "lucide-react";
import { Button } from "ui/components/button";
import { Progress } from "ui/components/progress";
import { useCvStore } from "#/lib/cv-store";
import { NewApplicationDrawer } from "#/components/new-application-drawer";

const NAV_ITEMS = [
  { to: "/", label: "Candidatures", icon: Briefcase },
  { to: "/base-cv", label: "CV socle", icon: FileText },
  { to: "/profile", label: "Mon profil", icon: UserRound },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { setNewApplicationOpen, profile, profileCompleteness } = useCvStore();

  if (pathname.startsWith("/onboarding")) {
    return <>{children}</>;
  }

  const isActive = (to: string) => {
    if (to === "/") {
      return pathname === "/" || pathname.startsWith("/applications");
    }
    return pathname.startsWith(to);
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-xs font-bold text-background">
              b
            </span>
            <span className="text-sm tracking-tight">brouillon</span>
          </Link>
        </div>

        <div className="px-3 pb-3">
          <Button className="w-full justify-start" onClick={() => setNewApplicationOpen(true)}>
            <Plus className="size-4" />
            Nouvelle candidature
          </Button>
        </div>

        <nav aria-label="Navigation principale" className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-border p-3">
          <Link
            to="/onboarding"
            className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Sparkles className="size-3.5" />
            Revoir l'onboarding guidé
          </Link>
          <div className="rounded-lg bg-muted/50 p-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium truncate">{profile.identity.fullName}</span>
              <span className="text-muted-foreground">{profileCompleteness}%</span>
            </div>
            <Progress value={profileCompleteness} className="mt-2 h-1.5" />
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md lg:hidden">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-xs font-bold text-background">
            F
          </span>
          <span className="text-sm tracking-tight">Folio</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/onboarding"
            className="rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Onboarding
          </Link>
          <Button size="sm" onClick={() => setNewApplicationOpen(true)}>
            <Plus className="size-3.5" />
            Candidature
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 lg:pb-10 lg:pl-60">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigation mobile"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <NewApplicationDrawer />
    </div>
  );
}
