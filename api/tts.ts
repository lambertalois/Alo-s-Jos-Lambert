import { GoogleGenAI } from "@google/genai";

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  end: (body?: string) => void;
}

type SupportedLanguage = "fr" | "en" | "es" | "tl";

const TTS_STYLES: Record<SupportedLanguage, string> = {
  fr: "Voix féminine professionnelle, chaleureuse, posée, cultivée et parfaitement articulée en français.",
  en: "Warm, poised, articulate professional female executive assistant voice in natural English.",
  es: "Voz femenina profesional, cálida, serena y claramente articulada en español natural.",
  tl: "Propesyonal, mahinahon, magalang, at malinaw na boses ng babae sa natural na Tagalog.",
};

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
    return;
  }

  try {
    const body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body || {}) as {
      text?: string;
      language?: SupportedLanguage;
    };

    if (!body.text?.trim()) {
      res.status(400).json({ error: "Text is required for speech synthesis." });
      return;
    }

    const safeLang: SupportedLanguage =
      body.language && body.language in TTS_STYLES ? body.language : "fr";

    const response = await ttsAi.models.generateContent({
      model: "gemini-3.8-flash-lite-tts",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: body.text.trim(),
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
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      res.status(502).json({ error: "No audio returned by Gemini TTS." });
      return;
    }

    res.status(200).json({
      audioBase64: base64Audio,
      mimeType: "audio/wav",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    res.status(500).json({ error: message });
  }
}
