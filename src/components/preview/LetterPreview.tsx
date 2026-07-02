"use client";

import type { FormData } from "@/types";
import { PERSONAL_DATA } from "@/constants/personal";
import { formatLampiran, formatTanggal } from "@/lib/letter";

interface LetterPreviewProps {
  form: FormData;
}

export default function LetterPreview({ form }: LetterPreviewProps) {
  const p = PERSONAL_DATA;
  const isID = form.bahasa === "id";
  const tanggal = formatTanggal(form.tanggalSurat, form.bahasa);
  const kota = form.kotaPerusahaan || (isID ? "[Kota]" : "[City]");
  const lampiranText = formatLampiran(form.lampiran, form.bahasa);

  const alamatPerusahaan = [
    form.alamatPerusahaan,
    form.kotaPerusahaan,
    form.provinsiPerusahaan,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      className="bg-white text-slate-800 text-[12.5px] leading-[1.7] p-9
        shadow-sm border border-slate-200 rounded-xl"
      style={{ fontFamily: "'Times New Roman', Times, serif" }}
    >
      {/* Header */}
      <div className="mb-5 pb-4 border-b border-slate-700">
        <p className="font-bold text-[14px] text-slate-900 tracking-tight">
          {p.nama}
        </p>
        <p className="text-slate-500 text-[11px] mt-0.5">{p.domisili}</p>
        <p className="text-slate-500 text-[11px]">
          {p.telepon} &nbsp;·&nbsp; {p.email}
        </p>
        <div className="flex gap-3 mt-1 text-[11px] text-slate-500">
          <a
            href={p.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Portfolio
          </a>
          <span>·</span>
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            GitHub
          </a>
          <span>·</span>
          <a
            href={p.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Date */}
      <div className="text-right mb-5">
        <p>
          {kota}, {tanggal || (isID ? "[Tanggal]" : "[Date]")}
        </p>
      </div>

      {/* Recipient */}
      <div className="mb-5">
        {isID ? (
          <>
            <p className="font-semibold">Kepada Yth.</p>
            <p>HRD / Tim Rekrutmen</p>
          </>
        ) : (
          <>
            <p className="font-semibold">To:</p>
            <p>HR / Recruitment Team</p>
          </>
        )}
        <p className="font-semibold">
          {form.namaPerusahaan ||
            (isID ? "[Nama Perusahaan]" : "[Company Name]")}
        </p>
        {alamatPerusahaan && (
          <p className="text-slate-500">{alamatPerusahaan}</p>
        )}
      </div>

      {/* Subject */}
      <div className="mb-5">
        <p>
          <span className="font-semibold">{isID ? "Perihal" : "Re"}: </span>
          {isID ? "Lamaran Pekerjaan" : "Job Application"}
          {/* :{" "} {form.posisi || (isID ? "[Posisi]" : "[Position]")} */}
        </p>
      </div>

      {/* Salutation */}
      <p className="mb-4">{isID ? "Dengan hormat," : "Dear Sir/Madam,"}</p>

      {/* Body Paragraphs */}
      {form.paragrafPembuka && (
        <p className="mb-4 text-justify">{form.paragrafPembuka}</p>
      )}
      {form.paragrafPengalaman && (
        <p className="mb-4 text-justify">{form.paragrafPengalaman}</p>
      )}
      {form.paragrafKreatif && (
        <p className="mb-4 text-justify">{form.paragrafKreatif}</p>
      )}
      {form.paragrafPenutup && (
        <p className="mb-4 text-justify">{form.paragrafPenutup}</p>
      )}

      {/* Closing */}
      <div className="mt-2 flex justify-end">
        <div className="flex flex-col items-center text-center w-48">
          <p>{isID ? "Hormat saya," : "Yours sincerely,"}</p>

          <div
            style={{ height: 56, width: "auto", maxWidth: 140 }}
            className="my-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ttd.png"
              alt="Signature"
              className="h-full w-auto object-contain"
            />
          </div>

          <p className="font-bold">{p.nama}</p>
        </div>
      </div>

      {/* Enclosure */}
      {/* {form.lampiran.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
          {isID ? `Lampiran: ${lampiranText}` : `Enclosure: ${lampiranText}`}
        </div>
      )} */}
    </div>
  );
}
