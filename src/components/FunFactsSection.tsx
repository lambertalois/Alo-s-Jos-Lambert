import { Volume2 } from "lucide-react";
import { LocaleContent } from "../data/content";
import { FunFactDomain } from "../types/assistant";

interface FunFactsSectionProps {
  copy: LocaleContent["curiosities"];
  activeDomain: FunFactDomain | null;
  latestFunFact: {
    domain: FunFactDomain;
    text: string;
  } | null;
  isLoading: boolean;
  onTriggerFunFact: (domain: FunFactDomain) => void;
}

export function FunFactsSection({
  copy,
  activeDomain,
  latestFunFact,
  isLoading,
  onTriggerFunFact,
}: FunFactsSectionProps) {
  return (
    <section id="curiosites" className="border-t border-[#F4F1EA]/12">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20 space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F4F1EA] [text-wrap:balance]">
            {copy.heading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#F4F1EA]/78">
            {copy.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {copy.disciplines.map((disc) => {
            const isSelected = activeDomain === disc.id;
            return (
              <button
                key={disc.id}
                type="button"
                disabled={isLoading}
                onClick={() => onTriggerFunFact(disc.id)}
                className={`text-left p-6 rounded-xl border transition-colors flex flex-col justify-between gap-6 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DEC9] ${
                  isSelected
                    ? "bg-[#343D28] border-[#E5DEC9]/55"
                    : "bg-[#343D28]/55 border-[#F4F1EA]/12 hover:border-[#E5DEC9]/40"
                }`}
              >
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-medium text-[#F4F1EA]">
                    {disc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F4F1EA]/72">
                    {disc.subtitle}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E5DEC9]">
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isLoading && isSelected
                      ? copy.generatingLabel
                      : copy.promptHint}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {latestFunFact && (
          <div className="p-7 rounded-2xl bg-[#343D28] border border-[#F4F1EA]/14 space-y-2">
            <p className="text-xs text-[#E5DEC9]/80">
              {copy.domainNames[latestFunFact.domain]}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-normal leading-snug text-[#F4F1EA]">
              {latestFunFact.text}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
