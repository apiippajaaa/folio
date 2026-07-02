import type { FormData, Language } from "@/types";
import {
  OPENING_VARIANTS,
  PARAGRAF_KREATIF,
  PARAGRAF_PENGALAMAN,
  PARAGRAF_PENUTUP,
} from "./paragraphs";

function pickIndex(seed: string, count: number): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % count;
}

export function generateParagrafPembuka(
  form: Pick<FormData, "posisi" | "namaPerusahaan">,
  lang: Language,
  seed?: number
): string {
  const posisi = form.posisi || (lang === "id" ? "[Posisi]" : "[Position]");
  const perusahaan =
    form.namaPerusahaan || (lang === "id" ? "[Nama Perusahaan]" : "[Company Name]");

  const idx =
    seed !== undefined
      ? seed % OPENING_VARIANTS.length
      : pickIndex(posisi + perusahaan, OPENING_VARIANTS.length);

  return OPENING_VARIANTS[idx]({ posisi, perusahaan }, lang);
}

export function generateParagrafPengalaman(lang: Language): string {
  return PARAGRAF_PENGALAMAN[lang];
}

export function generateParagrafKreatif(lang: Language): string {
  return PARAGRAF_KREATIF[lang];
}

export function generateParagrafPenutup(lang: Language): string {
  return PARAGRAF_PENUTUP[lang];
}
