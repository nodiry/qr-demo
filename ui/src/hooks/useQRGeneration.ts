import { useState, useCallback, useEffect, useRef } from "react";
import { generateQR } from "@/lib/api";
import { useDebounce } from "./useDebounce";
import type { QRConfig } from "@/types/index";

interface State {
  svg: string | null;
  loading: boolean;
  error: string | null;
}

export function useQRGeneration(config: QRConfig) {
  const [state, setState] = useState<State>({ svg: null, loading: false, error: null });
  const abortRef = useRef<AbortController | null>(null);

  const debouncedConfig = useDebounce(config, 750);

  const generate = useCallback(async (cfg: QRConfig) => {
    if (!cfg.text.trim()) {
      setState({ svg: null, loading: false, error: null });
      return;
    }

    abortRef.current?.abort();
    setState((s) => ({ ...s, loading: true, error: null }));

    try {
      const result = await generateQR(cfg);
      setState({ svg: result.svg, loading: false, error: null });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setState({ svg: null, loading: false, error: err instanceof Error ? err.message : "Unknown error" });
    }
  }, []);

  useEffect(() => {
    generate(debouncedConfig);
  }, [debouncedConfig, generate]);

  return { ...state, regenerate: () => generate(config) };
}
