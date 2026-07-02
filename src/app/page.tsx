"use client";

import { useState } from "react";
import { FileText, Settings2, Eye } from "lucide-react";
import FormPanel from "@/components/form/FormPanel";
import LetterPreview from "@/components/preview/LetterPreview";
import DownloadButton from "@/components/pdf/DownloadButton";
import { useFormState } from "@/lib/useFormState";
import { PERSONAL_DATA } from "@/constants/personal";

type ActiveTab = "form" | "preview";

export default function Home() {
  const { form, setField, toggleLampiran, setLanguage, regenerateOpening } = useFormState();
  const [activeTab, setActiveTab] = useState<ActiveTab>("form");
  const isID = form.bahasa === "id";

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-slate-100">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
              <FileText size={14} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 leading-tight truncate">
                SuratLamaran.id
              </p>
              <p className="text-[10px] text-slate-400 leading-tight hidden sm:block">
                {PERSONAL_DATA.nama}
              </p>
            </div>
          </div>

          {/* Desktop download */}
          <div className="hidden md:block w-52">
            <DownloadButton form={form} label="Download PDF" />
          </div>
        </div>
      </header>

      {/* Mobile Tab Switch */}
      <div className="md:hidden sticky top-14 z-40 bg-white border-b border-slate-200 px-4 py-2">
        <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
          <button
            onClick={() => setActiveTab("form")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "form"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500"
            }`}
          >
            <Settings2 size={14} />
            {isID ? "Isi Form" : "Fill Form"}
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "preview"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500"
            }`}
          >
            <Eye size={14} />
            Preview
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="md:grid md:grid-cols-[1fr_1fr] lg:grid-cols-[480px_1fr] md:gap-6 lg:gap-8">
          {/* Form */}
          <div className={activeTab === "preview" ? "hidden md:block" : "block"}>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="mb-5">
                <h1 className="text-base font-bold text-slate-900">
                  {isID ? "Data Surat Lamaran" : "Application Letter Data"}
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isID
                    ? "Isi form di bawah, preview akan diperbarui otomatis"
                    : "Fill the form below, preview updates automatically"}
                </p>
              </div>
              <FormPanel
                form={form}
                setField={setField}
                toggleLampiran={toggleLampiran}
                setLanguage={setLanguage}
                regenerateOpening={regenerateOpening}
              />

              {/* Mobile download */}
              <div className="md:hidden mt-6">
                <DownloadButton form={form} label="Download PDF" />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div
            className={`${
              activeTab === "form" ? "hidden md:block" : "block"
            } mt-6 md:mt-0`}
          >
            <div className="md:sticky md:top-22 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-700">
                    {isID ? "Preview Surat" : "Letter Preview"}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {isID ? "Tampilan nyata surat Anda" : "Live letter preview"}
                  </p>
                </div>
                <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                  LIVE
                </span>
              </div>

              <div className="overflow-hidden rounded-xl">
                <LetterPreview form={form} />
              </div>

              <div className="md:hidden">
                <DownloadButton form={form} label="Download PDF" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 pb-8 text-center">
        <p className="text-xs text-slate-400">
          {isID ? "Dibuat oleh" : "Made by"}{" "}
          <span className="font-semibold text-slate-600">
            {PERSONAL_DATA.nama}
          </span>
        </p>
      </footer>
    </div>
  );
}
