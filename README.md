# Manis Mini — Website Penjualan Brownies Mini

Website e-commerce statis untuk usaha brownies mini. Dibuat dengan HTML5, CSS3, dan Vanilla JavaScript (ES6+), tanpa framework, npm, atau proses build.

## Fitur

### Halaman publik (`index.html`)
- Landing page responsif dengan hero, cerita usaha, menu produk, keunggulan, contoh testimoni, kabar terbaru, dan footer.
- Menu produk dan kabar terbaru dibaca dari browser `localStorage`.
- Tombol pesan membuka WhatsApp dengan pesan yang sudah diisi.
- Navigasi mobile dan notifikasi sederhana.
- Ilustrasi produk dibuat menggunakan CSS, sehingga tidak memerlukan file gambar besar.

### Dashboard admin (`admin.html`)
- Login demonstrasi.
- CRUD produk: tambah, lihat, ubah, dan hapus.
- CRUD kabar / microblog: tambah, lihat, ubah, dan hapus.
- Data contoh tersedia otomatis dan disimpan di `localStorage`.
- Data admin tetap berada pada browser/perangkat yang sama.

**Akun demo**
- Username: `admin`
- Password: `manismini123`

> Penting: login ini hanya untuk demonstrasi. Ini bukan autentikasi aman untuk produksi. Data disimpan di browser dan dapat diubah melalui developer tools. Untuk toko sungguhan, gunakan backend, database, dan autentikasi server-side.

## Struktur proyek

```text
brownies-mini-store/
├── index.html
├── admin.html
├── css/
│   └── style.css
├── js/
│   ├── store.js
│   ├── main.js
│   └── admin.js
├── vercel.json
├── netlify.toml
├── .nojekyll
└── README.md
```

## Menjalankan secara lokal

1. Ekstrak ZIP.
2. Buka `index.html` langsung di browser, atau jalankan server statis dari folder proyek, misalnya:
   - VS Code: gunakan ekstensi Live Server.
   - Python: `python -m http.server 8000`, lalu buka `http://localhost:8000`.
3. Dashboard admin ada di `admin.html` atau tautan Admin pada footer.

Tidak ada `npm install` atau build command.

## Kustomisasi sebelum dipakai

1. **Nomor WhatsApp:** ganti nomor contoh `6280000000000` di `js/main.js` dan tautan WhatsApp pada `index.html` dengan nomor usaha (format internasional tanpa `+` atau spasi).
2. **Nama, harga, dan menu:** edit data awal `seedProducts` di `js/store.js`, atau ubah lewat dashboard admin.
3. **Kabar terbaru:** edit `seedPosts` di `js/store.js`, atau ubah lewat dashboard.
4. **Testimoni:** ganti contoh testimoni dengan ulasan pelanggan asli setelah memperoleh izin. Konten bawaan ditandai sebagai contoh.
5. **Warna dan tampilan:** sesuaikan variabel warna di bagian `:root` pada `css/style.css`.

Catatan: data yang diubah dari dashboard disimpan pada `localStorage` browser admin. Pengunjung dari perangkat lain tidak otomatis menerima perubahan. Untuk sinkronisasi toko sungguhan, hubungkan website ke backend/database.

## Deploy ke Vercel

1. Buat repository GitHub dan unggah seluruh isi folder proyek.
2. Masuk ke [Vercel](https://vercel.com/) dan pilih **Add New → Project**.
3. Impor repository tersebut.
4. Biarkan Framework Preset sebagai **Other**.
5. Kosongkan Build Command, gunakan root sebagai Output Directory (atau biarkan konfigurasi statis otomatis).
6. Klik **Deploy**. `vercel.json` sudah disertakan.

## Deploy ke Netlify

1. Masuk ke [Netlify](https://www.netlify.com/).
2. Pilih **Add new site → Import an existing project** lalu hubungkan repository GitHub; atau drag & drop folder proyek yang sudah diekstrak ke area deploy manual.
3. Untuk deploy dari Git, gunakan Build command kosong dan Publish directory `.`.
4. Klik **Deploy site**. `netlify.toml` berisi publish directory dan header keamanan dasar.

## Deploy ke GitHub Pages

1. Buat repository GitHub, lalu unggah semua file dan folder proyek (termasuk `.nojekyll`).
2. Buka repository → **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
5. Tunggu proses publikasi. URL website akan tampil di halaman Pages.

Semua asset menggunakan path relatif (`css/...`, `js/...`) agar dapat berjalan di GitHub Pages pada alamat project site `username.github.io/nama-repo/`.

## Catatan teknis

- Three.js/WebGPU tidak dimuat karena desain menggunakan ilustrasi CSS ringan; ini menghindari beban dependency dan tetap memenuhi kebutuhan fallback lintas perangkat.
- Menghormati `prefers-reduced-motion`.
- Gunakan HTTPS saat deployment.
- Header keamanan pada Netlify/Vercel sebaiknya ditinjau kembali sesuai kebutuhan integrasi produksi.
