# Wedding Invitation Template 007

Template undangan pernikahan digital Chozy ID. Gunakan **Use this template** di GitHub untuk membuat repo klien.

| | |
|---|---|
| Tema | Horologi Tengah Malam — slate gelap, silver cahaya bulan & rose-gold |
| Stack | Next.js (TypeScript, static export) |
| RSVP / ucapan | — (tidak ada) |
| Galeri | Ya (grid 5 foto + lightbox) |
| Musik latar | Tidak |

## Menjalankan

```bash
nvm use          # Node 26 (lihat .nvmrc)
npm ci
npm run dev      # http://localhost:3000
npm run build    # hasil statis di ./out
npm run lint
```

## Mengganti data klien

Semua teks & data undangan ada di **satu file**: `data/wedding.ts`.

- Nama tamu dibaca dari URL: `https://domain-klien.com/?invite=Budi+Santoso`.

## Aset

```
public/
├── chozy.svg
└── images/
    ├── couple/          # groom.webp, bride.webp, couple.webp
    └── gallery/         # gallery-1.webp ... gallery-5.webp
```

## Environment

Salin `.env.example` menjadi `.env.local` lalu isi `NEXT_PUBLIC_SITE_URL`.

## Deploy

1. Buat repo klien dari template ini.
2. Ubah `data/wedding.ts` dan ganti aset di `public/`.
3. Deploy ke Cloudflare Pages (`out/`). Hubungkan subdomain `<nama-pasangan>.chozy.id` (domain sendiri = tambahan berbayar).
