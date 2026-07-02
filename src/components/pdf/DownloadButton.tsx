"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import type { FormData } from "@/types";
import { PERSONAL_DATA } from "@/constants/personal";

interface DownloadButtonProps {
  form: FormData;
  label?: string;
}

export default function DownloadButton({ form, label }: DownloadButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const [{ pdf }, { default: LetterPDF }, React] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/LetterPDF"),
        import("react"),
      ]);

      const element = React.createElement(LetterPDF, {
        form,
      }) as unknown as Parameters<typeof pdf>[0];
      const blob = await pdf(element).toBlob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const company = form.namaPerusahaan
        ? `-${form.namaPerusahaan.replace(/\s+/g, "_")}`
        : "";
      a.download = `Surat_Lamaran_${PERSONAL_DATA.nama.replace(
        /\s+/g,
        "_"
      )}${company}.pdf`;
      a.href = url;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl
        bg-blue-600 hover:bg-blue-700 active:bg-blue-800
        text-white font-semibold text-sm
        transition-all duration-200 shadow-md hover:shadow-lg
        disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span>Generating PDF…</span>
        </>
      ) : (
        <>
          <Download size={16} />
          <span>{label ?? "Download PDF"}</span>
        </>
      )}
    </button>
  );
}
