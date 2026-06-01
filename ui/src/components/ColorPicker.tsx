import { useRef } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useI18n } from "@/i18n";
import type { QRConfig, GradientOptions } from "@/types/index";

const PRESET_COLORS = [
  "#000000", "#ffffff", "#1e1b4b", "#312e81",
  "#818cf8", "#c084fc", "#f472b6", "#fb7185",
  "#34d399", "#60a5fa", "#fbbf24", "#f97316",
];

function ColorSwatch({ color, active, onClick }: { color: string; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="w-7 h-7 rounded-md border-2 transition-all"
      style={{
        backgroundColor: color,
        borderColor: active ? "hsl(var(--primary))" : "transparent",
        boxShadow: active ? `0 0 0 3px rgba(129,140,248,0.3)` : undefined,
      }}
      title={color}
    />
  );
}

function NativeColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center justify-between">
      <Label className="text-sm text-muted-foreground">{label}</Label>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-mono">{value.toUpperCase()}</span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => inputRef.current?.click()}
          className="w-8 h-8 rounded-md border border-border overflow-hidden"
          style={{ backgroundColor: value }}
        >
          <input ref={inputRef} type="color" value={value} onChange={(e) => onChange(e.target.value)} className="opacity-0 w-full h-full cursor-pointer" />
        </motion.button>
      </div>
    </div>
  );
}

interface Props {
  config: QRConfig;
  onChange: (partial: Partial<QRConfig>) => void;
}

export function ColorPicker({ config, onChange }: Props) {
  const { t } = useI18n();

  const updateGradient = (partial: Partial<GradientOptions>) => {
    onChange({ gradient: { ...config.gradient!, ...partial } });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <NativeColorInput label={t.colors.foreground} value={config.foreground} onChange={(v) => onChange({ foreground: v })} />
        <div className="flex flex-wrap gap-1.5">
          {PRESET_COLORS.slice(0, 8).map((c) => (
            <ColorSwatch key={c} color={c} active={config.foreground === c} onClick={() => onChange({ foreground: c })} />
          ))}
        </div>

        <NativeColorInput label={t.colors.background} value={config.background} onChange={(v) => onChange({ background: v })} />
        <div className="flex flex-wrap gap-1.5">
          {PRESET_COLORS.slice(0, 8).map((c) => (
            <ColorSwatch key={c} color={c} active={config.background === c} onClick={() => onChange({ background: c })} />
          ))}
        </div>
      </div>

      {/* Gradient toggle */}
      <div className="flex items-center justify-between py-2 border-t border-border">
        <div>
          <p className="text-sm font-medium text-foreground">{t.colors.gradient}</p>
          <p className="text-xs text-muted-foreground">{t.colors.gradientDesc}</p>
        </div>
        <Switch checked={config.useGradient} onCheckedChange={(v) => onChange({ useGradient: v })} />
      </div>

      {config.useGradient && config.gradient && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4"
        >
          <div className="flex gap-2">
            {(["linear", "radial"] as const).map((type) => (
              <motion.button
                key={type}
                whileTap={{ scale: 0.96 }}
                onClick={() => updateGradient({ type })}
                className={`flex-1 py-1.5 text-sm rounded-md border transition-all ${
                  config.gradient!.type === type
                    ? "border-primary/60 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {type === "linear" ? t.colors.linear : t.colors.radial}
              </motion.button>
            ))}
          </div>

          <NativeColorInput
            label={t.colors.color1}
            value={config.gradient.colors[0]}
            onChange={(v) => updateGradient({ colors: [v, config.gradient!.colors[1]] })}
          />
          <NativeColorInput
            label={t.colors.color2}
            value={config.gradient.colors[1]}
            onChange={(v) => updateGradient({ colors: [config.gradient!.colors[0], v] })}
          />

          {config.gradient.type === "linear" && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label className="text-sm text-muted-foreground">{t.colors.rotation}</Label>
                <span className="text-xs text-muted-foreground font-mono">{config.gradient.rotation ?? 0}°</span>
              </div>
              <Slider
                min={0} max={360} step={15}
                value={[config.gradient.rotation ?? 0]}
                onValueChange={([v]) => updateGradient({ rotation: v })}
              />
            </div>
          )}

          <div
            className="h-8 rounded-md border border-border"
            style={{
              background: config.gradient.type === "linear"
                ? `linear-gradient(${config.gradient.rotation ?? 0}deg, ${config.gradient.colors[0]}, ${config.gradient.colors[1]})`
                : `radial-gradient(circle, ${config.gradient.colors[0]}, ${config.gradient.colors[1]})`,
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
