import { ExternalLink, Code2 } from "lucide-react";
import { useI18n } from "@/i18n";

const LINKS = {
  github: "https://github.com/glasscubeio/qr-demo",
  platform: "https://glasscube.uz",
  app: "https://qr.glasscube.uz",
  api: "https://qapi.glasscube.uz",
};

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/40 mt-8">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground/70">
            <span className="font-semibold text-muted-foreground">{t.footer.currentApp}</span>
            <span>—</span>
            <span>{t.footer.tagline}</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Code2 className="h-3.5 w-3.5" />
              {t.footer.viewSource}
            </a>
            <span className="text-border">·</span>
            <a
              href={LINKS.platform}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.openPlatform}
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-border">·</span>
            <a
              href={LINKS.api}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
            >
              API
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
