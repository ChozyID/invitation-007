# Wedding Invitation Template 007

Template undangan pernikahan digital Chozy ID. Gunakan **Use this template** di GitHub untuk membuat repo klien.

| | |
|---|---|
| Stack | Next.js (TypeScript, static export) |
| RSVP / ucapan | Tanpa RSVP / ucapan |
| Galeri | Ya (dengan lightbox) |
| Musik latar | Tidak |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di ./out
npm run lint
```

## Mengganti data klien

Semua teks & data undangan (nama, orang tua, tanggal, acara, lokasi, rekening, galeri, dll.) ada di **satu file**: `data/wedding.ts`. Komponen tidak perlu diubah.

Data mockup sama di semua template (Pria & Wanita, Sabtu 12 Juni 2027, Masjid Agung Jawa Tengah, Semarang), jadi isi file ini bisa disalin antar template.

- Nama tamu dibaca dari URL: `https://domain-klien.com/?invite=Budi+Santoso`. Tanpa parameter, tampil default `guest.fallbackName` ("Bapak/Ibu/Saudara/i").

## Aset

Semua aset ada di `public/` dan dirujuk dari file data:

```
public/
├── chozy.svg            # favicon
├── images/gallery/      # gallery-1.webp ... gallery-6.webp
└── images/...           # aset dekorasi khusus template ini
```

Kompres aset sebelum di-commit:

```bash
# foto → webp, lebar maks 800px
cwebp -q 80 -resize 800 0 foto.jpg -o public/images/gallery/gallery-1.webp
```

## Environment

Salin `.env.example` menjadi `.env.local` lalu isi nilainya. Di Vercel, isi di **Settings → Environment Variables**.

`NEXT_PUBLIC_SITE_URL` dipakai untuk metadata Open Graph (preview link di WhatsApp, dll).

## Deploy

1. Buat repo klien dari template ini.
2. Ubah `data/wedding.ts` dan ganti aset di `public/`.
3. Isi environment variables (lihat di atas).
4. Deploy ke Vercel. Hasil build berupa situs statis (`out/`).

