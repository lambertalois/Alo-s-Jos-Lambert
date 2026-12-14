import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, Mic, Square, Volume2, VolumeX } from "lucide-react";
import { LANGUAGE_OPTIONS, LocaleContent } from "../data/content";
import { MessageItem, SupportedLanguage } from "../types/assistant";
import { VoiceOrb } from "./VoiceOrb";

interface AssistantStageProps {
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  copy: LocaleContent;
  messages: MessageItem[];
  voiceState: "idle" | "listening" | "transcribing" | "thinking" | "speaking";
  audioLevel: number;
  autoVoice: boolean;
  onToggleAutoVoice: () => void;
  onSendMessage: (text: string) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onReplayAudio: (message: MessageItem) => void;
  onStopAudio: () => void;
  errorMessage: string | null;
}

export function AssistantStage({
  language,
  onLanguageChange,
  copy,
  messages,
  voiceState,
  audioLevel,
  autoVoice,
  onToggleAutoVoice,
  onSendMessage,
  onStartRecording,
  onStopRecording,
  onReplayAudio,
  onStopAudio,
  errorMessage,
}: AssistantStageProps) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, voiceState]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean || voiceState === "thinking" || voiceState === "transcribing") {
      return;
    }
    setDraft("");
    onSendMessage(clean);
  };

  const statusText = {
    idle: copy.console.statusIdle,
    listening: copy.console.statusListening,
    transcribing: copy.console.statusTranscribing,
    thinking: copy.console.statusThinking,
    speaking: copy.console.statusSpeaking,
  }[voiceState];

  const isBusy = voiceState === "thinking" || voiceState === "transcribing";

  return (
    <section
      id="assistant"
      className="max-w-6xl mx-auto px-6 pt-10 pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left column: Minimalist Editorial Framing + Language Switcher + Suggested Prompts */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <p className="text-xs tracking-wide text-[#E5DEC9]/80">
              {copy.hero.kicker}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#F4F1EA] [text-wrap:balance]">
              {copy.hero.title}
            </h1>

            <p className="text-[15px] leading-relaxed text-[#F4F1EA]/80 max-w-xl">
              {copy.hero.subtitle}
            </p>

            {/* Segmented Language Control */}
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#343D28] border border-[#F4F1EA]/12"
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onLanguageChange(opt.code)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DEC9] ${
                      active
                        ? "bg-[#E5DEC9] text-[#2B3320]"
                        : "text-[#F4F1EA]/75 hover:text-[#F4F1EA]"
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unboxed Editorial Suggested Prompts */}
          <div className="pt-4 border-t border-[#F4F1EA]/14">
            <p className="text-xs text-[#E5DEC9]/75 mb-3">
              {copy.hero.promptsHeading}
            </p>
            <div className="divide-y divide-[#F4F1EA]/10">
              {copy.hero.prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isBusy}
                  onClick={() => onSendMessage(prompt)}
                  className="w-full py-2.5 text-left text-sm text-[#F4F1EA]/85 hover:text-[#E5DEC9] transition-colors flex items-center justify-between gap-4 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5DEC9]"
                >
                  <span>{prompt}</span>
                  <span
                    aria-hidden="true"
                    className="text-xs text-[#E5DEC9]/60 shrink-0"
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Elevated Voice Assistant Console */}
        <div className="lg:col-span-6 flex">
          <div className="w-full bg-[#343D28] border border-[#F4F1EA]/14 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[540px]">
            {/* Console Header */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F4F1EA]/12">
              <div className="flex items-center gap-4 min-w-0">
                <VoiceOrb mode={voiceState} level={audioLevel} />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-medium text-[#F4F1EA] leading-tight">
                    {copy.console.assistantName}
                  </h2>
                  <p className="text-xs text-[#F4F1EA]/65 mt-0.5 truncate">
                    {copy.console.voiceLabel}
                  </p>
                  <p className="text-xs text-[#E5DEC9] mt-1 font-medium">
                    {statusText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {voiceState === "speaking" && (
                  <button
                    type="button"
                    onClick={onStopAudio}
                    className="px-3 py-2 rounded-lg text-xs font-medium border border-[#E5DEC9]/35 text-[#E5DEC9] hover:bg-[#E5DEC9]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.nav.stopAudio}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggleAutoVoice}
                  aria-pressed={autoVoice}
                  title={
                    autoVoice ? copy.console.autoVoiceOn : copy.console.autoVoiceOff
                  }
                  className="p-2.5 rounded-lg border border-[#F4F1EA]/15 text-[#F4F1EA]/80 hover:text-[#F4F1EA] hover:border-[#F4F1EA]/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DEC9]"
                >
                  {autoVoice ? (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Dialogue Transcript */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto py-5 space-y-5 max-h-[340px] pr-1"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  {msg.role === "user" ? (
                    <div className="max-w-[85%] bg-[#3E4830] border border-[#F4F1EA]/12 rounded-xl px-4 py-2.5 text-sm text-[#F4F1EA]">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="w-full space-y-2 pb-4 border-b border-[#F4F1EA]/8 last:border-b-0">
                      {msg.funFactDomain && msg.funFactDomain !== "none" && (
                        <div className="text-xs text-[#E5DEC9]/75 flex items-center gap-2">
                          <span>{copy.console.funFactTagPrefix}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {copy.curiosities.domainNames[msg.funFactDomain]}
                          </span>
                        </div>
                      )}
                      <p className="text-[15px] leading-relaxed text-[#F4F1EA]/95">
                        {msg.text}
                      </p>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => onReplayAudio(msg)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#E5DEC9]/80 hover:text-[#E5DEC9] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5DEC9]"
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{copy.console.replayLabel}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isBusy && (
                <div className="text-sm text-[#E5DEC9]/75 italic">
                  {statusText}
                </div>
              )}
            </div>

            {/* Error Alert (Accessible, never hue-only) */}
            {errorMessage && (
              <div
                role="alert"
                className="mb-3 px-3.5 py-2.5 rounded-lg bg-[#2B3320] border border-[#E5DEC9]/30 text-xs text-[#F4F1EA]"
              >
                {errorMessage}
              </div>
            )}

            {/* Voice + Text Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="pt-4 border-t border-[#F4F1EA]/12 flex items-center gap-2.5"
            >
              <button
                type="button"
                disabled={isBusy}
                onClick={
                  voiceState === "listening" ? onStopRecording : onStartRecording
                }
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DEC9] ${
                  voiceState === "listening"
                    ? "bg-[#E5DEC9] text-[#2B3320]"
                    : "bg-[#3E4830] border border-[#F4F1EA]/20 text-[#F4F1EA] hover:border-[#E5DEC9]/60"
                }`}
              >
                {voiceState === "listening" ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{copy.console.micStop}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.console.micStart}</span>
                  </>
                )}
              </button>

              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={copy.console.inputPlaceholder}
                disabled={isBusy || voiceState === "listening"}
                className="flex-1 min-w-0 bg-[#3E4830]/70 border border-[#F4F1EA]/15 rounded-xl px-4 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/45 focus:outline-none focus:border-[#E5DEC9]/60 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!draft.trim() || isBusy || voiceState === "listening"}
                aria-label={copy.console.sendLabel}
                className="p-2.5 rounded-xl bg-[#E5DEC9] text-[#2B3320] hover:bg-[#F4F1EA] transition-colors shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
