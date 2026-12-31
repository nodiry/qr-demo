import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { I18nProvider } from "@/i18n";
import { QRGenerator } from "@/components/QRGenerator";
import { Cooked, TopBar } from "@/components/Brand";
import { StatusPage } from "@/components/StatusPage";
import { LANGS, detectLang, type Lang } from "@/i18n/lang";

function LocalizedApp() {
  const { lang } = useParams();
  if (!LANGS.includes(lang as Lang)) return <StatusPage code={404} />;

  return (
    <I18nProvider>
      <div className="min-h-dvh bg-background flex flex-col">
        {/* Ambient background blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden>
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
        </div>

        <TopBar />

        <div className="relative z-10 flex-1">
          <QRGenerator />
        </div>

        <div className="relative z-10">
          <Cooked />
        </div>
      </div>
    </I18nProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
        <Route path="/:lang" element={<LocalizedApp />} />
        <Route path="*" element={<StatusPage code={404} />} />
      </Routes>
    </BrowserRouter>
  );
}
