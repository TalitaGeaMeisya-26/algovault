/**
 * DATA JADWAL & TIMELINE KEGIATAN PROYEK
 * -------------------------------------------------------------------------
 * File ini menyimpan jadwal default kegiatan penelitian kelompok.
 * Anda dapat menambah, mengubah, atau menghapus jadwal secara langsung melalui
 * antarmuka website (disimpan otomatis di browser) lalu mengekspor ulang file
 * schedule.js ini untuk diunggah ke repository GitHub Pages.
 */

const DEFAULT_SCHEDULE = [
  {
    id: "sch-1",
    title: "Penentuan Topik & Studi Literatur Cuaca Antariksa",
    date: "2026-09-07",
    time: "09:00 - 11:30 WIB",
    status: "Completed",
    description: "Perumusan masalah penelitian mengenai hubungan solar flare, CME, dan badai geomagnetik serta kajian jurnal rujukan NASA dan NOAA."
  },
  {
    id: "sch-2",
    title: "Pengumpulan Dataset Aktivitas Matahari (NASA DONKI & SILSO)",
    date: "2026-09-18",
    time: "13:00 - 16:00 WIB",
    status: "Completed",
    description: "Akuisisi data bilangan sunspot harian, klasifikasi solar flare kelas M dan X, serta parameter kecepatan lontaran massa korona (CME)."
  },
  {
    id: "sch-3",
    title: "Ekstraksi Data Indeks Geomagnetik (Kp & Dst) dan IMF Bz",
    date: "2026-10-02",
    time: "10:00 - 14:00 WIB",
    status: "Completed",
    description: "Pengunduhan data deret waktu indeks Kp 3-jaman dari GFZ Potsdam serta parameter angin Matahari dari NOAA Space Weather Prediction Center."
  },
  {
    id: "sch-4",
    title: "Pengolahan Data & Analisis Korelasi Time-Lag",
    date: "2026-10-20",
    time: "13:30 - 17:00 WIB",
    status: "In Progress",
    description: "Pembersihan data deret waktu, sinkronisasi zona waktu UTC, dan perhitungan jeda waktu kedatangan CME terhadap puncak indeks Kp."
  },
  {
    id: "sch-5",
    title: "Pengembangan Website Proyek & Visualisasi Grafik Interaktif",
    date: "2026-11-08",
    time: "09:30 - 15:00 WIB",
    status: "In Progress",
    description: "Pembangunan halaman analisis interaktif berbasis Chart.js serta integrasi navigasi antara website profil kelompok dan website proyek utama."
  },
  {
    id: "sch-6",
    title: "Finalisasi Laporan Penelitian & Simulasi Presentasi Akhir",
    date: "2026-11-26",
    time: "10:00 - 12:30 WIB",
    status: "Upcoming",
    description: "Penyusunan kesimpulan ilmiah, pengujian seluruh tautan GitHub Pages, dan gladi bersih presentasi hasil penelitian kelompok."
  }
];
