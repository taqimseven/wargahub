# WargaHub – Prototype v0.1

Web mobile-first React + Vite. Jalankan `npm install`, lalu `npm run dev`. Build: `npm run build`.

Mode warga dan pengurus dapat dipilih melalui tombol di header. Pengajuan surat, aspirasi, laporan, informasi, warga, profil, serta perubahan status merupakan interaksi demo yang disimpan di localStorage pada browser yang sama; data dapat direset melalui Profil.

Belum ada backend, autentikasi atau otorisasi produksi, penyimpan dokumen, pembayaran, notifikasi eksternal, dan CCTV terhubung. Jangan gunakan data pribadi sungguhan. Untuk rilisan berikutnya, pisahkan API/data dari komponen, implementasikan autentikasi dan RBAC server-side per RT/RW, database, audit log, validasi dan kebijakan retensi.

## Screenshot aplikasi

### Beranda warga – desktop

![Beranda desktop](docs/screenshots/01-beranda-desktop.png)

### Beranda warga – mobile

<img src="docs/screenshots/07-beranda-mobile.png" alt="Beranda warga pada smartphone" width="390">

### Dashboard pengurus

![Dashboard pengurus](docs/screenshots/06-dashboard-pengurus.png)

### Administrasi surat

![Administrasi](docs/screenshots/02-administrasi.png)

### Aspirasi warga

![Aspirasi](docs/screenshots/03-aspirasi.png)

### Keamanan lingkungan

![Keamanan](docs/screenshots/04-keamanan.png)

### Pantauan CCTV (simulasi, belum terhubung)

![CCTV](docs/screenshots/05-cctv.png)
