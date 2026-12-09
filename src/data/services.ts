export type ServiceId =
  | 'software-documentation'
  | 'api-documentation'
  | 'sop-documentation';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  purpose: string;
  deliverables: string[];
  href: string;
}

export const services: ServiceItem[] = [
  {
    id: 'software-documentation',
    title: 'Software Documentation',
    purpose: 'Membantu pengguna dan tim internal memahami produk serta sistem perangkat lunak.',
    deliverables: [
      'User guide dan user manual',
      'Software dan technical specifications',
      'Dokumentasi fitur',
      'Alur proses dan diagram',
      'Artikel knowledge base dan FAQ',
      'Dokumentasi teknis internal',
    ],
    href: '/services/#software-documentation',
  },
  {
    id: 'api-documentation',
    title: 'API Documentation',
    purpose: 'Membantu developer memahami dan mengintegrasikan API dengan lebih cepat dan jelas.',
    deliverables: [
      'Referensi API (API reference)',
      'Dokumentasi endpoint',
      'Panduan autentikasi',
      'Contoh request dan response',
      'Referensi error dan status code',
      'Dokumentasi OpenAPI / Swagger bila sesuai',
    ],
    href: '/services/#api-documentation',
  },
  {
    id: 'sop-documentation',
    title: 'SOP & Process Documentation',
    purpose:
      'Membantu bisnis menjaga konsistensi pekerjaan operasional dan memudahkan transfer pengetahuan.',
    deliverables: [
      'Standard Operating Procedures (SOP)',
      'Instruksi kerja (work instructions)',
      'Dokumentasi proses bisnis',
      'Pemetaan proses (process mapping)',
      'Diagram alur kerja (workflow)',
      'Deskripsi peran dan tanggung jawab',
    ],
    href: '/services/#sop-documentation',
  },
];
