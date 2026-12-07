import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ko } from "./locales/ko";
import { en } from "./locales/en";
import { ru } from "./locales/ru";
import { uz } from "./locales/uz";
import { LANGS, detectLang, saveLang } from "./lang";
import type { Locale, Translations } from "./types";

export type { Locale, Translations };

const LOCALES: Record<Locale, Translations> = { en, ko, ru, uz };

interface I18nCtx {
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>();
  const navigate = useNavigate();

  const locale: Locale = LANGS.includes(lang as Locale) ? (lang as Locale) : detectLang();

  const setLocale = (l: Locale) => {
    saveLang(l);
    navigate(`/${l}`, { replace: true });
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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
