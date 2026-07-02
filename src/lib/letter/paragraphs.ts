import type { Language } from "@/types";

type OpeningInput = {
  posisi: string;
  perusahaan: string;
};

export const OPENING_VARIANTS: Array<
  (input: OpeningInput, lang: Language) => string
> = [
  ({ posisi, perusahaan }, lang) =>
    lang === "id"
      ? `Saya bermaksud mengajukan lamaran untuk posisi ${posisi} di ${perusahaan}. Posisi ini menarik bagi saya karena memberikan kesempatan untuk berkontribusi melalui pengalaman dan kemampuan yang telah saya kembangkan melalui berbagai pengalaman profesional.`
      : `I am writing to apply for the ${posisi} position at ${perusahaan}. This opportunity appeals to me because it offers the chance to contribute through the experience and skills I have developed across a range of professional roles.`,
];

export const PARAGRAF_PENGALAMAN: Record<Language, string> = {
  id: `Selama lebih dari 5 tahun, saya mengembangkan berbagai aplikasi web, mulai dari website, sistem informasi, hingga aplikasi yang terintegrasi dengan AI. Saya terbiasa terlibat dalam seluruh proses pengembangan, mulai dari analisis kebutuhan, perancangan solusi, implementasi, pengujian, hingga deployment. Saya dapat bekerja secara mandiri maupun berkolaborasi dengan tim, serta aktif berdiskusi untuk menghasilkan solusi yang efektif, mudah dipelihara, dan sesuai kebutuhan pengguna.`,

  en: `For more than 5 years, I've developed a wide range of web applications, from websites and information systems to AI integrated applications. I'm experienced in contributing throughout the entire development lifecycle, from requirements analysis and solution design to implementation, testing, and deployment. I work effectively both independently and as part of a team, actively collaborating to deliver practical, maintainable solutions that meet user needs.`,
};

export const PARAGRAF_KREATIF: Record<Language, string> = {
  id: `Selain pengembangan aplikasi, saya juga memiliki pengalaman di bidang desain grafis, editing video, fotografi, dan videografi. Kemampuan tersebut saya gunakan untuk mendukung berbagai kebutuhan, mulai dari pembuatan konten digital, media promosi, hingga materi percetakan. Pengalaman sebagai freelancer membuat saya terbiasa menangani proyek dari tahap konsultasi, memahami kebutuhan klien, hingga eksekusi, baik secara mandiri maupun berkolaborasi dengan tim ketika proyek memerlukan keahlian yang lebih luas.`,

  en: `Beyond software development, I also have experience in graphic design, video editing, photography, content production, print media, and digital marketing. As a freelancer, I'm accustomed to working directly with clients—from understanding project requirements and proposing solutions to coordinating delivery independently or with a team, depending on the project's scope and complexity.`,
};

export const PARAGRAF_PENUTUP: Record<Language, string> = {
  id: `Terima kasih atas waktu dan perhatian yang telah diberikan. Saya berharap dapat berkesempatan untuk berdiskusi lebih lanjut mengenai bagaimana pengalaman dan kemampuan saya dapat memberikan kontribusi bagi perusahaan. Sebagai bahan pertimbangan, saya melampirkan CV yang berisi informasi lebih lengkap mengenai latar belakang dan pengalaman saya.`,
  en: `Thank you for your time and consideration. I look forward to the opportunity to discuss how my experience and skills can contribute to your company. For your consideration, I have attached my CV, which provides more detailed information about my background and experience.`,
};

