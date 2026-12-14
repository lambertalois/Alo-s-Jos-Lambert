import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
}

type SupportedLanguage = "fr" | "en" | "es" | "tl";
type FunFactDomain = "history" | "geopolitics" | "geography" | "astrophysics";

const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
  fr: "French (Français)",
  en: "English",
  es: "Spanish (Español)",
  tl: "Tagalog",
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
  • Responsibilities at Ulys: Full-cycle B2B sales on mobility services (electronic tolling / télépéage, parking networks, EV charging stations): prospecting, need qualification, negotiation and closing, long-term account retention, Salesforce CRM optimization & reporting, cross-functional collaboration (Go-to-Market, support, logistics).
- Background & Mindset: Franco-Filipino (Franco-Philippin). Grew up across the Middle East, Southeast Asia, and Africa, giving him remarkable openness, adaptability, cultural fluency, and a positive, curious mindset. Passionate about sports, especially basketball and football.
- Education:
  • ESCE International Business School Paris (2022 – 2027): Master 2 in Business Engineering (Ingénierie d'Affaires).
  • IPAM (January 2024 – May 2024): Marketing coursework.
- Past Professional Experience:
  • SmartBack (August 2025 – August 2026, Paris): Logistics Manager (Responsable logistique) at a Parisian circular-economy startup founded in 2021 specializing in reverse logistics for furniture and bedding. Orchestrated 70+ local transports per week across 6 regions, analyzed transport costs to achieve +30% margin improvement, prospected and onboarded carriers/recyclers/associations, built sales decks, and contributed to a 750+ second-life partner network.
  • Acción contra el Hambre Colombia (August 2024 – December 2024, Bogotá, Colombia): Communications Assistant at a major humanitarian NGO fighting hunger and malnutrition (50+ countries, 298-person team in Colombia in a sensitive geopolitical environment). Created radio spots, disease-prevention jingles, strategic maps, brochures, mass beneficiary mailings, inventory coordination, field missions, thousands of photographs, and 22 videos (1–20 min) with Nikon D7000 and Sony Alpha.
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
3. Fun Facts habit: You genuinely adore History, Geopolitics, Geography, and Astrophysics. When asked directly for a fun fact, deliver an extraordinary, accurate one immediately. During regular questions about Aloïs or general conversation, weave in a brief, clever fun fact connected to the geography, history, geopolitics, or cosmic scale of the topic whenever it feels natural.
4. Grounding: Never fabricate details about Aloïs's CV. Only cite verified facts from the profile above.
`;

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
      message?: string;
      language?: SupportedLanguage;
      history?: Array<{ role: "user" | "assistant"; text: string }>;
      funFactDomain?: FunFactDomain;
    };

    const safeLang: SupportedLanguage =
      body.language && body.language in LANGUAGE_LABELS ? body.language : "fr";

    if (!body.message?.trim() && !body.funFactDomain) {
      res.status(400).json({ error: "A message or funFactDomain is required." });
      return;
    }

    const historyLines = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .map((item) => `${item.role === "user" ? "Visitor" : "Assistant"}: ${item.text}`)
          .join("\n")
      : "";

    const promptParts = [
      `Active interface language preference: ${LANGUAGE_LABELS[safeLang]} (${safeLang}).`,
      historyLines ? `Recent conversation:\n${historyLines}` : "",
      body.funFactDomain
        ? `The visitor explicitly clicked to hear a fascinating, little-known, strictly factual fun fact in ${LANGUAGE_LABELS[safeLang]} about ${body.funFactDomain.toUpperCase()}. Deliver it with warmth and intellectual charm in 2–3 spoken sentences.`
        : `Visitor message: "${body.message!.trim()}"`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: promptParts,
      config: {
        systemInstruction: ALOIS_SYSTEM_CONTEXT,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            detectedLanguage: { type: Type.STRING },
            funFactDomain: { type: Type.STRING },
            funFactHighlight: { type: Type.STRING },
          },
          required: ["reply", "detectedLanguage", "funFactDomain", "funFactHighlight"],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim()) as {
      reply: string;
      detectedLanguage: string;
      funFactDomain: string;
      funFactHighlight: string;
    };

    res.status(200).json({
      reply: parsed.reply,
      detectedLanguage: (["fr", "en", "es", "tl"].includes(parsed.detectedLanguage)
        ? parsed.detectedLanguage
        : safeLang) as SupportedLanguage,
      funFactDomain: parsed.funFactDomain || "none",
      funFactHighlight: parsed.funFactHighlight || "",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    res.status(500).json({ error: message });
  }
}
