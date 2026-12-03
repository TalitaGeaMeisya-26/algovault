/**
 * DATA ANGGOTA KELOMPOK PENELITIAN
 * -------------------------------------------------------------------------
 * Panduan Penggantian Foto & Profil:
 * 1. Simpan foto anggota (format .jpg, .png, atau .webp) ke folder:
 *    assets/images/members/
 * 2. Ubah properti `photo` di bawah ini sesuai nama file foto tersebut,
 *    misalnya: "assets/images/members/anggota-1.jpg"
 * 3. Lengkapi nama lengkap, NIM, program studi, peran, dan deskripsi.
 */

const TEAM_MEMBERS = [
  {
    id: "member-1",
    name: "Nama Anggota Pertama (Placeholder)",
    nim: "1234567801",
    program: "S1 Fisika / Sains Atmosfer & Keplanetan",
    role: "Ketua Tim & Analis Aktivitas Matahari",
    photo: "assets/images/members/member-1.svg",
    bio: "Bertanggung jawab dalam koordinasi penelitian, kurasi dataset sunspot, solar flare, dan Coronal Mass Ejection (CME) dari observatorium NASA serta NOAA.",
    contributions: [
      "Koordinasi alur penelitian dan validasi hipotesis ilmiah",
      "Ekstraksi data katalog Solar Flare (GOES X-Ray) & CME (SOHO/LASCO)",
      "Penyusunan kajian teoretis dinamika atmosfer Matahari"
    ],
    email: "anggota1.heliogeo@example.ac.id",
    github: "https://github.com/"
  },
  {
    id: "member-2",
    name: "Nama Anggota Kedua (Placeholder)",
    nim: "1234567802",
    program: "S1 Fisika / Teknik Geofisika",
    role: "Analis Geomagnetik & Pemodelan Korelasi",
    photo: "assets/images/members/member-2.svg",
    bio: "Berfokus pada pengolahan data indeks geomagnetik global (Kp, Dst, dan komponen Bz IMF) serta analisis jeda waktu respons magnetosfer Bumi.",
    contributions: [
      "Pengumpulan data indeks Kp (GFZ Potsdam) dan komponen angin Matahari",
      "Analisis korelasi silang (time-lag) antara CME dan badai geomagnetik",
      "Interpretasi tingkat intensitas badai geomagnetik skala G1–G5"
    ],
    email: "anggota2.heliogeo@example.ac.id",
    github: "https://github.com/"
  },
  {
    id: "member-3",
    name: "Nama Anggota Ketiga (Placeholder)",
    nim: "1234567803",
    program: "S1 Informatika / Sains Data",
    role: "Pengembang Web & Visualisasi Data Ilmiah",
    photo: "assets/images/members/member-3.svg",
    bio: "Merancang arsitektur antarmuka website portofolio penelitian dan membangun modul visualisasi grafik interaktif berbasis web pada GitHub Pages.",
    contributions: [
      "Perancangan UI/UX dan pengembangan website profil kelompok",
      "Implementasi visualisasi deret waktu interaktif menggunakan Chart.js",
      "Integrasi dokumentasi ilmiah dan deployment GitHub Pages"
    ],
    email: "anggota3.heliogeo@example.ac.id",
    github: "https://github.com/"
  }
];
