import { useMemo } from "react";
import { generateQR } from "@/lib/qr";
import { useDebounce } from "./useDebounce";
import type { QRConfig } from "@/types/index";

export function useQRGeneration(config: QRConfig) {
  const debounced = useDebounce(config, 150);

  return useMemo(() => {
    if (!debounced.text.trim()) return { svg: null, tooLong: false };
    try {
      return { svg: generateQR(debounced), tooLong: false };
    } catch {
      return { svg: null, tooLong: true };
    }
  }, [debounced]);
}
