export type SupportedLanguage = "fr" | "en" | "es" | "tl";

export type FunFactDomain = "history" | "geopolitics" | "geography" | "astrophysics";

export interface MessageItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  language: SupportedLanguage;
  funFactDomain?: FunFactDomain | "none";
  funFactHighlight?: string;
  audioBase64?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  promptQuestion: string;
}

export interface DisciplineInfo {
  id: FunFactDomain;
  title: string;
  subtitle: string;
}
