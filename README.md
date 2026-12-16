# xyroorynzz — Personal Portfolio

Website statis (HTML + CSS + Vanilla JS), siap deploy ke Vercel. **Semua konten diubah di `public/config.js`.**

## Struktur
```
.
├── public/               # output yang dideploy
│   ├── index.html
│   ├── config.js         # SATU-SATUNYA file untuk mengubah konten
│   ├── robots.txt
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/{images,icons}
├── vercel.json           # output dir, cache, security headers
├── package.json
└── README.md
```

## Jalankan lokal
```bash
npm run dev      # = npx serve public
```
atau `cd public && python3 -m http.server 8080`

## Deploy ke Vercel
**Via GitHub (disarankan)**
1. `git init && git add . && git commit -m "init"` lalu push ke GitHub.
2. vercel.com → Add New → Project → import repo.
3. Biarkan semua default (Framework: Other). `vercel.json` sudah mengatur `outputDirectory: public`. Klik Deploy.

**Via CLI**
```bash
npm i -g vercel
vercel --prod
```

## Mengubah isi (`public/config.js`)
- `personal` identitas · `social` link (kosong = tombol disembunyikan) · `theme` warna
- `display` tampil/sembunyikan section · `skills`, `projects`, `experience`, `achievements`, `services`, `testimonials` (`enabled: false` untuk menyembunyikan)
- Thumbnail project: taruh gambar di `public/assets/images/`, isi `thumbnail: "assets/images/nama.png"`. Kosong = thumbnail inisial otomatis.
- SEO: `website.seoTitle`, `seoDescription`, `websiteUrl`, `ogImage` (URL absolut).

> `config.js` bersifat publik. Jangan simpan token, API key, atau password.
