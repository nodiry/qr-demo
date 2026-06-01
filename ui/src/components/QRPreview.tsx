import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Copy, Check, RefreshCw, AlertCircle, Share2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { svgToDataUrl, svgToPng, downloadBlob } from "@/lib/utils";
import { useI18n } from "@/i18n";

interface Props {
  svg: string | null;
  loading: boolean;
  error: string | null;
  hasText: boolean;
  onRegenerate: () => void;
}

export function QRPreview({ svg, loading, error, hasText, onRegenerate }: Props) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [pngLoading, setPngLoading] = useState(false);

  const downloadSVG = () => {
    if (!svg) return;
    downloadBlob(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg");
  };

  const downloadPNG = async () => {
    if (!svg) return;
    setPngLoading(true);
    try {
      downloadBlob(await svgToPng(svg), "qr-code.png");
    } finally {
      setPngLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!svg) return;
    try {
      await navigator.clipboard.writeText(svgToDataUrl(svg));
    } catch {
      await navigator.clipboard.writeText(svg);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareQR = async () => {
    if (!svg || !navigator.share) return;
    try {
      const blob = await svgToPng(svg);
      await navigator.share({ files: [new File([blob], "qr-code.png", { type: "image/png" })], title: "QR Code" });
    } catch { /* cancelled */ }
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col items-center gap-6 w-full">
        {/* QR Display */}
        <div className="relative w-full max-w-sm aspect-square">
          <div className="w-full h-full rounded-2xl border border-border glass flex items-center justify-center overflow-hidden glow-ring">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="flex flex-col items-center gap-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <RefreshCw className="h-8 w-8 text-primary/60" />
                    </motion.div>
                    <span className="text-xs text-muted-foreground">{t.preview.generating}</span>
                  </div>
                </motion.div>
              )}

              {error && !loading && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3 p-6 text-center"
                >
                  <AlertCircle className="h-10 w-10 text-destructive/70" />
                  <p className="text-sm text-muted-foreground max-w-48">{error}</p>
                  <Button variant="outline" size="sm" onClick={onRegenerate}>
                    {t.preview.retry}
                  </Button>
                </motion.div>
              )}

              {!hasText && !loading && !error && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3 text-center p-8"
                >
                  <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-border flex items-center justify-center opacity-30">
                    <Image className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">{t.preview.emptyDesc}</p>
                </motion.div>
              )}

              {svg && !loading && (
                <motion.div
                  key="qr"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="w-full h-full p-3"
                >
                  <img
                    src={svgToDataUrl(svg)}
                    alt="Generated QR code"
                    className="w-full h-full object-contain rounded-xl"
                    draggable={false}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {svg && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -top-3 -right-3"
            >
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-[10px] px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1 inline-block" />
                LIVE
              </Badge>
            </motion.div>
          )}
        </div>

        {/* Actions */}
        <AnimatePresence>
          {svg && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="flex flex-wrap justify-center gap-2 w-full"
            >
              <Button
                onClick={downloadSVG}
                className="flex-1 min-w-[120px] bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              >
                <Download className="h-4 w-4" />
                {t.preview.downloadSvg}
              </Button>

              <Button
                onClick={downloadPNG}
                disabled={pngLoading}
                variant="outline"
                className="flex-1 min-w-[120px] gap-2"
              >
                {pngLoading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <RefreshCw className="h-4 w-4" />
                  </motion.div>
                ) : (
                  <Download className="h-4 w-4" />
                )}
                {t.preview.downloadPng}
              </Button>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={copyToClipboard} variant="outline" size="icon" className="shrink-0">
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{copied ? t.preview.copied : t.preview.copyTooltip}</TooltipContent>
              </Tooltip>

              {typeof navigator !== "undefined" && "share" in navigator && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={shareQR} variant="outline" size="icon" className="shrink-0">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{t.preview.share}</TooltipContent>
                </Tooltip>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TooltipProvider>
  );
}
