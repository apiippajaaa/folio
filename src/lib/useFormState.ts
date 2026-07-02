"use client";

import { useReducer } from "react";
import type { FormData, JenisLampiran, Language, SumberLowongan } from "@/types";
import {
  getTodayString,
  generateParagrafPembuka,
  generateParagrafPengalaman,
  generateParagrafKreatif,
  generateParagrafPenutup,
} from "@/lib/letter";

// Types

type FormAction =
  | { type: "SET_FIELD"; field: keyof FormData; value: FormData[keyof FormData] }
  | { type: "TOGGLE_LAMPIRAN"; value: JenisLampiran }
  | { type: "SET_LANGUAGE"; value: Language }
  | { type: "REGENERATE_OPENING"; seed: number };

const OPENING_TRIGGER_FIELDS = new Set<keyof FormData>([
  "namaPerusahaan",
  "posisi",
]);

// Initial State
function createInitialState(): FormData {
  const lang: Language = "id";
  const base = {
    namaPerusahaan: "",
    alamatPerusahaan: "",
    kotaPerusahaan: "",
    provinsiPerusahaan: "",
    posisi: "Fullstack Developer",
    tanggalSurat: getTodayString(),
    sumberLowongan: "LinkedIn" as SumberLowongan,
    lampiran: ["cv", "portfolio"] as JenisLampiran[],
    bahasa: lang,
  };

  return {
    ...base,
    paragrafPembuka: generateParagrafPembuka(base, lang),
    paragrafPengalaman: generateParagrafPengalaman(lang),
    paragrafKreatif: generateParagrafKreatif(lang),
    paragrafPenutup: generateParagrafPenutup(lang),
  };
}

// Reducer 
function formReducer(state: FormData, action: FormAction): FormData {
  switch (action.type) {
    case "SET_FIELD": {
      const next = { ...state, [action.field]: action.value };

      if (OPENING_TRIGGER_FIELDS.has(action.field)) {
        return {
          ...next,
          paragrafPembuka: generateParagrafPembuka(next, next.bahasa),
        };
      }

      return next;
    }

    case "TOGGLE_LAMPIRAN": {
      const exists = state.lampiran.includes(action.value);
      const lampiran = exists
        ? state.lampiran.filter((item) => item !== action.value)
        : [...state.lampiran, action.value];
      return { ...state, lampiran };
    }

    case "SET_LANGUAGE": {
      const lang = action.value;
      return {
        ...state,
        bahasa: lang,
        paragrafPembuka: generateParagrafPembuka(state, lang),
        paragrafPengalaman: generateParagrafPengalaman(lang),
        paragrafKreatif: generateParagrafKreatif(lang),
        paragrafPenutup: generateParagrafPenutup(lang),
      };
    }

    case "REGENERATE_OPENING":
      return {
        ...state,
        paragrafPembuka: generateParagrafPembuka(state, state.bahasa, action.seed),
      };

    default:
      return state;
  }
}

// Hook
export function useFormState() {
  const [form, dispatch] = useReducer(formReducer, undefined, createInitialState);

  const setField = <K extends keyof FormData>(field: K, value: FormData[K]) =>
    dispatch({ type: "SET_FIELD", field, value });

  const toggleLampiran = (value: JenisLampiran) =>
    dispatch({ type: "TOGGLE_LAMPIRAN", value });

  const setLanguage = (lang: Language) =>
    dispatch({ type: "SET_LANGUAGE", value: lang });

  const regenerateOpening = () =>
    dispatch({
      type: "REGENERATE_OPENING",
      seed: Math.floor(Math.random() * 100),
    });

  return { form, setField, toggleLampiran, setLanguage, regenerateOpening };
}
