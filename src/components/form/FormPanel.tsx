"use client";

import type {
  FormData,
  JenisLampiran,
  Language,
  SumberLowongan,
} from "@/types";
import {
  LAMPIRAN_LABEL,
  LAMPIRAN_OPTIONS,
  SUMBER_LOWONGAN_OPTIONS,
} from "@/constants/personal";
import { Globe } from "lucide-react";

interface FormPanelProps {
  form: FormData;
  setField: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  toggleLampiran: (value: JenisLampiran) => void;
  setLanguage: (lang: Language) => void;
  regenerateOpening: () => void;
}

// Primitive Field Components

function Label({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
      {children}
      {required && <span className="text-rose-500 ml-1">*</span>}
    </label>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg
        text-slate-800 placeholder:text-slate-300
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        transition-all duration-150"
    />
  );
}

function Textarea({
  value,
  onChange,
  rows = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg
        text-slate-800 resize-y
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        transition-all duration-150"
    />
  );
}

function Select<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly T[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg
        text-slate-800
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        transition-all duration-150 appearance-none cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

function ChipToggle({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${
        active
          ? "bg-blue-600 border-blue-600 text-white"
          : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
      }`}
    >
      {children}
    </button>
  );
}

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 my-1">
      <div className="h-px flex-1 bg-slate-100" />
      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest whitespace-nowrap">
        {label}
      </span>
      <div className="h-px flex-1 bg-slate-100" />
    </div>
  );
}

// Main Form Panel

export default function FormPanel({
  form,
  setField,
  toggleLampiran,
  setLanguage,
  regenerateOpening,
}: FormPanelProps) {
  const isID = form.bahasa === "id";

  return (
    <div className="flex flex-col gap-5">
      {/* Language Toggle */}
      <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-100">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Globe size={15} />
          <span>{isID ? "Bahasa Surat" : "Letter Language"}</span>
        </div>
        <div className="flex bg-white rounded-lg border border-slate-200 p-0.5 gap-0.5">
          {(["id", "en"] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                form.bahasa === lang
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              {lang === "id" ? "ID" : "EN"}
            </button>
          ))}
        </div>
      </div>

      {/* Company Info */}
      <div className="flex flex-col gap-3">
        <SectionDivider label={isID ? "Data Perusahaan" : "Company Details"} />
        <div>
          <Label required>{isID ? "Nama Perusahaan" : "Company Name"}</Label>
          <Input
            value={form.namaPerusahaan}
            onChange={(v) => setField("namaPerusahaan", v)}
            placeholder={isID ? "PT. Contoh Indonesia" : "Example Corp"}
          />
        </div>
        <div>
          <Label>{isID ? "Alamat Perusahaan" : "Company Address"}</Label>
          <Input
            value={form.alamatPerusahaan}
            onChange={(v) => setField("alamatPerusahaan", v)}
            placeholder="Jl. Sudirman No. 1"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label required>{isID ? "Kota" : "City"}</Label>
            <Input
              value={form.kotaPerusahaan}
              onChange={(v) => setField("kotaPerusahaan", v)}
              placeholder="Jakarta"
            />
          </div>
          <div>
            <Label>{isID ? "Provinsi" : "Province/State"}</Label>
            <Input
              value={form.provinsiPerusahaan}
              onChange={(v) => setField("provinsiPerusahaan", v)}
              placeholder="DKI Jakarta"
            />
          </div>
        </div>
      </div>

      {/* Job Info */}
      <div className="flex flex-col gap-3">
        <SectionDivider
          label={isID ? "Detail Lamaran" : "Application Details"}
        />
        <div>
          <Label required>
            {isID ? "Posisi yang Dilamar" : "Position Applied"}
          </Label>
          <Input
            value={form.posisi}
            onChange={(v) => setField("posisi", v)}
            placeholder="Fullstack Developer"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>{isID ? "Tanggal Surat" : "Letter Date"}</Label>
            <Input
              type="date"
              value={form.tanggalSurat}
              onChange={(v) => setField("tanggalSurat", v)}
            />
          </div>
          <div>
            <Label>{isID ? "Sumber Lowongan" : "Job Source"}</Label>
            <Select<SumberLowongan>
              value={form.sumberLowongan}
              onChange={(v) => setField("sumberLowongan", v)}
              options={SUMBER_LOWONGAN_OPTIONS}
            />
          </div>
        </div>
        <div>
          <Label>{isID ? "Lampiran" : "Attachments"}</Label>
          <div className="flex flex-wrap gap-2 mt-1">
            {LAMPIRAN_OPTIONS.map((item) => (
              <ChipToggle
                key={item}
                active={form.lampiran.includes(item)}
                onClick={() => toggleLampiran(item)}
              >
                {LAMPIRAN_LABEL[item][form.bahasa]}
              </ChipToggle>
            ))}
          </div>
        </div>
      </div>

      {/* Letter Content */}
      <div className="flex flex-col gap-3">
        <SectionDivider label={isID ? "Isi Surat" : "Letter Content"} />

        {/* Opening */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <Label>{isID ? "Paragraf Pembuka" : "Opening Paragraph"}</Label>
            {/* <button
              onClick={regenerateOpening}
              title={isID ? "Coba variasi kalimat lain" : "Try another phrasing"}
              className="flex items-center gap-1 text-[10px] text-blue-500 hover:text-blue-700
                font-semibold transition-colors duration-150"
            >
              <RefreshCw size={10} />
              {isID ? "Coba variasi lain" : "Try another version"}
            </button> */}
          </div>
          <Textarea
            value={form.paragrafPembuka}
            onChange={(v) => setField("paragrafPembuka", v)}
            rows={3}
          />
        </div>

        {/* Experience */}
        <div>
          <Label>{isID ? "Pengalaman Teknis" : "Technical Experience"}</Label>
          <Textarea
            value={form.paragrafPengalaman}
            onChange={(v) => setField("paragrafPengalaman", v)}
            rows={4}
          />
        </div>

        {/* Creative & Collaboration */}
        <div>
          <Label>
            {isID
              ? "Kemampuan Kreatif & Kolaborasi"
              : "Creative & Collaboration"}
          </Label>
          <Textarea
            value={form.paragrafKreatif}
            onChange={(v) => setField("paragrafKreatif", v)}
            rows={4}
          />
        </div>

        {/* Closing */}
        <div>
          <Label>{isID ? "Paragraf Penutup" : "Closing Paragraph"}</Label>
          <Textarea
            value={form.paragrafPenutup}
            onChange={(v) => setField("paragrafPenutup", v)}
            rows={2}
          />
        </div>
      </div>
    </div>
  );
}
