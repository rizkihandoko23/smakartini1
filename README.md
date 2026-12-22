# Website SMA Kartini 1 Jakarta

Website multi-halaman berbasis HTML5, CSS3, dan Vanilla JavaScript.

## Menjalankan website

1. Ekstrak folder proyek.
2. Buka folder `SMA-KARTINI-WEBSITE` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau letakkan folder di `C:\laragon\www` lalu buka `http://localhost/SMA-KARTINI-WEBSITE/`.

## Struktur folder

```text
SMA-KARTINI-WEBSITE/
├── index.html
├── galeri.html
├── alamat.html
├── kontak.html
├── alumni.html
├── pendaftaran.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animation.css
├── js/
│   ├── main.js
│   ├── gallery.js
│   └── form.js
└── assets/
    ├── images/
    ├── icons/
    └── logo/
```

## Lokasi pengaturan penting

- **Warna, tipografi, komponen utama:** `css/style.css` pada bagian `:root`.
- **Tampilan tablet dan ponsel:** `css/responsive.css`.
- **Animasi dan transisi:** `css/animation.css`.
- **Navigasi, URL E-Learning, scroll, dan interaksi umum:** `js/main.js`.
- **Filter dan lightbox galeri:** `js/gallery.js`.
- **Validasi formulir simulasi:** `js/form.js`.
- **Logo:** `assets/logo/logo-kartini.svg`.
- **Foto:** ganti URL gambar atau tambahkan berkas ke `assets/images/`, lalu sesuaikan atribut `src` pada HTML.

## Mengubah URL E-Learning

Buka `js/main.js`, lalu ubah nilai konstanta `ELEARNING_URL` menjadi alamat E-Learning resmi sekolah.

## Catatan

Konten yang belum diverifikasi, seperti alamat, kontak, statistik, identitas kepala sekolah, agenda, dan informasi PPDB, masih berupa placeholder. Formulir belum terhubung ke backend sehingga data tidak disimpan secara permanen. Pastikan seluruh placeholder diperbarui sebelum website dipublikasikan.
