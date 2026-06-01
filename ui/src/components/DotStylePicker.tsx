import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import type { DotStyle, CornerSquareStyle, CornerDotStyle } from "@/types/index";

interface StyleOption<T> {
  value: T;
  label: string;
  preview: React.ReactNode;
}

function DotPreview({ style }: { style: DotStyle }) {
  const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div className="grid grid-cols-3 gap-0.5 w-8 h-8">
      {dots.map((i) => {
        const base = "w-2 h-2 bg-current";
        const cls =
          style === "dots"
            ? "rounded-full"
            : style === "rounded"
              ? "rounded-sm"
              : style === "extra-rounded"
                ? "rounded"
                : style === "classy"
                  ? "rotate-45"
                  : "";
        return <div key={i} className={cn(base, cls)} />;
      })}
    </div>
  );
}

function CornerPreview({ style }: { style: CornerSquareStyle }) {
  const outer =
    style === "extra-rounded" ? "rounded-lg" : style === "dot" ? "rounded-full" : "rounded-none";
  return (
    <div className={cn("w-8 h-8 border-2 border-current flex items-center justify-center", outer)}>
      <div className={cn("w-3.5 h-3.5 bg-current", outer)} />
    </div>
  );
}

function CornerDotPreview({ style }: { style: CornerDotStyle }) {
  return (
    <div className="w-8 h-8 border-2 border-current rounded-lg flex items-center justify-center">
      <div className={cn("w-3.5 h-3.5 bg-current", style === "dot" ? "rounded-full" : "")} />
    </div>
  );
}

interface PickerProps<T extends string> {
  label: string;
  options: StyleOption<T>[];
  value: T;
  onChange: (v: T) => void;
}

function StylePicker<T extends string>({ label, options, value, onChange }: PickerProps<T>) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <motion.button
            key={opt.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all duration-200 min-w-[64px]",
              value === opt.value
                ? "border-primary/60 bg-primary/10 text-primary"
                : "border-border bg-muted/30 text-muted-foreground hover:border-border/80 hover:text-foreground",
            )}
          >
            {opt.preview}
            <span className="text-[10px] font-medium leading-none">{opt.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

interface Props {
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  onChange: (field: "dotStyle" | "cornerSquareStyle" | "cornerDotStyle", value: string) => void;
}

export function DotStylePicker({ dotStyle, cornerSquareStyle, cornerDotStyle, onChange }: Props) {
  const { t } = useI18n();

  const dotOptions: StyleOption<DotStyle>[] = [
    { value: "square", label: t.style.square, preview: <DotPreview style="square" /> },
    { value: "rounded", label: t.style.rounded, preview: <DotPreview style="rounded" /> },
    { value: "dots", label: t.style.dots, preview: <DotPreview style="dots" /> },
    { value: "extra-rounded", label: t.style.pill, preview: <DotPreview style="extra-rounded" /> },
    { value: "classy", label: t.style.classy, preview: <DotPreview style="classy" /> },
  ];

  const cornerSquareOptions: StyleOption<CornerSquareStyle>[] = [
    { value: "square", label: t.style.square, preview: <CornerPreview style="square" /> },
    { value: "extra-rounded", label: t.style.rounded, preview: <CornerPreview style="extra-rounded" /> },
    { value: "dot", label: t.style.circle, preview: <CornerPreview style="dot" /> },
  ];

  const cornerDotOptions: StyleOption<CornerDotStyle>[] = [
    { value: "square", label: t.style.square, preview: <CornerDotPreview style="square" /> },
    { value: "dot", label: t.style.dots, preview: <CornerDotPreview style="dot" /> },
  ];

  return (
    <div className="space-y-5">
      <StylePicker
        label={t.style.dataModules}
        options={dotOptions}
        value={dotStyle}
        onChange={(v) => onChange("dotStyle", v)}
      />
      <StylePicker
        label={t.style.cornerFrame}
        options={cornerSquareOptions}
        value={cornerSquareStyle}
        onChange={(v) => onChange("cornerSquareStyle", v)}
      />
      <StylePicker
        label={t.style.cornerDot}
        options={cornerDotOptions}
        value={cornerDotStyle}
        onChange={(v) => onChange("cornerDotStyle", v)}
      />
    </div>
  );
}
