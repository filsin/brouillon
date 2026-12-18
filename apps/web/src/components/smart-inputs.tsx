import * as React from "react";
import * as chrono from "chrono-node";
import { cn } from "cn";
import { Calendar, Check, ChevronLeft, ChevronRight, Search, Sparkles } from "lucide-react";
import { Button } from "ui/components/button";
import { Input } from "ui/components/input";
import { Popover, PopoverContent, PopoverTrigger } from "ui/components/popover";

const MONTHS_FR = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
] as const;

const MONTHS_SHORT_FR = [
  "Jan",
  "Fév",
  "Mar",
  "Avr",
  "Mai",
  "Juin",
  "Juil",
  "Août",
  "Sep",
  "Oct",
  "Nov",
  "Déc",
] as const;

function formatMonthYear(date: Date) {
  return `${MONTHS_FR[date.getMonth()]} ${date.getFullYear()}`;
}

function parseNaturalMonthYear(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Direct "2022" year-only input
  if (/^(19|20)\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  const lower = trimmed.toLowerCase();
  if (
    lower === "aujourd'hui" ||
    lower === "aujourdhui" ||
    lower === "en cours" ||
    lower === "présent" ||
    lower === "present"
  ) {
    return "Aujourd'hui";
  }

  const parsed = chrono.fr.parseDate(trimmed, new Date()) ?? chrono.parseDate(trimmed, new Date());

  if (!parsed) return null;
  return formatMonthYear(parsed);
}

interface MonthYearPickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  allowCurrent?: boolean;
  className?: string;
  id?: string;
}

export function MonthYearPicker({
  value,
  onChange,
  placeholder = "Mois / Année",
  allowCurrent = false,
  className,
  id,
}: MonthYearPickerProps) {
  const [open, setOpen] = React.useState(false);
  const [viewYear, setViewYear] = React.useState(() => {
    const match = value.match(/(19|20)\d{2}/);
    return match ? Number(match[0]) : new Date().getFullYear();
  });
  const [naturalText, setNaturalText] = React.useState("");

  const parsedPreview = React.useMemo(() => parseNaturalMonthYear(naturalText), [naturalText]);

  const selectMonth = (monthIndex: number) => {
    onChange(`${MONTHS_FR[monthIndex]} ${viewYear}`);
    setNaturalText("");
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            className={cn(
              "w-full justify-start font-normal",
              !value && "text-muted-foreground",
              className,
            )}
          />
        }
      >
        <Calendar className="size-3.5 text-muted-foreground" />
        <span className="truncate">{value || placeholder}</span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-3">
        {/* Natural language input powered by wanasit/chrono */}
        <div className="space-y-1.5">
          <div className="relative">
            <Input
              value={naturalText}
              onChange={(e) => setNaturalText(e.target.value)}
              placeholder='Ex. "mars 2022", "il y a 2 ans"...'
              className="h-8 pr-7 text-xs"
              onKeyDown={(e) => {
                if (e.key === "Enter" && parsedPreview) {
                  e.preventDefault();
                  onChange(parsedPreview);
                  setNaturalText("");
                  setOpen(false);
                }
              }}
            />
            <Sparkles className="pointer-events-none absolute top-2 right-2 size-3.5 text-muted-foreground" />
          </div>
          {parsedPreview && (
            <button
              type="button"
              onClick={() => {
                onChange(parsedPreview);
                setNaturalText("");
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-md bg-muted px-2.5 py-1.5 text-left text-xs font-medium text-foreground hover:bg-accent"
            >
              <span>Utiliser « {parsedPreview} »</span>
              <Check className="size-3.5" />
            </button>
          )}
        </div>

        {/* Year switcher */}
        <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Année précédente"
            onClick={() => setViewYear((y) => y - 1)}
          >
            <ChevronLeft className="size-3.5" />
          </Button>
          <span className="text-xs font-semibold tabular-nums">{viewYear}</span>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Année suivante"
            onClick={() => setViewYear((y) => y + 1)}
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>

        {/* Month grid */}
        <div className="grid grid-cols-4 gap-1">
          {MONTHS_SHORT_FR.map((label, idx) => {
            const full = `${MONTHS_FR[idx]} ${viewYear}`;
            const selected = value === full;
            return (
              <button
                key={label}
                type="button"
                onClick={() => selectMonth(idx)}
                className={cn(
                  "rounded-md py-1.5 text-xs font-medium transition-colors",
                  selected ? "bg-foreground text-background" : "text-foreground hover:bg-muted",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {allowCurrent && (
          <div className="border-t border-border pt-2">
            <Button
              type="button"
              variant={value === "Aujourd'hui" ? "default" : "ghost"}
              size="sm"
              className="w-full text-xs"
              onClick={() => {
                onChange("Aujourd'hui");
                setNaturalText("");
                setOpen(false);
              }}
            >
              En cours (Aujourd'hui)
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

const EMAIL_DOMAINS = [
  "gmail.com",
  "outlook.com",
  "hotmail.com",
  "orange.fr",
  "yahoo.fr",
  "proton.me",
  "icloud.com",
  "free.fr",
] as const;

interface EmailSuggestInputProps {
  value: string;
  onChange: (value: string) => void;
  id?: string;
  placeholder?: string;
  className?: string;
}

export function EmailSuggestInput({
  value,
  onChange,
  id,
  placeholder = "prenom.nom@gmail.com",
  className,
}: EmailSuggestInputProps) {
  const [focused, setFocused] = React.useState(false);

  const suggestions = React.useMemo(() => {
    const trimmed = value.trim();
    if (!trimmed) return [];
    const atIndex = trimmed.indexOf("@");
    const local = atIndex === -1 ? trimmed : trimmed.slice(0, atIndex);
    const domainPart = atIndex === -1 ? "" : trimmed.slice(atIndex + 1).toLowerCase();
    if (!local) return [];

    return EMAIL_DOMAINS.filter(
      (domain) => domain.startsWith(domainPart) && `${local}@${domain}` !== trimmed.toLowerCase(),
    )
      .slice(0, 6)
      .map((domain) => `${local}@${domain}`);
  }, [value]);

  return (
    <div className={cn("space-y-2", className)}>
      <Input
        id={id}
        type="email"
        value={value}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => window.setTimeout(() => setFocused(false), 120)}
        onChange={(e) => onChange(e.target.value)}
      />
      {(focused || value.includes("@")) && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((email) => (
            <button
              key={email}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(email);
              }}
              className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted hover:text-foreground"
            >
              {email}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface SearchableSuggestInputProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  id?: string;
  className?: string;
}

export function SearchableSuggestInput({
  value,
  onChange,
  options,
  placeholder = "Rechercher ou saisir...",
  id,
  className,
}: SearchableSuggestInputProps) {
  const query = value.trim().toLowerCase();

  const filtered = React.useMemo(() => {
    if (!query) return options.slice(0, 8);
    return options.filter((opt) => opt.toLowerCase().includes(query)).slice(0, 8);
  }, [options, query]);

  const exactMatch = options.some((opt) => opt.toLowerCase() === query);

  return (
    <div className={cn("space-y-2.5", className)}>
      <div className="relative">
        <Search className="pointer-events-none absolute top-2.5 left-2.5 size-3.5 text-muted-foreground" />
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="pl-8"
        />
      </div>

      <div className="divide-y divide-border/60 overflow-hidden rounded-lg border border-border">
        {filtered.map((option) => {
          const selected = option.toLowerCase() === query;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors hover:bg-muted/60",
                selected && "bg-muted font-medium",
              )}
            >
              <span>{option}</span>
              {selected && <Check className="size-3.5 text-foreground" />}
            </button>
          );
        })}
        {query && !exactMatch && (
          <button
            type="button"
            onClick={() => onChange(value.trim())}
            className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted/60 hover:text-foreground"
          >
            <span>
              Utiliser « <strong className="text-foreground">{value.trim()}</strong> »
            </span>
            <Check className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
