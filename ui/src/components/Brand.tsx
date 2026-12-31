import { useI18n } from "@/i18n";
import { COOKED } from "@/i18n/kitchen";
import { LangMenu } from "@/components/LangMenu";

const APP = import.meta.env.VITE_APP_NAME;
const LOGO = import.meta.env.VITE_LOGO_URL;
const COMPANY = import.meta.env.VITE_COMPANY_NAME;
const COMPANY_URL = import.meta.env.VITE_COMPANY_URL;
const REPO = import.meta.env.VITE_REPO_URL;
const link =
  "flex items-center gap-1.5 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground";

const Github = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  </svg>
);

export function TopBar() {
  const { locale, setLocale } = useI18n();
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 text-sm">
        <a href="/" className="flex min-w-0 items-center gap-2">
          <img src={LOGO} alt="" className="h-7 w-7 shrink-0" />
          <span className="truncate font-bold tracking-tight">
            {COMPANY ? (
              <>
                {COMPANY} <span className="font-medium text-muted-foreground">{APP}</span>
              </>
            ) : (
              APP
            )}
          </span>
        </a>
        <nav className="flex shrink-0 items-center">
          <LangMenu lang={locale} setLang={setLocale} />
          {REPO && (
            <a href={REPO} target="_blank" rel="noreferrer" className={link}>
              <Github />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          )}
          {COMPANY_URL && (
            <a href={COMPANY_URL} className={link}>
              {new URL(COMPANY_URL).host}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Cooked() {
  const { locale } = useI18n();
  if (!COMPANY) return null;
  const [before, after] = COOKED[locale];
  return (
    <footer className="mt-8 border-t border-border/40 px-4 py-6 text-center text-xs text-muted-foreground">
      {before}
      {COMPANY_URL ? (
        <a href={COMPANY_URL} className="text-foreground underline underline-offset-4">
          {COMPANY}
        </a>
      ) : (
        COMPANY
      )}
      {after}
    </footer>
  );
}
