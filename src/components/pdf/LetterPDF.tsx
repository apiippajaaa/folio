import {
  Document,
  Page,
  Text,
  View,
  Image,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import type { FormData } from "@/types";
import { PERSONAL_DATA } from "@/constants/personal";
import { formatLampiran, formatTanggal } from "@/lib/letter";

Font.register({
  family: "Tinos",
  fonts: [
    { src: "/fonts/Tinos-Regular.ttf", fontWeight: "normal" },
    { src: "/fonts/Tinos-Bold.ttf", fontWeight: "bold" },
    {
      src: "/fonts/Tinos-Italic.ttf",
      fontWeight: "normal",
      fontStyle: "italic",
    },
    {
      src: "/fonts/Tinos-BoldItalic.ttf",
      fontWeight: "bold",
      fontStyle: "italic",
    },
  ],
});

const s = StyleSheet.create({
  page: {
    fontFamily: "Tinos",
    fontSize: 10.5,
    lineHeight: 1.5,
    color: "#1e293b",
    paddingTop: 46,
    paddingBottom: 46,
    paddingHorizontal: 58,
  },
  headerName: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 2,
  },
  headerSub: {
    fontSize: 9.5,
    color: "#64748b",
    marginBottom: 1,
  },
  headerLinks: {
    flexDirection: "row",
    gap: 6,
    marginTop: 3,
  },
  link: {
    fontSize: 9.5,
    color: "#2563eb",
    textDecoration: "none",
  },
  linkSep: {
    fontSize: 9.5,
    color: "#94a3b8",
  },
  divider: {
    borderBottomWidth: 1.5,
    borderBottomColor: "#1e293b",
    marginBottom: 12,
    marginTop: 8,
  },
  alignRight: { textAlign: "right", marginBottom: 12 },
  bold: { fontWeight: "bold" },
  gray: { color: "#64748b" },
  paragraph: { marginBottom: 9, textAlign: "justify" },
  subject: { marginBottom: 12 },
  signatureBlock: {
    marginTop: 24,
    width: 160,
    alignSelf: "flex-end",
    alignItems: "center",
  },
  signatureImage: {
    height: 46,
    maxWidth: 124,
    objectFit: "contain",
    marginTop: 6,
    marginBottom: 4,
  },
  enclosure: {
    marginTop: 14,
    paddingTop: 8,
    borderTopWidth: 0.5,
    borderTopColor: "#cbd5e1",
    fontSize: 9.5,
    color: "#94a3b8",
  },
});

interface LetterPDFProps {
  form: FormData;
}

export default function LetterPDF({ form }: LetterPDFProps) {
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
    <Document
      title={`Surat Lamaran - ${p.nama} - ${form.namaPerusahaan || "Draft"}`}
      author={p.nama}
    >
      <Page size="A4" style={s.page}>
        {/* Sender Header */}
        <Text style={s.headerName}>{p.nama}</Text>
        <Text style={s.headerSub}>{p.domisili}</Text>
        <Text style={s.headerSub}>
          {p.telepon} | {p.email}
        </Text>
        <View style={s.headerLinks}>
          <Link src={p.portfolio} style={s.link}>
            Portfolio
          </Link>
          <Text style={s.linkSep}>·</Text>
          <Link src={p.github} style={s.link}>
            GitHub
          </Link>
          <Text style={s.linkSep}>·</Text>
          <Link src={p.linkedin} style={s.link}>
            LinkedIn
          </Link>
        </View>
        <View style={s.divider} />

        {/* Date */}
        <Text style={s.alignRight}>
          {kota}, {tanggal}
        </Text>

        {/* Recipient */}
        <View style={{ marginBottom: 12 }}>
          {isID ? (
            <>
              <Text style={s.bold}>Kepada Yth.</Text>
              <Text>HRD / Tim Rekrutmen</Text>
            </>
          ) : (
            <>
              <Text style={s.bold}>To:</Text>
              <Text>HR / Recruitment Team</Text>
            </>
          )}
          <Text style={s.bold}>
            {form.namaPerusahaan ||
              (isID ? "[Nama Perusahaan]" : "[Company Name]")}
          </Text>
          {alamatPerusahaan ? (
            <Text style={s.gray}>{alamatPerusahaan}</Text>
          ) : null}
        </View>

        {/* Subject */}
        <View style={s.subject}>
          <Text>
            <Text style={s.bold}>{isID ? "Perihal" : "Re"}: </Text>
            {isID ? "Lamaran Pekerjaan" : "Job Application"}
            {/* :{" "} {form.posisi || (isID ? "[Posisi]" : "[Position]")} */}
          </Text>
        </View>

        {/* Salutation */}
        <Text style={s.paragraph}>
          {isID ? "Dengan hormat," : "Dear Sir/Madam,"}
        </Text>

        {/* Body Paragraphs */}
        {form.paragrafPembuka ? (
          <Text style={s.paragraph}>{form.paragrafPembuka}</Text>
        ) : null}
        {form.paragrafPengalaman ? (
          <Text style={s.paragraph}>{form.paragrafPengalaman}</Text>
        ) : null}
        {form.paragrafKreatif ? (
          <Text style={s.paragraph}>{form.paragrafKreatif}</Text>
        ) : null}
        {form.paragrafPenutup ? (
          <Text style={s.paragraph}>{form.paragrafPenutup}</Text>
        ) : null}

        {/* Closing & Signature */}
        <View style={s.signatureBlock}>
          <Text>{isID ? "Hormat saya," : "Yours sincerely,"}</Text>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src="/ttd.png" style={s.signatureImage} />

          <Text style={s.bold}>{p.nama}</Text>
        </View>

        {/* Enclosure */}
        {/* {form.lampiran.length > 0 && (
          <Text style={s.enclosure}>
            {isID ? `Lampiran: ${lampiranText}` : `Enclosure: ${lampiranText}`}
          </Text>
        )} */}
      </Page>
    </Document>
  );
}
