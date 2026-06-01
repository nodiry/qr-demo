import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { fileToBase64 } from "@/lib/utils";
import { useI18n } from "@/i18n";
import type { QRConfig } from "@/types/index";

interface Props {
  config: QRConfig;
  onChange: (partial: Partial<QRConfig>) => void;
}

export function LogoUpload({ config, onChange }: Props) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 2_000_000) return;
    onChange({ logo: await fileToBase64(file) });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {config.logo ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative flex items-center gap-3 p-3 rounded-xl border border-border bg-muted/20"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden border border-border flex-shrink-0">
              <img src={config.logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{t.logo.uploaded}</p>
              <p className="text-xs text-muted-foreground">{t.logo.shownInCenter}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onChange({ logo: undefined })}
              className="text-muted-foreground hover:text-destructive shrink-0 h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => inputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-dashed border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Upload className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">{t.logo.dropTitle}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{t.logo.dropDesc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {config.logo && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm text-muted-foreground">{t.logo.sizeLabel}</Label>
              <span className="text-xs text-muted-foreground font-mono">{config.logoSize}%</span>
            </div>
            <Slider
              min={10} max={35} step={1}
              value={[config.logoSize]}
              onValueChange={([v]) => onChange({ logoSize: v })}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm text-muted-foreground">{t.logo.radiusLabel}</Label>
              <span className="text-xs text-muted-foreground font-mono">{config.logoRadius}%</span>
            </div>
            <Slider
              min={0} max={50} step={2}
              value={[config.logoRadius]}
              onValueChange={([v]) => onChange({ logoRadius: v })}
            />
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <ImageIcon className="h-4 w-4 text-amber-400 shrink-0" />
            <p className="text-xs text-amber-300">{t.logo.warning}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
