---
title: 'Referensi API: Autentikasi & Pembuatan Pengiriman (Shipment API)'
description: 'Contoh ilustratif dokumentasi API untuk layanan logistik fiktif (KirimCepat), mencakup autentikasi token, endpoint pembuatan pengiriman, dan kode error.'
service: 'api-documentation'
publishedDate: 2026-12-02
tags:
  - 'API Reference'
  - 'OpenAPI'
  - 'Concept Project'
draft: false
projectType: 'concept'
---

> **Catatan:** Ini adalah *Concept Project* (contoh ilustratif) untuk layanan fiktif **KirimCepat API**, disusun untuk menunjukkan struktur dokumentasi API RakitKata.

## Ringkasan Proyek

Dokumentasi ini membantu tim developer mitra mengintegrasikan pembuatan resi dan pelacakan pengiriman ke sistem e-commerce mereka dengan informasi autentikasi, skema payload, dan penanganan error yang konsisten.

## 1. Autentikasi

Seluruh permintaan ke KirimCepat API menggunakan **Bearer Token** pada header `Authorization`. Gunakan token *sandbox* selama tahap pengujian sebelum beralih ke lingkungan produksi.

```http
Authorization: Bearer kc_live_example_token_9f8a7b
Content-Type: application/json
```

## 2. Membuat Pengiriman Baru

Membuat data pengiriman dan menghasilkan nomor resi awal dengan status `pending_pickup`.

### Endpoint

```text
POST /v1/shipments
```

### Parameter Body

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `order_ref` | `string` | Ya | ID pesanan unik dari sistem mitra (maks. 64 karakter) |
| `service_code` | `string` | Ya | Kode layanan, misalnya `REG` atau `NEXT_DAY` |
| `recipient.name` | `string` | Ya | Nama lengkap penerima |
| `recipient.phone` | `string` | Ya | Nomor telepon aktif format `628...` |
| `weight_grams` | `integer` | Ya | Berat paket dalam gram (minimal `100`) |

### Contoh Request

```json
{
  "order_ref": "ORD-2026-8841",
  "service_code": "REG",
  "recipient": {
    "name": "Budi Santoso",
    "phone": "6281200001122"
  },
  "weight_grams": 1250
}
```

### Contoh Response (`201 Created`)

```json
{
  "id": "shp_01J9XK2M",
  "order_ref": "ORD-2026-8841",
  "tracking_number": "KC-8841-9021",
  "status": "pending_pickup",
  "created_at": "2026-12-02T09:15:00Z"
}
```

## 3. Penanganan Error Umum

| HTTP Status | Kode Error | Penyebab Umum | Tindakan Disarankan |
|---|---|---|---|
| `400` | `invalid_payload` | Field wajib kosong atau tipe data salah | Periksa detail pada array `errors[]` |
| `401` | `unauthorized` | Token tidak valid atau kedaluwarsa | Pastikan token sesuai lingkungan (*sandbox*/*live*) |
| `409` | `duplicate_order_ref` | `order_ref` sudah pernah dibuat | Gunakan ID unik atau ambil data pengiriman yang sudah ada |
| `429` | `rate_limit_exceeded` | Melebihi batas permintaan per menit | Terapkan *exponential backoff* sebelum mencoba ulang |
