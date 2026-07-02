export interface PersonalData {
  nama: string;
  domisili: string;
  telepon: string;
  email: string;
  portfolio: string;
  portfolioLabel: string;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  pendidikan: string;
}

export type SumberLowongan =
  | "LinkedIn"
  | "Jobstreet"
  | "Website"
  | "Referensi"
  | "Lainnya";

export type Language = "id" | "en";

export type JenisLampiran = "cv" | "portfolio" | "sertifikat" | "transkrip";

export interface FormData {
  namaPerusahaan: string;
  alamatPerusahaan: string;
  kotaPerusahaan: string;
  provinsiPerusahaan: string;
  posisi: string;
  tanggalSurat: string;
  sumberLowongan: SumberLowongan;
  lampiran: JenisLampiran[];
  bahasa: Language;

  paragrafPembuka: string;
  paragrafPengalaman: string;
  paragrafKreatif: string;
  paragrafPenutup: string;
}

export interface LetterData {
  personal: PersonalData;
  form: FormData;
}
