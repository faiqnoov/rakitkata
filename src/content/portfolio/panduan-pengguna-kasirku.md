---
title: 'Panduan Pengguna: Pengelolaan Stok & Tutup Kasir Harian'
description: 'Contoh ilustratif user guide untuk aplikasi kasir fiktif (KasirKu) yang mencakup alur penyesuaian stok dan prosedur tutup kasir harian.'
service: 'software-documentation'
publishedDate: 2026-12-01
tags:
  - 'User Guide'
  - 'Software Documentation'
  - 'Concept Project'
draft: false
projectType: 'concept'
---

> **Catatan:** Ini adalah *Concept Project* (contoh ilustratif) untuk aplikasi fiktif **KasirKu**, disusun untuk menunjukkan struktur dan gaya penulisan user guide RakitKata.

## Ringkasan Proyek

Banyak aplikasi kasir memiliki fitur lengkap, tetapi staf operasional di lapangan sering kebingungan saat harus melakukan penyesuaian stok atau menutup shift kasir. Panduan ini dirancang agar staf kasir dan manajer toko dapat menyelesaikan tugas tersebut secara mandiri tanpa menebak-nebak urutan langkahnya.

## 1. Penyesuaian Stok Masuk

Gunakan fitur **Penyesuaian Stok** saat barang dari pemasok tiba dan jumlah fisik sudah diverifikasi.

### Prasyarat

- Anda masuk menggunakan akun dengan peran **Staf Gudang** atau **Manajer Toko**.
- Surat jalan atau catatan penerimaan barang sudah tersedia.

### Langkah-langkah

1. Buka menu **Inventaris &rarr; Penyesuaian Stok**.
2. Pilih **Tambah Penyesuaian**, lalu pilih kategori alasan **Barang Masuk**.
3. Cari SKU atau nama produk yang ingin diperbarui.
4. Masukkan **jumlah penambahan** sesuai hasil hitung fisik.
5. Isi kolom **Catatan Referensi** dengan nomor surat jalan (contoh: `SJ-2026-0412`).
6. Klik **Simpan Penyesuaian** untuk memperbarui saldo stok aktif.

> **Perhatian:** Penyesuaian stok yang sudah disimpan tidak dapat dihapus, tetapi dapat dikoreksi dengan membuat entri penyesuaian baru.

## 2. Prosedur Tutup Kasir Harian (End-of-Day)

Proses tutup kasir mencocokkan total transaksi sistem dengan uang tunai serta bukti pembayaran non-tunai di laci kasir.

| Tahap | Pelaku | Output yang Diharapkan |
|---|---|---|
| Hitung uang fisik laci kasir | Kasir | Catatan nominal tunai per pecahan |
| Rekap transaksi QRIS & kartu | Kasir | Total settlement dari mesin EDC/aplikasi |
| Input laporan tutup shift | Kasir | Status shift berubah menjadi **Closed** |
| Verifikasi selisih (jika ada) | Manajer Toko | Catatan persetujuan atau investigasi selisih |

### Penanganan Jika Terjadi Selisih

1. Periksa ulang apakah ada transaksi yang masih berstatus **Pending** atau belum tersinkronisasi.
2. Cek kembali struk pembatalan (*void*) atau pengembalian dana (*refund*) pada shift tersebut.
3. Jika selisih tetap ada, catat nominal dan alasannya pada kolom **Catatan Selisih** sebelum mengirim laporan ke Manajer Toko.
