import { createContext, useContext, type ReactNode } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ko } from "./locales/ko";
import { en } from "./locales/en";
import { ru } from "./locales/ru";
import type { Locale, Translations } from "./types";

export type { Locale, Translations };

const LOCALES: Record<Locale, Translations> = { ko, en, ru };
export const SUPPORTED_LOCALES: Locale[] = ["ko", "en", "ru"];
export const LOCALE_LABELS: Record<Locale, string> = { ko: "한국어", en: "English", ru: "Русский" };

interface I18nCtx {
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>();
  const navigate = useNavigate();

  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale)
    ? (lang as Locale)
    : "ko";

  const setLocale = (l: Locale) => navigate(`/${l}`, { replace: true });

  return (
    <Ctx.Provider value={{ locale, t: LOCALES[locale], setLocale }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
