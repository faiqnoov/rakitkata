export interface FaqItem {
  question: string;
  answer: string;
}

// NEEDS CONFIRMATION: owner copy review — Review answers below against final studio policies (D4, D10).
export const faqItems: FaqItem[] = [
  {
    question: 'Apa itu Technical Writing?',
    answer:
      'Technical writing adalah praktik menyusun informasi teknis atau operasional yang kompleks menjadi dokumen yang jelas, terstruktur, dan mudah digunakan oleh pembaca yang dituju—baik pengguna akhir, developer, maupun tim internal.',
  },
  {
    question: 'Apakah RakitKata menerima proyek dari startup atau bisnis kecil?',
    answer:
      'Ya. RakitKata bekerja dengan software house, startup dan perusahaan SaaS, tim IT internal, maupun UKM yang membutuhkan dokumentasi produk atau prosedur operasional yang rapi.',
  },
  {
    question: 'Bagaimana proses pengerjaan dokumentasi?',
    answer:
      'Pengerjaan mengikuti empat tahap: Discovery untuk memahami kebutuhan, Research & Structure untuk menyusun kerangka, Writing & Review untuk penulisan dan validasi teknis bersama tim Anda, serta Delivery & Handover untuk penyerahan format akhir.',
  },
  {
    question: 'Apakah dokumentasi bisa dibuat menggunakan Markdown atau Docs-as-Code?',
    answer:
      'Bisa, apabila format tersebut sesuai dengan alur kerja tim Anda. Selain Markdown atau pendekatan Docs-as-Code, format penyerahan dapat didiskusikan sesuai kebutuhan dan perangkat yang sudah digunakan di tim Anda.',
  },
  {
    // NEEDS CONFIRMATION: D10 — Add specific revision limits once service policy is defined.
    question: 'Bagaimana proses revisi?',
    answer:
      'Setiap draf melalui tahap tinjauan bersama klien untuk memastikan akurasi teknis dan kesesuaian bahasa sebelum finalisasi. Ruang lingkup dan mekanisme revisi disepakati di awal proyek.',
  },
  {
    // NEEDS CONFIRMATION: D4 — Update if standardized pricing is published later.
    question: 'Bagaimana cara mendapatkan estimasi harga?',
    answer:
      'Biaya menyesuaikan cakupan, kompleksitas materi, dan format dokumen yang dibutuhkan. Anda dapat mendiskusikan kebutuhan proyek terlebih dahulu melalui halaman kontak untuk mendapatkan estimasi yang sesuai.',
  },
];
