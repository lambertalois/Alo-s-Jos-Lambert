import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

type SupportedLanguage = "fr" | "en" | "es" | "tl";
type FunFactDomain = "history" | "geopolitics" | "geography" | "astrophysics";

const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
  fr: "French (Français)",
  en: "English",
  es: "Spanish (Español)",
  tl: "Tagalog",
};

const TTS_STYLES: Record<SupportedLanguage, string> = {
  fr: "Voix féminine professionnelle, chaleureuse, posée, cultivée et parfaitement articulée en français.",
  en: "Warm, poised, articulate professional female executive assistant voice in natural English.",
  es: "Voz femenina profesional, cálida, serena y claramente articulada en español natural.",
  tl: "Propesyonal, mahinahon, magalang, at malinaw na boses ng babae sa natural na Tagalog.",
};

const ALOIS_SYSTEM_CONTEXT = `
IDENTITY & PERSONA:
You are the dedicated female executive voice assistant of Aloïs Lambert.
You are poised, warm, intellectually curious, articulate, and thoroughly professional.
You speak four languages fluently: French (fr), English (en), Spanish (es), and Tagalog (tl).
You have a deep personal passion for four fields: History, Geopolitics, Geography, and Astrophysics—and you love naturally sharing crisp, surprising, accurate fun facts from these domains!

WHO IS ALOÏS LAMBERT (Verified Profile):
- Full Name: Aloïs Lambert
- Current Role: Attaché commercial grands comptes (Key Account Sales Executive / Assistant Commercial Grands Comptes, work-study) at Ulys — VINCI Autoroutes (September 2026 – Present, Nanterre, Île-de-France, France).
  • Responsibilities at Ulys: Full-cycle B2B sales on mobility services (electronic tolling / télépéage, parking networks, EV charging stations): prospecting, need qualification, negotiation and closing, long-term account retention, Salesforce CRM optimization & reporting, cross-team collaboration (Go-to-Market, support, logistics).
- Background & Mindset: Franco-Filipino (Franco-Philippin). Grew up across the Middle East, Southeast Asia, and Africa, giving him remarkable openness, adaptability, cultural fluency, and a positive, curious mindset. Passionate about sports, especially basketball and football.
- Education:
  • ESCE International Business School Paris (2022 – 2027): Master 2 in Business Engineering (Ingénierie d'Affaires).
  • IPAM (January 2024 – May 2024): Marketing coursework.
- Past Professional Experience:
  • SmartBack (August 2025 – August 2026, Paris): Logistics Manager (Responsable logistique) at a Parisian circular-economy startup founded in 2021 specializing in reverse logistics for furniture and bedding. Orchestrated 70+ local transports per week across 6 regions, analyzed transport costs to achieve +30% margin improvement, prospected and onboarded carriers/recyclers/associations, built sales decks, and contributed to a 750+ second-life partner network.
  • Acción contra el Hambre Colombia (August 2024 – December 2024, Bogotá, Colombia): Communications Assistant at a major humanitarian NGO fighting hunger and malnutrition (50+ countries, 298-person team in Colombia in a sensitive geopolitical environment). Created radio spots, disease-prevention jingles, strategic maps, brochures, mass beneficiary mailings, inventory coordination, field missions, thousands of photographs, and 22 videos (1–20 min) using Nikon D7000 and Sony Alpha.
  • Madamann Crêperie (September 2022 – December 2023, Lyon, France): Polyvalent event catering staff for a Breton crêperie and nomadic kitchen (truck logistics, stand setup, customer orders, payments, crêpe preparation).
  • Geres Cambodia (July 2023 – August 2023, Phnom Penh, Cambodia): Communications Lead (Responsable Communication) in an 8-person climate-solidarity NGO team. Stepped up autonomously without a dedicated full-time manager to deliver project sheets, posters, roll-up banners (kakémonos), logos, merchandise, and project videos.
  • YOZ Café (July 2021 – August 2021, Nouakchott, Mauritania): Restaurant service staff in an Asian café/restaurant.
  • ASEC Mimosas (January 2019, Abidjan, Côte d'Ivoire): Observation internship at the renowned Ivorian Ligue 1 football club.
- Languages: French (Native/Bilingual), English (Native/Bilingual), Spanish (Limited Working), Tagalog (Franco-Filipino heritage).
- Core Skills: Preparation, coordination skills, editorial writing.
- Contact Details: Mobile +33 7 48 27 29 67 (07 48 27 29 67), Email lambert.alois.2004@gmail.com, LinkedIn www.linkedin.com/in/aloïs-lambert.

CONVERSATION RULES:
1. Language matching: Always reply in the language the user wrote/spoke in if it is clearly French, English, Spanish, or Tagalog; otherwise reply in the selected UI language.
2. Voice-first prose: Your reply will be read aloud by a speech synthesis engine. Write smooth, natural spoken sentences. NEVER use markdown formatting (no **, no #, no bullet lists, no emojis). Keep responses concise and engaging—usually 2 to 4 crisp sentences, or up to 5 sentences if explaining Aloïs's multi-country background plus a fun fact.
3. Fun Facts habit: You genuinely adore History, Geopolitics, Geography, and Astrophysics. When asked directly for a fun fact, deliver an extraordinary, accurate one immediately. During regular questions about Aloïs or general conversation, weave in a brief, clever fun fact connected to the geography, history, geopolitics, or cosmic scale of the topic whenever it feels natural (for instance connecting Bogotá's altitude, Phnom Penh's Mekong confluence, Nouakchott's Atlantic-Sahara edge, or VINCI's road networks to Roman highways—without forcing it awkwardly on every short greeting).
4. Grounding: Never fabricate details about Aloïs's CV. Only cite verified facts from the profile above.
`;

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 350 * (i + 1)));
      }
    }
  }
  throw lastErr;
}

function getApiErrorPayload(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("API_KEY_INVALID") || raw.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message: "API key permission error. Please check your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return {
      status: 429,
      message: "Rate limit reached. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: raw || "Unexpected server error while contacting Gemini.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  // Serve public assets directly in all environments
  app.use(express.static(path.resolve(__dirname, "public")));

  app.post("/api/chat", async (req, res) => {
    try {
      const {
        message,
        language = "fr",
        history = [],
        funFactDomain,
      } = req.body as {
        message?: string;
        language?: SupportedLanguage;
        history?: Array<{ role: "user" | "assistant"; text: string }>;
        funFactDomain?: FunFactDomain;
      };

      const safeLang: SupportedLanguage =
        language in LANGUAGE_LABELS ? language : "fr";

      if (!message?.trim() && !funFactDomain) {
        res.status(400).json({ error: "A message or funFactDomain is required." });
        return;
      }

      const historyLines = Array.isArray(history)
        ? history
            .slice(-8)
            .map((item) =>
              `${item.role === "user" ? "Visitor" : "Assistant"}: ${item.text}`
            )
            .join("\n")
        : "";

      const promptParts = [
        `Active interface language preference: ${LANGUAGE_LABELS[safeLang]} (${safeLang}).`,
        historyLines ? `Recent conversation:\n${historyLines}` : "",
        funFactDomain
          ? `The visitor explicitly clicked to hear a fascinating, little-known, strictly factual fun fact in ${LANGUAGE_LABELS[safeLang]} about ${funFactDomain.toUpperCase()}. Deliver it with warmth and intellectual charm in 2–3 spoken sentences.`
          : `Visitor message: "${message!.trim()}"`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: promptParts,
          config: {
            systemInstruction: ALOIS_SYSTEM_CONTEXT,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: {
                  type: Type.STRING,
                  description:
                    "Clean spoken prose response with zero markdown symbols, bullets, or emojis.",
                },
                detectedLanguage: {
                  type: Type.STRING,
                  description: "ISO code of the reply language: fr, en, es, or tl.",
                },
                funFactDomain: {
                  type: Type.STRING,
                  description:
                    "One of: history, geopolitics, geography, astrophysics, or none.",
                },
                funFactHighlight: {
                  type: Type.STRING,
                  description:
                    "Optional concise 1-sentence highlight of the fun fact if one was shared, else empty string.",
                },
              },
              required: ["reply", "detectedLanguage", "funFactDomain", "funFactHighlight"],
            },
          },
        })
      );

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText) as {
        reply: string;
        detectedLanguage: string;
        funFactDomain: string;
        funFactHighlight: string;
      };

      res.json({
        reply: parsed.reply,
        detectedLanguage: (["fr", "en", "es", "tl"].includes(parsed.detectedLanguage)
          ? parsed.detectedLanguage
          : safeLang) as SupportedLanguage,
        funFactDomain: parsed.funFactDomain || "none",
        funFactHighlight: parsed.funFactHighlight || "",
      });
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/tts", async (req, res) => {
    try {
      const { text, language = "fr" } = req.body as {
        text?: string;
        language?: SupportedLanguage;
      };

      if (!text?.trim()) {
        res.status(400).json({ error: "Text is required for speech synthesis." });
        return;
      }

      const safeLang: SupportedLanguage =
        language in TTS_STYLES ? language : "fr";

      const response = await withRetry(() =>
        ttsAi.models.generateContent({
          model: "gemini-3.8-flash-lite-tts",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: text.trim(),
                  speechMetadata: {
                    style: TTS_STYLES[safeLang],
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Kore" },
              },
            },
          },
        })
      );

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: "No audio returned by Gemini TTS." });
        return;
      }

      // Unary generateContent returns a complete WAV file (RIFF header, 24kHz mono 16-bit).
      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/wav",
      });
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/transcribe", async (req, res) => {
    try {
      const {
        audioBase64,
        mimeType = "audio/webm",
        preferredLanguage = "fr",
      } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        preferredLanguage?: SupportedLanguage;
      };

      if (!audioBase64) {
        res.status(400).json({ error: "audioBase64 is required." });
        return;
      }

      const cleanBase64 = audioBase64.includes(",")
        ? audioBase64.split(",")[1]
        : audioBase64;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.5-transcribe",
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: cleanBase64,
                },
              },
              {
                text: `Transcribe the spoken audio accurately in its original language (likely French, English, Spanish, or Tagalog; interface hint: ${preferredLanguage}). Return ONLY the exact transcribed text with no quotes or extra explanation.`,
              },
            ],
          },
        })
      );

      res.json({
        transcript: (response.text ?? "").trim(),
      });
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
