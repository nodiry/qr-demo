import { motion } from "framer-motion";
import { Palette, Shapes, ImageIcon, Settings2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ColorPicker } from "./ColorPicker";
import { DotStylePicker } from "./DotStylePicker";
import { LogoUpload } from "./LogoUpload";
import { useI18n } from "@/i18n";
import type { QRConfig, ErrorCorrectionLevel } from "@/types/index";

const ECL_OPTIONS: { value: ErrorCorrectionLevel; desc: string }[] = [
  { value: "L", desc: "7%" },
  { value: "M", desc: "15%" },
  { value: "Q", desc: "25%" },
  { value: "H", desc: "30%" },
];

interface Props {
  config: QRConfig;
  onChange: (partial: Partial<QRConfig>) => void;
}

export function CustomizationPanel({ config, onChange }: Props) {
  const { t } = useI18n();

  return (
    <Tabs defaultValue="style" className="w-full">
      <TabsList className="w-full grid grid-cols-4 bg-muted/40 border border-border p-1 h-auto">
        {[
          { value: "style", icon: Shapes, label: t.tabs.style },
          { value: "colors", icon: Palette, label: t.tabs.colors },
          { value: "logo", icon: ImageIcon, label: t.tabs.logo },
          { value: "settings", icon: Settings2, label: t.tabs.options },
        ].map(({ value, icon: Icon, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="flex flex-col gap-1 py-2.5 text-xs data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground rounded-md transition-all"
          >
            <Icon className="h-4 w-4" />
            {label}
          </TabsTrigger>
        ))}
      </TabsList>

      <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
        <TabsContent value="style" className="mt-0">
          <DotStylePicker
            dotStyle={config.dotStyle}
            cornerSquareStyle={config.cornerSquareStyle}
            cornerDotStyle={config.cornerDotStyle}
            onChange={(field, value) => onChange({ [field]: value })}
          />
        </TabsContent>

        <TabsContent value="colors" className="mt-0">
          <ColorPicker config={config} onChange={onChange} />
        </TabsContent>

        <TabsContent value="logo" className="mt-0">
          <LogoUpload config={config} onChange={onChange} />
        </TabsContent>

        <TabsContent value="settings" className="mt-0 space-y-5">
          {/* Error correction */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t.options.ecLabel}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {ECL_OPTIONS.map((opt) => (
                <motion.button
                  key={opt.value}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChange({ errorCorrection: opt.value })}
                  className={`flex flex-col items-center py-2 rounded-lg border text-xs transition-all ${
                    config.errorCorrection === opt.value
                      ? "border-primary/60 bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-bold text-sm">{opt.value}</span>
                  <span className="opacity-70">{opt.desc}</span>
                </motion.button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{t.options.ecDesc}</p>
          </div>

          {/* Margin */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm text-muted-foreground">{t.options.marginLabel}</Label>
              <span className="text-xs text-muted-foreground font-mono">
                {config.margin} {t.options.marginUnit(config.margin)}
              </span>
            </div>
            <Slider
              min={0} max={8} step={1}
              value={[config.margin]}
              onValueChange={([v]) => onChange({ margin: v })}
            />
          </div>

          {/* Size */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm text-muted-foreground">{t.options.sizeLabel}</Label>
              <span className="text-xs text-muted-foreground font-mono">{config.size}px</span>
            </div>
            <Slider
              min={200} max={1200} step={100}
              value={[config.size]}
              onValueChange={([v]) => onChange({ size: v })}
            />
          </div>
        </TabsContent>
      </motion.div>
    </Tabs>
  );
}
