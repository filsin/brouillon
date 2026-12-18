import { cn } from "cn";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { SKILL_LEVEL_LABELS, type CvTemplate, type MasterProfile } from "#/lib/cv-store";

interface CvPreviewProps {
  profile: MasterProfile;
  template: CvTemplate;
  headline?: string;
  includedExperienceIds?: string[];
  includedSkillIds?: string[];
  includeExtras?: boolean;
  className?: string;
}

export function CvPreview({
  profile,
  template,
  headline,
  includedExperienceIds,
  includedSkillIds,
  includeExtras = true,
  className,
}: CvPreviewProps) {
  const experiences = includedExperienceIds
    ? profile.experiences.filter((e) => includedExperienceIds.includes(e.id))
    : profile.experiences;

  const skills = includedSkillIds
    ? profile.skills.filter((s) => includedSkillIds.includes(s.id))
    : profile.skills;

  const activeHeadline = headline || profile.identity.headline;

  if (template === "modern") {
    return (
      <article
        aria-label="Aperçu du CV"
        className={cn(
          "mx-auto w-full max-w-[720px] overflow-hidden rounded-xl border border-border bg-white text-neutral-900 shadow-sm",
          className,
        )}
      >
        <div className="bg-neutral-900 px-6 py-6 text-white sm:px-8">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {profile.identity.fullName}
          </h2>
          <p className="mt-1 text-sm text-neutral-300">{activeHeadline}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {profile.identity.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="size-3" />
              {profile.identity.email}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="size-3" />
              {profile.identity.phone}
            </span>
            {profile.identity.website && (
              <span className="inline-flex items-center gap-1">
                <Globe className="size-3" />
                {profile.identity.website}
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-[1fr_210px] sm:p-8">
          <div className="space-y-6">
            <section>
              <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Profil
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                {profile.identity.summary}
              </p>
            </section>

            <section>
              <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Expériences
              </h3>
              <div className="mt-3 space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-neutral-900">{exp.role}</p>
                      <span className="text-[11px] text-neutral-500">
                        {exp.startDate} — {exp.endDate}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-neutral-600">
                      {exp.company} · {exp.location}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-neutral-700">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-neutral-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Formations
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {profile.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-semibold text-neutral-900">{edu.degree}</p>
                      <span className="text-[11px] text-neutral-500">
                        {edu.startDate} — {edu.endDate}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600">
                      {edu.school} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-5 border-t border-neutral-200 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
            <section>
              <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Compétences
              </h3>
              <div className="mt-2.5 space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-neutral-800">{skill.name}</span>
                    {skill.level && (
                      <span className="text-[11px] text-neutral-500">
                        {SKILL_LEVEL_LABELS[skill.level]}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Langues
              </h3>
              <div className="mt-2 space-y-1">
                {profile.languages.map((lang) => (
                  <div key={lang.id} className="flex items-center justify-between text-xs">
                    <span className="text-neutral-800">{lang.name}</span>
                    <span className="text-neutral-500">
                      {lang.level}
                      {lang.certification ? ` · ${lang.certification}` : ""}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {profile.certifications.length > 0 && (
              <section>
                <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Certifications
                </h3>
                <div className="mt-2 space-y-1.5">
                  {profile.certifications.map((cert) => (
                    <div key={cert.id} className="text-xs">
                      <p className="font-medium text-neutral-800">{cert.name}</p>
                      <p className="text-[11px] text-neutral-500">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {includeExtras && profile.extras.length > 0 && (
              <section>
                <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Engagements & intérêts
                </h3>
                <div className="mt-2 space-y-1.5">
                  {profile.extras.map((extra) => (
                    <div key={extra.id} className="text-xs">
                      <p className="font-medium text-neutral-800">{extra.title}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </article>
    );
  }

  const isCompact = template === "compact";

  return (
    <article
      aria-label="Aperçu du CV"
      className={cn(
        "mx-auto w-full max-w-[720px] rounded-xl border border-border bg-white text-neutral-900 shadow-sm",
        isCompact ? "p-5 sm:p-6" : "p-6 sm:p-9",
        className,
      )}
    >
      <header className={cn("border-b border-neutral-200", isCompact ? "pb-3" : "pb-5")}>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              className={cn(
                "font-semibold tracking-tight text-neutral-950",
                isCompact ? "text-lg" : "text-2xl",
              )}
            >
              {profile.identity.fullName}
            </h2>
            <p className="mt-0.5 text-sm text-neutral-600">{activeHeadline}</p>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-neutral-500 sm:justify-end">
            <span>{profile.identity.location}</span>
            <span>{profile.identity.email}</span>
            <span>{profile.identity.phone}</span>
          </div>
        </div>
      </header>

      <div className={cn(isCompact ? "mt-3.5 space-y-4" : "mt-5 space-y-6")}>
        <section>
          <p className="text-xs leading-relaxed text-neutral-700">{profile.identity.summary}</p>
        </section>

        <section>
          <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
            Expériences professionnelles
          </h3>
          <div className={cn(isCompact ? "mt-2 space-y-3" : "mt-3 space-y-4")}>
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-neutral-900">
                    {exp.role} <span className="font-normal text-neutral-500">— {exp.company}</span>
                  </p>
                  <span className="text-[11px] text-neutral-500">
                    {exp.startDate} — {exp.endDate} · {exp.location}
                  </span>
                </div>
                <ul className="mt-1 space-y-1 text-xs leading-relaxed text-neutral-700">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-neutral-400">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-5 sm:grid-cols-2">
          <section>
            <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
              Formations
            </h3>
            <div className="mt-2 space-y-2">
              {profile.education.map((edu) => (
                <div key={edu.id}>
                  <p className="text-xs font-semibold text-neutral-900">{edu.degree}</p>
                  <p className="text-[11px] text-neutral-500">
                    {edu.school} · {edu.startDate} — {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
              Compétences & outils
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3 text-[11px] text-neutral-600">
          <div>
            <span className="font-semibold text-neutral-800">Langues : </span>
            {profile.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
          </div>
          {includeExtras && profile.extras.length > 0 && (
            <div>
              <span className="font-semibold text-neutral-800">Engagements : </span>
              {profile.extras.map((e) => e.title).join(" · ")}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
