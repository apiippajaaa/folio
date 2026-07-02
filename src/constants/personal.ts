import type { JenisLampiran, PersonalData } from "@/types";

export const PERSONAL_DATA: PersonalData = {
  nama: "Nur Afif Misbahuddin",
  domisili: "Klaten, Jawa Tengah",
  telepon: "+62 856-0156-9136",
  email: "afifmisbahuddin7@gmail.com",
  pendidikan: "S1 Teknik Informatika, Universitas Widya Dharma Klaten",
  portfolio: "https://afif-portfolio-six.vercel.app",
  portfolioLabel: "afif-portfolio-six.vercel.app",
  github: "https://github.com/apiippajaaa",
  githubLabel: "github.com/apiippajaaa",
  linkedin: "https://linkedin.com/in/afifmisbahuddin",
  linkedinLabel: "linkedin.com/in/afifmisbahuddin",
};

export const SUMBER_LOWONGAN_OPTIONS = [
  "LinkedIn",
  "Jobstreet",
  "Website",
  "Referensi",
  "Lainnya",
] as const;

export const LAMPIRAN_OPTIONS: JenisLampiran[] = [
  "cv",
  "portfolio",
  "sertifikat",
  "transkrip",
];

export const LAMPIRAN_LABEL: Record<JenisLampiran, { id: string; en: string }> = {
  cv: { id: "CV", en: "CV" },
  portfolio: { id: "Portfolio", en: "Portfolio" },
  sertifikat: { id: "Sertifikat", en: "Certificates" },
  transkrip: { id: "Transkrip Nilai", en: "Academic Transcript" },
};
