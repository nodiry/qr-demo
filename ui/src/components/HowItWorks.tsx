import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Link2, Palette, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

// ─── Step Illustrations ───────────────────────────────────────────────────────

function TypingInput({ active }: { active: boolean }) {
  const [typed, setTyped] = useState("");
  const target = import.meta.env.VITE_COMPANY_URL || "https://example.com";

  useEffect(() => {
    if (!active) { setTyped(""); return; }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(target.slice(0, i));
      if (i >= target.length) clearInterval(id);
    }, 80);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex gap-2">
        {["URL", "Text"].map((m, i) => (
          <div
            key={m}
            className={`px-3 py-1 rounded-md text-xs font-medium ${i === 0 ? "bg-primary/20 text-primary border border-primary/30" : "bg-muted/40 text-muted-foreground border border-border"}`}
          >
            {m}
          </div>
        ))}
      </div>
      <div className="relative flex items-center h-10 rounded-lg border border-primary/40 bg-muted/20 px-3 gap-1">
        <Link2 className="h-4 w-4 text-muted-foreground shrink-0" />
        <span className="text-sm text-foreground font-mono">{typed}</span>
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="w-0.5 h-4 bg-primary"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["github.com", "twitter.com", "example.com"].map((url) => (
          <div key={url} className="text-[10px] px-2 py-0.5 rounded-full border border-border bg-muted/20 text-muted-foreground">
            {url}
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCK_PATTERN = [
  1,1,1,1,1,1,1, 0, 1,0,1,0,1, 0, 1,1,1,1,1,1,1,
  1,0,0,0,0,0,1, 0, 0,1,0,1,0, 0, 1,0,0,0,0,0,1,
  1,0,1,1,1,0,1, 0, 1,0,1,0,1, 0, 1,0,1,1,1,0,1,
  1,0,1,1,1,0,1, 0, 0,0,0,1,0, 0, 1,0,1,1,1,0,1,
  1,0,1,1,1,0,1, 0, 1,1,1,0,1, 0, 1,0,1,1,1,0,1,
  1,0,0,0,0,0,1, 0, 0,1,0,0,0, 0, 1,0,0,0,0,0,1,
  1,1,1,1,1,1,1, 0, 1,0,1,0,1, 0, 1,1,1,1,1,1,1,
  0,0,0,0,0,0,0, 0, 0,1,0,1,0, 0, 0,0,0,0,0,0,0,
  1,1,0,1,1,0,1, 1, 0,0,1,0,1, 1, 0,1,1,0,1,0,1,
  0,1,0,0,1,0,0, 0, 1,0,0,1,0, 0, 1,0,0,1,0,1,0,
  1,0,1,1,0,1,1, 0, 0,1,1,0,1, 1, 0,1,1,0,1,1,0,
  0,1,0,0,0,1,0, 0, 1,0,0,0,1, 0, 0,0,0,1,0,0,1,
  1,1,1,0,1,0,1, 0, 0,1,0,1,0, 1, 1,0,1,0,1,0,1,
  0,0,0,0,0,0,0, 0, 1,0,1,0,0, 0, 0,1,0,1,0,0,0,
  1,1,1,1,1,1,1, 0, 0,0,0,1,0, 1, 0,0,1,0,0,1,0,
  1,0,0,0,0,0,1, 0, 1,0,1,0,1, 0, 1,0,0,0,1,0,1,
  1,0,1,1,1,0,1, 0, 0,1,0,1,0, 0, 0,1,1,0,0,1,0,
  1,0,1,1,1,0,1, 0, 1,0,0,0,1, 1, 0,0,0,1,1,0,1,
  1,0,1,1,1,0,1, 0, 0,1,1,0,0, 0, 1,1,0,0,1,0,0,
  1,0,0,0,0,0,1, 0, 1,0,0,1,0, 1, 0,0,1,0,0,1,0,
  1,1,1,1,1,1,1, 0, 0,1,0,0,1, 0, 1,0,1,1,0,0,1,
];

const STYLE_COLORS = [
  { bg: "bg-indigo-500", label: "Rounded" },
  { bg: "bg-purple-500", label: "Dots" },
  { bg: "bg-pink-500", label: "Pill" },
  { bg: "bg-violet-500", label: "Classy" },
];

function StylePreview({ active }: { active: boolean }) {
  const [styleIdx, setStyleIdx] = useState(0);

  useEffect(() => {
    if (!active) { setStyleIdx(0); return; }
    const id = setInterval(() => setStyleIdx((s) => (s + 1) % STYLE_COLORS.length), 1200);
    return () => clearInterval(id);
  }, [active]);

  const col = STYLE_COLORS[styleIdx]!;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid grid-cols-[repeat(21,1fr)] gap-px w-52 h-52">
        {MOCK_PATTERN.map((dark, i) => (
          <motion.div
            key={i}
            className={`rounded-[1px] ${dark ? col.bg : "bg-transparent"}`}
            animate={{ borderRadius: dark ? (styleIdx === 1 ? "9999px" : styleIdx === 2 ? "3px" : "1px") : "0px" }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>
      <motion.div
        key={col.label}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs font-medium text-muted-foreground"
      >
        {col.label} style
      </motion.div>
    </div>
  );
}

function DownloadPreview({ active }: { active: boolean }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        className="w-40 h-40 rounded-2xl border border-primary/30 bg-muted/10 flex items-center justify-center overflow-hidden p-2"
      >
        <div className="grid grid-cols-[repeat(21,1fr)] gap-px w-full h-full">
          {MOCK_PATTERN.map((dark, i) => (
            <motion.div
              key={i}
              className="rounded-sm"
              initial={{ backgroundColor: "transparent" }}
              animate={{ backgroundColor: dark ? "#818cf8" : "transparent" }}
              transition={{ delay: active ? i * 0.003 : 0, duration: 0.2 }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ delay: 0.5 }}
        className="flex gap-2"
      >
        {["SVG", "PNG"].map((fmt, i) => (
          <motion.div
            key={fmt}
            whileHover={{ scale: 1.05 }}
            animate={active ? { scale: [1, 1.08, 1] } : {}}
            transition={{ delay: 0.7 + i * 0.15, duration: 0.4 }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary/10 border border-primary/30 text-primary text-sm font-medium"
          >
            <Download className="h-3.5 w-3.5" />
            {fmt}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

const STEPS = [
  { icon: Link2, color: "from-blue-500 to-indigo-600" },
  { icon: Palette, color: "from-purple-500 to-pink-500" },
  { icon: Download, color: "from-emerald-500 to-teal-500" },
];

interface Props {
  onClose: () => void;
}

export function HowItWorks({ onClose }: Props) {
  const { t } = useI18n();
  const [step, setStep] = useState(0);

  const stepTitles = [t.howItWorks.step1Title, t.howItWorks.step2Title, t.howItWorks.step3Title];
  const stepDescs = [t.howItWorks.step1Desc, t.howItWorks.step2Desc, t.howItWorks.step3Desc];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-lg glass rounded-3xl p-6 border border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">{t.howItWorks.title}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{t.howItWorks.subtitle}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 -mt-1 -mr-1 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Step pills */}
        <div className="flex gap-2 mb-6">
          {STEPS.map(({ icon: Icon, color }, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                step === i
                  ? `bg-gradient-to-r ${color} text-white shadow-md`
                  : "bg-muted/40 text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              <Icon className="h-3 w-3" />
              {i + 1}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-muted-foreground">
            {t.howItWorks.stepLabel(step + 1)}
          </span>
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Icon header */}
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${STEPS[step]!.color} flex items-center justify-center shadow-lg`}>
              {(() => {
                const Icon = STEPS[step]!.icon;
                return <Icon className="h-7 w-7 text-white" />;
              })()}
            </div>

            {/* Text */}
            <div className="text-center space-y-2 px-2">
              <h3 className="text-base font-semibold text-foreground">{stepTitles[step]}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{stepDescs[step]}</p>
            </div>

            {/* Illustration */}
            <div className="w-full flex justify-center py-2 min-h-[180px] items-center">
              {step === 0 && <TypingInput active />}
              {step === 1 && <StylePreview active />}
              {step === 2 && <DownloadPreview active />}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress dots + nav */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="h-8 px-3 text-xs text-muted-foreground disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            {t.howItWorks.prev}
          </Button>

          <div className="flex gap-1.5">
            {STEPS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setStep(i)}
                animate={{ width: step === i ? 20 : 6, backgroundColor: step === i ? "#818cf8" : "rgba(148,163,184,0.3)" }}
                className="h-1.5 rounded-full"
              />
            ))}
          </div>

          {step < 2 ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep((s) => Math.min(2, s + 1))}
              className="h-8 px-3 text-xs text-primary hover:text-primary/80"
            >
              {t.howItWorks.next}
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={onClose}
              className="h-8 px-4 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {t.howItWorks.close}
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
