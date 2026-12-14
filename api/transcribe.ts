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

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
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
      audioBase64?: string;
      mimeType?: string;
      preferredLanguage?: string;
    };

    if (!body.audioBase64) {
      res.status(400).json({ error: "audioBase64 is required." });
      return;
    }

    const cleanBase64 = body.audioBase64.includes(",")
      ? body.audioBase64.split(",")[1]
      : body.audioBase64;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-transcribe",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: body.mimeType || "audio/webm",
              data: cleanBase64,
            },
          },
          {
            text: `Transcribe the spoken audio accurately in its original language (likely French, English, Spanish, or Tagalog; interface hint: ${body.preferredLanguage || "fr"}). Return ONLY the exact transcribed text with no quotes or extra explanation.`,
          },
        ],
      },
    });

    res.status(200).json({
      transcript: (response.text ?? "").trim(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    res.status(500).json({ error: message });
  }
}
