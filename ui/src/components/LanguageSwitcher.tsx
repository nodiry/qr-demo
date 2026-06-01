import { motion } from "framer-motion";
import { useI18n, SUPPORTED_LOCALES, LOCALE_LABELS, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex gap-1 p-1 rounded-lg bg-muted/30 border border-border">
      {SUPPORTED_LOCALES.map((l: Locale) => (
        <motion.button
          key={l}
          whileTap={{ scale: 0.93 }}
          onClick={() => setLocale(l)}
          className={cn(
            "relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors",
            locale === l ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {locale === l && (
            <motion.div
              layoutId="langActive"
              className="absolute inset-0 rounded-md bg-background shadow-sm border border-border"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{LOCALE_LABELS[l]}</span>
        </motion.button>
      ))}
    </div>
  );
}
