import { FileText, Volume2 } from "lucide-react";
import { LocaleContent } from "../data/content";

interface ExperienceSectionProps {
  copy: LocaleContent["career"];
  onAskAboutRole: (question: string) => void;
}

export function ExperienceSection({
  copy,
  onAskAboutRole,
}: ExperienceSectionProps) {
  return (
    <section
      id="parcours"
      className="border-t border-[#F4F1EA]/12 bg-[#38412B]/60"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F4F1EA] [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#F4F1EA]/78">
              {copy.subheading}
            </p>
          </div>

          <a
            href="/assets/aistudio/Profile_8cc451ef.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5DEC9]/35 text-xs font-medium text-[#E5DEC9] hover:bg-[#E5DEC9]/10 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.downloadCv}</span>
          </a>
        </div>

        {/* Hairline Editorial Experience List */}
        <div className="divide-y divide-[#F4F1EA]/12 border-t border-b border-[#F4F1EA]/12">
          {copy.experiences.map((item) => (
            <article
              key={item.id}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <h3 className="font-display text-2xl font-medium text-[#F4F1EA]">
                  {item.organization}
                </h3>
                <p className="text-sm text-[#E5DEC9]">{item.role}</p>
                <p className="text-xs text-[#F4F1EA]/60 tabular-nums pt-0.5">
                  {item.period} · {item.location}
                </p>
              </div>

              <div className="md:col-span-6 space-y-2.5">
                <p className="text-[15px] leading-relaxed text-[#F4F1EA]/85">
                  {item.summary}
                </p>
                <ul className="space-y-1 text-sm text-[#F4F1EA]/70">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#E5DEC9]/60">
                        ·
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => onAskAboutRole(item.promptQuestion)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5DEC9] hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5DEC9]"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.askAboutRole}</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Education Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pt-2">
          <div className="md:col-span-4">
            <h3 className="font-display text-2xl font-normal text-[#F4F1EA]">
              {copy.educationHeading}
            </h3>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {copy.educationItems.map((edu) => (
              <div
                key={edu.school}
                className="p-5 rounded-xl bg-[#343D28]/70 border border-[#F4F1EA]/12 space-y-1"
              >
                <p className="text-sm font-medium text-[#F4F1EA]">{edu.school}</p>
                <p className="text-sm text-[#E5DEC9]/85">{edu.program}</p>
                <p className="text-xs text-[#F4F1EA]/60 tabular-nums pt-1">
                  {edu.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
