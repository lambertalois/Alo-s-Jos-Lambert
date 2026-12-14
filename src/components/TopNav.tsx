import { Volume2, Square } from "lucide-react";
import { LocaleContent } from "../data/content";

interface TopNavProps {
  copy: LocaleContent["nav"];
  isSpeakingIntro: boolean;
  onToggleIntro: () => void;
}

export function TopNav({ copy, isSpeakingIntro, onToggleIntro }: TopNavProps) {
  return (
    <header className="w-full border-b border-[#F4F1EA]/12 bg-[#3E4830]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#assistant"
          className="font-display text-2xl font-medium tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DEC9] rounded-sm"
        >
          Aloïs Lambert
        </a>

        <nav
          aria-label="Navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#F4F1EA]/75"
        >
          <a
            href="#assistant"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.assistant}
          </a>
          <a
            href="#parcours"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.career}
          </a>
          <a
            href="#curiosites"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.curiosities}
          </a>
          <a
            href="#contact"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.contact}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleIntro}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#E5DEC9] text-[#2B3320] hover:bg-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
          >
            {isSpeakingIntro ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{copy.stopAudio}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.playIntro}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
