# HELIOS-GEO Research Group — Portal Portofolio & Penelitian Cuaca Antariksa

Website statis berbasis **GitHub Pages** yang dirancang sebagai pusat informasi kelompok penelitian mahasiswa dengan topik:

> **"Analisis Aktivitas Matahari dan Dampaknya terhadap Aktivitas Geomagnetik Bumi"**

---

## Struktur Repository

```text
group-portfolio/
├── index.html                  # Halaman utama (Profil Kelompok & Pusat Informasi Penelitian)
├── project.html                # Halaman proyek interaktif (Dashboard Analisis Matahari & Kp)
├── README.md                   # Dokumentasi panduan penggunaan & deployment GitHub Pages
├── css/
│   └── style.css               # Stylesheet utama bertema astronomi & sains antariksa
├── js/
│   ├── main.js                 # Logika utama, rendering tim, materi, metodologi, & navigasi
│   ├── schedule.js             # Manajemen jadwal interaktif (Tambah/Ubah/Hapus/Export)
│   └── gallery.js              # Galeri dokumentasi kegiatan & lightbox modal
├── data/
│   ├── members.js              # Data 3 anggota kelompok (mudah disesuaikan)
│   ├── schedule.js             # Data linimasa kegiatan kelompok
│   └── materials.js            # 9 modul pembelajaran ilmiah cuaca antariksa
└── assets/
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── members/            # Tempat menyimpan foto anggota kelompok
        ├── project/            # Thumbnail preview website proyek
        ├── documentation/      # Foto dokumentasi kegiatan kelompok
        └── astronomy/          # Ilustrasi ilmiah untuk 9 topik pembelajaran
```

---

## Panduan Kustomisasi Cepat

1. **Mengganti Foto & Data Anggota Kelompok**
   - Masukkan foto anggota ke folder `assets/images/members/` (misalnya `anggota-1.jpg`).
   - Buka `data/members.js` dan ubah properti `photo`, `name`, `nim`, `program`, `role`, dan `bio`.

2. **Menghubungkan ke Repository Website Proyek Terpisah**
   - Secara default tombol **"VISIT PROJECT WEBSITE"** mengarah ke `project.html`.
   - Jika website proyek sudah di-deploy pada repository GitHub Pages terpisah, buka `js/main.js` baris ke-9 dan ubah:
     ```javascript
     const PROJECT_WEBSITE_URL = "https://username.github.io/nama-repo-proyek/";
     ```

3. **Mengelola Jadwal Kegiatan**
   - Anda dapat menambah, mengubah, atau menghapus jadwal langsung melalui tombol pada bagian **Jadwal** di website.
   - Klik tombol **"Export schedule.js"** untuk mengunduh file `schedule.js` terbaru, lalu timpa file `data/schedule.js` di repository GitHub Anda agar perubahan tersimpan permanen untuk semua pengunjung.

---

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `helios-geo-research`).
2. Unggah seluruh isi folder `group-portfolio/` ke branch `main`.
3. Buka menu **Settings → Pages** pada repository GitHub.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
5. Klik **Save** dan tunggu 1–2 menit hingga website aktif pada alamat `https://<username>.github.io/<nama-repo>/`.
