export interface ProcessStage {
  step: number;
  title: string;
  description: string;
}

export const processStages: ProcessStage[] = [
  {
    step: 1,
    title: 'Discovery',
    description:
      'Memahami sistem, target pembaca, kebutuhan bisnis, serta tujuan dokumentasi yang ingin dicapai.',
  },
  {
    step: 2,
    title: 'Research & Structure',
    description:
      'Mengumpulkan informasi dari tim atau materi yang ada, lalu menyusun struktur dan kerangka dokumen.',
  },
  {
    step: 3,
    title: 'Writing & Review',
    description:
      'Menyusun draf konten, membuat diagram pendukung, dan memvalidasi akurasi teknis bersama tim klien.',
  },
  {
    step: 4,
    title: 'Delivery & Handover',
    description:
      'Menyerahkan dokumen final dalam format yang disepakati beserta file sumbernya.',
  },
];
