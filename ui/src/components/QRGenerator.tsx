import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Link, Type, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { QRPreview } from "./QRPreview";
import { CustomizationPanel } from "./CustomizationPanel";
import { HowItWorks } from "./HowItWorks";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useQRGeneration } from "@/hooks/useQRGeneration";
import { DEFAULT_CONFIG } from "@/types/index";
import { useI18n } from "@/i18n";
import type { QRConfig } from "@/types/index";

const EXAMPLE_URLS = [
  "https://glasscube.uz",
  "https://github.com",
  "https://twitter.com",
  "mailto:hello@example.com",
];

export function QRGenerator() {
  const { t } = useI18n();
  const [config, setConfig] = useState<QRConfig>(DEFAULT_CONFIG);
  const [inputMode, setInputMode] = useState<"url" | "text">("url");
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  const updateConfig = useCallback((partial: Partial<QRConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const { svg, loading, error, regenerate } = useQRGeneration(config);

  return (
    <>
      <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center space-y-3"
        >
          {/* Top nav row */}
          <div className="w-full flex items-center justify-between mb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
              <Sparkles className="h-3 w-3" />
              {t.hero.badge}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHowItWorks(true)}
                className="h-8 px-3 text-xs text-muted-foreground hover:text-foreground gap-1.5"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.howItWorks.button}</span>
              </Button>
              <LanguageSwitcher />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="gradient-text">{t.hero.line1}</span>
            <br />
            <span className="text-foreground/80">{t.hero.line2}</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-md">{t.hero.desc}</p>
        </motion.div>

        {/* Input area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto space-y-3"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1 p-1 rounded-lg bg-muted/40 border border-border">
              {[
                { mode: "url" as const, icon: Link, label: t.input.modeUrl },
                { mode: "text" as const, icon: Type, label: t.input.modeText },
              ].map(({ mode, icon: Icon, label }) => (
                <Button
                  key={mode}
                  variant="ghost"
                  size="sm"
                  onClick={() => setInputMode(mode)}
                  className={`h-7 px-3 text-xs transition-all ${
                    inputMode === mode
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-3 w-3 mr-1" />
                  {label}
                </Button>
              ))}
            </div>

            {config.text && (
              <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
                {t.input.charCount(config.text.length)}
              </Badge>
            )}
          </div>

          <div className="relative">
            <Input
              value={config.text}
              onChange={(e) => updateConfig({ text: e.target.value })}
              placeholder={
                inputMode === "url" ? t.input.placeholderUrl : t.input.placeholderText
              }
              className="h-12 text-base pr-24 border-border bg-muted/20 focus-visible:ring-primary/50 focus-visible:border-primary/40"
            />
            {config.text && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateConfig({ text: "" })}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                {t.input.clear}
              </Button>
            )}
          </div>

          {/* Quick examples */}
          <AnimatePresence>
            {!config.text && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2"
              >
                <span className="text-xs text-muted-foreground self-center">{t.input.try}</span>
                {EXAMPLE_URLS.map((url) => (
                  <motion.button
                    key={url}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => updateConfig({ text: url })}
                    className="text-xs px-2.5 py-1 rounded-full border border-border bg-muted/20 text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/5 transition-all"
                  >
                    {url.replace("https://", "").replace("mailto:", "")}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <Separator className="max-w-2xl mx-auto opacity-50" />

        {/* 2-column layout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
        >
          {/* Customization panel */}
          <div className="glass rounded-2xl p-5 order-2 lg:order-1">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-foreground">{t.panel.customizeTitle}</h2>
              <p className="text-xs text-muted-foreground">{t.panel.customizeDesc}</p>
            </div>
            <CustomizationPanel config={config} onChange={updateConfig} />
          </div>

          {/* Preview panel */}
          <div className="glass rounded-2xl p-5 order-1 lg:order-2">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-foreground">{t.panel.previewTitle}</h2>
              <p className="text-xs text-muted-foreground">{t.panel.previewDesc}</p>
            </div>
            <QRPreview
              svg={svg}
              loading={loading}
              error={error}
              hasText={config.text.trim().length > 0}
              onRegenerate={regenerate}
            />
          </div>
        </motion.div>
      </div>

      {/* How It Works modal */}
      <AnimatePresence>
        {showHowItWorks && <HowItWorks onClose={() => setShowHowItWorks(false)} />}
      </AnimatePresence>
    </>
  );
}
