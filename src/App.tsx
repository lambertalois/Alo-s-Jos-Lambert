import { useCallback, useEffect, useRef, useState } from "react";
import { AssistantStage } from "./components/AssistantStage";
import { ExperienceSection } from "./components/ExperienceSection";
import { FooterContact } from "./components/FooterContact";
import { FunFactsSection } from "./components/FunFactsSection";
import { TopNav } from "./components/TopNav";
import { LOCALE_CONTENT } from "./data/content";
import { FunFactDomain, MessageItem, SupportedLanguage } from "./types/assistant";

function base64ToWavBlobUrl(base64: string): string {
  const clean = base64.includes(",") ? base64.split(",")[1] : base64;
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: "audio/wav" });
  return URL.createObjectURL(blob);
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read audio blob."));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error("FileReader error"));
    reader.readAsDataURL(blob);
  });
}

export default function App() {
  const [language, setLanguage] = useState<SupportedLanguage>("fr");
  const copy = LOCALE_CONTENT[language];

  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: "greeting",
      role: "assistant",
      text: LOCALE_CONTENT.fr.console.initialGreeting,
      language: "fr",
      funFactDomain: "none",
    },
  ]);

  const [voiceState, setVoiceState] = useState<
    "idle" | "listening" | "transcribing" | "thinking" | "speaking"
  >("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const [autoVoice, setAutoVoice] = useState(true);
  const [isSpeakingIntro, setIsSpeakingIntro] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activeFunFactDomain, setActiveFunFactDomain] =
    useState<FunFactDomain | null>(null);
  const [isGeneratingFunFact, setIsGeneratingFunFact] = useState(false);
  const [latestFunFact, setLatestFunFact] = useState<{
    domain: FunFactDomain;
    text: string;
  } | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<BlobPart[]>([]);
  const micRafRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const stopAudio = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setAudioLevel(0);
    setIsSpeakingIntro(false);
    setVoiceState((prev) => (prev === "speaking" ? "idle" : prev));
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
      if (micRafRef.current !== null) {
        cancelAnimationFrame(micRafRef.current);
      }
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [stopAudio]);

  const playWavBase64 = useCallback(
    async (audioBase64: string, isIntro = false) => {
      stopAudio();
      const url = base64ToWavBlobUrl(audioBase64);
      audioUrlRef.current = url;

      const audio = new Audio(url);
      audioRef.current = audio;
      setVoiceState("speaking");
      if (isIntro) {
        setIsSpeakingIntro(true);
      }

      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;

        if (AudioContextClass) {
          if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContextClass();
          }
          if (audioCtxRef.current.state === "suspended") {
            await audioCtxRef.current.resume();
          }
          const source = audioCtxRef.current.createMediaElementSource(audio);
          const analyser = audioCtxRef.current.createAnalyser();
          analyser.fftSize = 128;
          source.connect(analyser);
          analyser.connect(audioCtxRef.current.destination);

          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            if (!audioRef.current || audioRef.current.paused) return;
            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
              sum += dataArray[i];
            }
            const avg = sum / dataArray.length / 180;
            setAudioLevel(Math.min(1, avg));
            rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
        }
      } catch {
        // Fallback: audio still plays cleanly even if Web Audio analyser isn't attached
      }

      audio.onended = () => {
        stopAudio();
      };
      audio.onerror = () => {
        stopAudio();
      };

      await audio.play();
    },
    [stopAudio]
  );

  const synthesizeAndPlay = useCallback(
    async (
      text: string,
      lang: SupportedLanguage,
      messageId?: string,
      isIntro = false
    ) => {
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, language: lang }),
        });
        const data = (await res.json()) as {
          audioBase64?: string;
          error?: string;
        };
        if (!res.ok || !data.audioBase64) {
          throw new Error(data.error || LOCALE_CONTENT[lang].errors.generic);
        }

        if (messageId) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === messageId ? { ...m, audioBase64: data.audioBase64 } : m
            )
          );
        }
        await playWavBase64(data.audioBase64, isIntro);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : LOCALE_CONTENT[lang].errors.generic
        );
        setVoiceState("idle");
        setIsSpeakingIntro(false);
      }
    },
    [playWavBase64]
  );

  const handleLanguageChange = (nextLang: SupportedLanguage) => {
    setLanguage(nextLang);
    setErrorMessage(null);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "greeting") {
        return [
          {
            id: "greeting",
            role: "assistant",
            text: LOCALE_CONTENT[nextLang].console.initialGreeting,
            language: nextLang,
            funFactDomain: "none",
          },
        ];
      }
      return prev;
    });
  };

  const handleToggleIntro = async () => {
    if (isSpeakingIntro) {
      stopAudio();
      return;
    }
    setErrorMessage(null);
    setVoiceState("thinking");
    await synthesizeAndPlay(
      copy.hero.introSpokenText,
      language,
      undefined,
      true
    );
  };

  const handleSendMessage = useCallback(
    async (text: string, forceVoice = false) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      stopAudio();
      setErrorMessage(null);

      const userMsg: MessageItem = {
        id: `u-${Date.now()}`,
        role: "user",
        text: trimmed,
        language,
      };

      const historySnapshot = [...messages, userMsg].map((m) => ({
        role: m.role,
        text: m.text,
      }));

      setMessages((prev) => [...prev, userMsg]);
      setVoiceState("thinking");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            language,
            history: historySnapshot.slice(-8),
          }),
        });
        const data = (await res.json()) as {
          reply?: string;
          detectedLanguage?: SupportedLanguage;
          funFactDomain?: FunFactDomain | "none";
          funFactHighlight?: string;
          error?: string;
        };

        if (!res.ok || !data.reply) {
          throw new Error(data.error || copy.errors.generic);
        }

        const replyLang = data.detectedLanguage ?? language;
        const assistantId = `a-${Date.now()}`;
        const assistantMsg: MessageItem = {
          id: assistantId,
          role: "assistant",
          text: data.reply,
          language: replyLang,
          funFactDomain: data.funFactDomain ?? "none",
          funFactHighlight: data.funFactHighlight,
        };

        setMessages((prev) => [...prev, assistantMsg]);

        if (data.funFactDomain && data.funFactDomain !== "none") {
          setLatestFunFact({
            domain: data.funFactDomain,
            text: data.funFactHighlight || data.reply,
          });
        }

        if (autoVoice || forceVoice) {
          await synthesizeAndPlay(data.reply, replyLang, assistantId);
        } else {
          setVoiceState("idle");
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : copy.errors.generic
        );
        setVoiceState("idle");
      }
    },
    [autoVoice, copy.errors.generic, language, messages, stopAudio, synthesizeAndPlay]
  );

  const handleStartRecording = async () => {
    stopAudio();
    setErrorMessage(null);

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setErrorMessage(copy.errors.micUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const preferredTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ];
      const mimeType =
        preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      recordedChunksRef.current = [];

      // Real-time mic amplitude monitoring
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioContextClass) {
          if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContextClass();
          }
          if (audioCtxRef.current.state === "suspended") {
            await audioCtxRef.current.resume();
          }
          const micSource = audioCtxRef.current.createMediaStreamSource(stream);
          const analyser = audioCtxRef.current.createAnalyser();
          analyser.fftSize = 128;
          micSource.connect(analyser);
          const buf = new Uint8Array(analyser.frequencyBinCount);
          const tickMic = () => {
            if (mediaRecorderRef.current?.state !== "recording") return;
            analyser.getByteFrequencyData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) sum += buf[i];
            setAudioLevel(Math.min(1, sum / buf.length / 150));
            micRafRef.current = requestAnimationFrame(tickMic);
          };
          micRafRef.current = requestAnimationFrame(tickMic);
        }
      } catch {
        // Proceed cleanly without mic level visualization if blocked
      }

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        if (micRafRef.current !== null) {
          cancelAnimationFrame(micRafRef.current);
          micRafRef.current = null;
        }
        setAudioLevel(0);
        stream.getTracks().forEach((t) => t.stop());

        const actualMime = recorder.mimeType || "audio/webm";
        const blob = new Blob(recordedChunksRef.current, { type: actualMime });
        if (blob.size < 400) {
          setVoiceState("idle");
          return;
        }

        setVoiceState("transcribing");
        try {
          const base64 = await blobToBase64(blob);
          const res = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: actualMime.split(";")[0],
              preferredLanguage: language,
            }),
          });
          const data = (await res.json()) as {
            transcript?: string;
            error?: string;
          };
          if (!res.ok) {
            throw new Error(data.error || copy.errors.generic);
          }
          const transcript = data.transcript?.trim() || "";
          if (!transcript) {
            setVoiceState("idle");
            return;
          }
          await handleSendMessage(transcript, true);
        } catch (err) {
          setErrorMessage(
            err instanceof Error ? err.message : copy.errors.generic
          );
          setVoiceState("idle");
        }
      };

      recorder.start();
      setVoiceState("listening");
    } catch {
      setErrorMessage(copy.errors.micDenied);
      setVoiceState("idle");
    }
  };

  const handleStopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleReplayAudio = async (message: MessageItem) => {
    setErrorMessage(null);
    if (message.audioBase64) {
      await playWavBase64(message.audioBase64);
      return;
    }
    setVoiceState("thinking");
    await synthesizeAndPlay(message.text, message.language, message.id);
  };

  const handleTriggerFunFact = async (domain: FunFactDomain) => {
    stopAudio();
    setErrorMessage(null);
    setActiveFunFactDomain(domain);
    setIsGeneratingFunFact(true);
    setVoiceState("thinking");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          funFactDomain: domain,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        detectedLanguage?: SupportedLanguage;
        error?: string;
      };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || copy.errors.generic);
      }

      const replyLang = data.detectedLanguage ?? language;
      setLatestFunFact({
        domain,
        text: data.reply,
      });

      const assistantId = `ff-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          text: data.reply!,
          language: replyLang,
          funFactDomain: domain,
        },
      ]);

      await synthesizeAndPlay(data.reply, replyLang, assistantId);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : copy.errors.generic
      );
      setVoiceState("idle");
    } finally {
      setIsGeneratingFunFact(false);
    }
  };

  const handleAskAboutRole = (question: string) => {
    document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth" });
    void handleSendMessage(question, true);
  };

  return (
    <div className="min-h-screen bg-[#3E4830] text-[#F4F1EA] flex flex-col">
      <TopNav
        copy={copy.nav}
        isSpeakingIntro={isSpeakingIntro}
        onToggleIntro={handleToggleIntro}
      />

      <main className="flex-1">
        <AssistantStage
          language={language}
          onLanguageChange={handleLanguageChange}
          copy={copy}
          messages={messages}
          voiceState={voiceState}
          audioLevel={audioLevel}
          autoVoice={autoVoice}
          onToggleAutoVoice={() => setAutoVoice((v) => !v)}
          onSendMessage={(text) => void handleSendMessage(text)}
          onStartRecording={() => void handleStartRecording()}
          onStopRecording={handleStopRecording}
          onReplayAudio={(msg) => void handleReplayAudio(msg)}
          onStopAudio={stopAudio}
          errorMessage={errorMessage}
        />

        <ExperienceSection
          copy={copy.career}
          onAskAboutRole={handleAskAboutRole}
        />

        <FunFactsSection
          copy={copy.curiosities}
          activeDomain={activeFunFactDomain}
          latestFunFact={latestFunFact}
          isLoading={isGeneratingFunFact}
          onTriggerFunFact={(domain) => void handleTriggerFunFact(domain)}
        />
      </main>

      <FooterContact copy={copy.footer} />
    </div>
  );
}
