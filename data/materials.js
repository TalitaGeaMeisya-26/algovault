/**
 * DATA MATERI ILMIAH — SCIENTIFIC KNOWLEDGE / LEARNING CENTER
 * -------------------------------------------------------------------------
 * Berisi 9 topik utama fisika Matahari dan lingkungan geomagnetik Bumi.
 */

const SCIENTIFIC_MATERIALS = [
  {
    id: "solar-activity",
    number: "01",
    category: "Fenomena Matahari",
    title: "Solar Activity (Aktivitas Matahari)",
    subtitle: "Dinamika medan magnet dan variasi energi pada atmosfer Matahari",
    image: "assets/images/astronomy/solar-activity.svg",
    summary: "Aktivitas Matahari mencakup keseluruhan fenomena dinamis yang terjadi pada fotosfer, kromosfer, dan korona akibat perubahan medan magnet Matahari dalam siklus sekitar 11 tahun.",
    explanation: "Matahari bukanlah bola gas yang statis, melainkan bintang aktif yang memiliki medan magnet sangat kompleks dan terus berubah. Akibat rotasi diferensial Matahari—di mana bagian ekuator berotasi lebih cepat dibandingkan daerah kutub—garis-garis medan magnet terpelintir dan menyimpan energi magnetik dalam jumlah besar. Ketika energi tersebut dilepaskan, muncullah berbagai fenomena seperti bintik Matahari (sunspots), suar Matahari (solar flares), prominensa, dan lontaran massa korona (CME). Tingkat aktivitas ini berfluktuasi secara periodik dalam Siklus Matahari (Solar Cycle) berdurasi rata-rata 11 tahun.",
    keyConcepts: [
      "Siklus Matahari (Solar Cycle) berlangsung rata-rata 11 tahun dari fase minimum menuju fase maksimum.",
      "Rotasi diferensial Matahari memicu efek dinamo magnetik yang menghasilkan daerah aktif (Active Regions).",
      "Fluks radiasi ultraviolet ekstrem (EUV) dan sinar-X meningkat tajam saat aktivitas Matahari tinggi."
    ],
    researchRelation: "Menjadi fondasi utama penelitian kelompok untuk memetakan periode waktu pengamatan pada fase aktif Siklus Matahari ke-25 sebagai pemicu utama gangguan cuaca antariksa."
  },
  {
    id: "sunspots",
    number: "02",
    category: "Fenomena Matahari",
    title: "Sunspots (Bintik Matahari)",
    subtitle: "Area medan magnet kuat yang tampak lebih gelap pada fotosfer",
    image: "assets/images/astronomy/sunspots.svg",
    summary: "Sunspot adalah wilayah sementara pada fotosfer Matahari dengan konsentrasi medan magnet sangat kuat yang menghambat proses konveksi panas sehingga suhunya lebih rendah dari area sekitarnya.",
    explanation: "Bintik Matahari tampak gelap secara visual karena suhunya berkisar antara 3.500 K hingga 4.500 K, jauh lebih dingin dibandingkan permukaan fotosfer di sekitarnya yang bersuhu sekitar 5.778 K. Secara struktural, sunspot terdiri atas bagian inti gelap yang disebut umbra dan bagian tepi yang lebih terang bernama penumbra. Sunspot umumnya muncul berpasangan dengan polaritas magnetik berlawanan (utara dan selatan). Semakin kompleks konfigurasi magnetik kelompok sunspot (seperti kelas Beta-Gamma-Delta), semakin tinggi potensi terjadinya letusan energi besar.",
    keyConcepts: [
      "Bilangan Sunspot (International Sunspot Number / SSN) digunakan sebagai indikator standar tingkat aktivitas Matahari.",
      "Medan magnet di dalam umbra dapat mencapai kekuatan 2.000 hingga 4.000 Gauss.",
      "Kelompok sunspot dengan struktur magnetik kompleks berpeluang besar menghasilkan solar flare kelas M dan X."
    ],
    researchRelation: "Data bilangan sunspot harian digunakan dalam penelitian sebagai indikator awal untuk mengidentifikasi periode meningkatnya potensi badai geomagnetik."
  },
  {
    id: "solar-flares",
    number: "03",
    category: "Fenomena Matahari",
    title: "Solar Flares (Suar Matahari)",
    subtitle: "Ledakan radiasi elektromagnetik berenergi tinggi dari atmosfer Matahari",
    image: "assets/images/astronomy/solar-flares.svg",
    summary: "Solar flare adalah pelepasan tiba-tiba energi magnetik di atmosfer Matahari yang memancarkan radiasi elektromagnetik intens di seluruh spektrum, terutama sinar-X dan ultraviolet ekstrem.",
    explanation: "Solar flare terjadi akibat proses rekoneksi magnetik (magnetic reconnection), yaitu ketika garis-garis medan magnet yang saling bertentangan di atas kelompok sunspot putus dan tersambung kembali secara tiba-tiba. Energi yang dilepaskan setara dengan jutaan kali ledakan termonuklir dan mempercepat partikel bermuatan dalam hitungan menit. Berdasarkan puncak fluks sinar-X (1–8 Å) yang diukur satelit GOES, solar flare diklasifikasikan ke dalam lima kelas logaritmik: A, B, C, M, dan X, di mana setiap kenaikan kelas menunjukkan energi 10 kali lebih besar.",
    keyConcepts: [
      "Klasifikasi logaritmik flare: Kelas C (lemah), Kelas M (menengah), dan Kelas X (ekstrem).",
      "Radiasi elektromagnetik bergerak dengan kecepatan cahaya sehingga mencapai Bumi hanya dalam waktu ~8 menit.",
      "Memicu ionisasi mendadak pada lapisan ionosfer sisi siang Bumi yang menyebabkan gangguan komunikasi radio frekuensi tinggi (HF Radio Blackout)."
    ],
    researchRelation: "Katalog kejadian solar flare kelas M dan X menjadi variabel pemicu (trigger event) pertama yang dianalisis kelompok dalam studi kasus gangguan antariksa."
  },
  {
    id: "cme",
    number: "04",
    category: "Lingkungan Antariksa",
    title: "Coronal Mass Ejection (CME)",
    subtitle: "Lontaran miliaran ton plasma bermagnet dari korona ke ruang antarplanet",
    image: "assets/images/astronomy/cme.svg",
    summary: "CME adalah erupsi raksasa awan plasma bermuatan dan medan magnet yang terlontar dari korona Matahari ke ruang antarplanet dengan kecepatan ratusan hingga ribuan kilometer per detik.",
    explanation: "Berbeda dengan solar flare yang berupa pancaran radiasi elektromagnetik, Coronal Mass Ejection (CME) merupakan lontaran materi fisik berupa plasma (elektron dan proton) yang membawa medan magnet terperangkap (Interplanetary CME). Kecepatan CME bervariasi mulai dari sekitar 250 km/s hingga lebih dari 2.500 km/s. Apabila arah lontaran CME mengarah langsung ke Bumi (Earth-directed atau Halo CME), awan plasma tersebut akan menempuh perjalanan selama 15 jam hingga 4 hari sebelum menumbuk magnetosfer Bumi.",
    keyConcepts: [
      "Halo CME tampak mengelilingi piringan Matahari pada citra koronagraf SOHO/LASCO, menandakan arah lontaran menuju atau menjauhi Bumi.",
      "CME yang membawa medan magnet antarplanet (IMF) berarah selatan (Bz negatif) paling efektif memicu badai geomagnetik.",
      "Waktu tempuh CME menuju Bumi bergantung pada kecepatan awal dan interaksi dengan angin Matahari latar."
    ],
    researchRelation: "Parameter kecepatan dan sudut arah CME menjadi variabel utama untuk menghitung jeda waktu (time lag) antara erupsi Matahari dan lonjakan indeks geomagnetik Bumi."
  },
  {
    id: "solar-wind",
    number: "05",
    category: "Lingkungan Antariksa",
    title: "Solar Wind (Angin Matahari)",
    subtitle: "Aliran kontinu plasma bermuatan yang mengisi seluruh tata surya",
    image: "assets/images/astronomy/solar-wind.svg",
    summary: "Angin Matahari adalah aliran konstan partikel bermuatan (terutama proton dan elektron) yang terlepas dari korona Matahari yang sangat panas menuju ruang antarplanet.",
    explanation: "Karena suhu korona Matahari mencapai lebih dari satu juta Kelvin, gravitasi Matahari tidak mampu menahan sepenuhnya ekspansi termal plasma korona. Akibatnya, partikel bermuatan terus mengalir ke segala arah membentuk heliosfer. Angin Matahari terbagi menjadi aliran lambat (~300–400 km/s) dan aliran cepat (~500–800 km/s) yang berasal dari lubang korona (coronal holes). Aliran ini turut membawa medan magnet Matahari yang dikenal sebagai Interplanetary Magnetic Field (IMF).",
    keyConcepts: [
      "Parameter kunci angin Matahari meliputi kecepatan aliran (Vp), kerapatan proton (Np), dan komponen vertikal medan magnet (Bz).",
      "Tekanan dinamis angin Matahari menekan sisi siang magnetosfer Bumi dan memanjangkan sisi malamnya.",
      "Perubahan mendadak kecepatan dan kerapatan angin Matahari menandai tibanya gelombang kejut (shock wave) CME."
    ],
    researchRelation: "Data kecepatan angin Matahari dan orientasi komponen Bz dari satelit DSCOVR/ACE di titik Lagrange L1 digunakan untuk memverifikasi kedatangan gangguan Matahari sebelum mengenai Bumi."
  },
  {
    id: "magnetosphere",
    number: "06",
    category: "Lingkungan Antariksa",
    title: "Earth's Magnetosphere (Magnetosfer Bumi)",
    subtitle: "Perisai magnetik alami yang melindungi Bumi dari radiasi partikel kosmik",
    image: "assets/images/astronomy/magnetosphere.svg",
    summary: "Magnetosfer adalah wilayah di sekitar Bumi yang didominasi oleh medan magnet Bumi, berfungsi membelokkan sebagian besar partikel bermuatan dari angin Matahari.",
    explanation: "Medan magnet Bumi dihasilkan oleh pergerakan besi cair konduktif di inti luar Bumi (geodinamo). Ketika angin Matahari yang bergerak supersonik bertemu dengan medan magnet Bumi, terbentuk gelombang kejut busur (bow shock) di sisi siang pada jarak sekitar 10–12 jari-jari Bumi, sementara sisi malamnya tertarik memanjang membentuk ekor magnet (magnetotail). Melalui mekanisme rekoneksi magnetik di magnetopause, sebagian energi dan plasma dapat masuk ke dalam sistem magnetosfer.",
    keyConcepts: [
      "Magnetopause merupakan batas keseimbangan antara tekanan dinamis angin Matahari dan tekanan magnetik Bumi.",
      "Rekoneksi magnetik terjadi paling intens ketika medan magnet antarplanet (Bz) mengarah ke selatan (berlawanan dengan arah medan magnet Bumi di ekuator).",
      "Sabuk radiasi Van Allen memerangkap partikel berenergi tinggi di dalam magnetosfer."
    ],
    researchRelation: "Memahami mekanisme kopling magnetosfer menjelaskan mengapa tidak semua aktivitas Matahari menghasilkan badai geomagnetik dengan intensitas yang sama."
  },
  {
    id: "geomagnetic-storm",
    number: "07",
    category: "Dampak Geomagnetik",
    title: "Geomagnetic Storm (Badai Geomagnetik)",
    subtitle: "Gangguan besar sementara pada magnetosfer Bumi akibat transfer energi angin Matahari",
    image: "assets/images/astronomy/geomagnetic-storm.svg",
    summary: "Badai geomagnetik adalah gangguan signifikan pada medan magnet Bumi yang terjadi ketika pertukaran energi dari angin Matahari atau CME berlangsung sangat efisien ke dalam magnetosfer.",
    explanation: "Badai geomagnetik ditandai oleh penguatan arus cincin (ring current) yang mengalir mengelilingi Bumi pada ketinggian 2 hingga 9 jari-jari Bumi, sehingga menyebabkan penurunan drastis komponen horizontal medan magnet Bumi (terukur melalui indeks Dst negatif). NOAA mengklasifikasikan badai geomagnetik dari tingkat G1 (Minor) hingga G5 (Extreme). Pada tingkat kuat hingga ekstrem, badai geomagnetik dapat menginduksi arus listrik berlebih pada jaringan transmisi daya (GIC), mengganggu akurasi sinyal GPS/GNSS, serta meningkatkan hambatan atmosfer pada satelit orbit rendah (LEO).",
    keyConcepts: [
      "Terdiri atas tiga fase utama: Sudden Storm Commencement (SSC), Fase Utama (Main Phase), dan Fase Pemulihan (Recovery Phase).",
      "Skala NOAA G1–G5 memetakan potensi dampak teknis terhadap satelit, navigasi, dan jaringan listrik.",
      "Indeks Disturbance Storm Time (Dst) mengukur tingkat depresi medan magnet ekuatorial dalam satuan nanoTesla (nT)."
    ],
    researchRelation: "Merupakan variabel dampak utama (dependent phenomenon) yang dianalisis frekuensi, durasi, dan intensitasnya terhadap kejadian CME dan flare."
  },
  {
    id: "kp-index",
    number: "08",
    category: "Dampak Geomagnetik",
    title: "Kp Index (Indeks Kp)",
    subtitle: "Skala standar global untuk mengukur tingkat gangguan aktivitas geomagnetik",
    image: "assets/images/astronomy/kp-index.svg",
    summary: "Indeks Kp (Planetary K-index) adalah indikator kuasi-logaritmik berskala 0 hingga 9 yang merepresentasikan tingkat gangguan horizontal medan magnet Bumi dalam interval waktu setiap 3 jam.",
    explanation: "Indeks Kp dihitung dari rata-rata tertimbang indeks K lokal yang direkam oleh 13 observatorium geomagnetik standar yang tersebar di lintang menengah belahan Bumi utara dan selatan (dikelola oleh GFZ German Research Centre for Geosciences). Nilai Kp di bawah 4 menunjukkan kondisi geomagnetik tenang hingga tidak stabil, sedangkan nilai Kp ≥ 5 menandakan terjadinya badai geomagnetik (Kp 5 = G1, Kp 6 = G2, Kp 7 = G3, Kp 8 = G4, dan Kp 9 = G5).",
    keyConcepts: [
      "Memiliki resolusi waktu 3 jam (8 nilai per hari UTC) dengan skala 0 hingga 9 (termasuk sub-skala 0o, 0+, 1-, dst.).",
      "Kp = 5 merupakan ambang batas resmi dimulainya badai geomagnetik tingkat minor (G1).",
      "Sifatnya yang terstandarisasi secara global memudahkan komparasi deret waktu jangka panjang."
    ],
    researchRelation: "Indeks Kp digunakan sebagai parameter kuantitatif utama dalam grafik deret waktu dan uji korelasi dampak aktivitas Matahari pada proyek ini."
  },
  {
    id: "aurora",
    number: "09",
    category: "Dampak Geomagnetik",
    title: "Aurora (Aurora Borealis & Australis)",
    subtitle: "Fenomena pendaran cahaya atmosfer akibat presipitasi partikel bermuatan",
    image: "assets/images/astronomy/aurora.svg",
    summary: "Aurora adalah pancaran cahaya alami di langit lintang tinggi yang terbentuk ketika partikel bermuatan dari magnetosfer menumbuk molekul gas di atmosfer atas Bumi.",
    explanation: "Selama peningkatan aktivitas angin Matahari dan badai geomagnetik, elektron dan proton berenergi tinggi diarahkan sepanjang garis medan magnet Bumi menuju kawasan oval aurora di sekitar kutub utara (Aurora Borealis) dan kutub selatan (Aurora Australis). Pada ketinggian 100 hingga 300 km, partikel tersebut mengeksitasi atom oksigen dan molekul nitrogen. Ketika kembali ke tingkat energi dasar, atom-atom tersebut memancarkan foton cahaya khas: hijau kekuningan (oksigen pada ~100–150 km), merah tua (oksigen pada >200 km), serta biru atau ungu (nitrogen).",
    keyConcepts: [
      "Warna cahaya aurora ditentukan oleh jenis gas atmosfer yang tereksitasi dan ketinggian terjadinya tumbukan.",
      "Saat badai geomagnetik kuat (Kp ≥ 7), oval aurora meluas ke arah ekuator sehingga dapat diamati hingga lintang menengah.",
      "Merupakan manifestasi visual paling langsung dari interaksi kompleks antara Matahari dan magnetosfer Bumi."
    ],
    researchRelation: "Menjadi indikator fenomena fisis yang melengkapi pemahaman edukatif mengenai perluasan oval aurora saat indeks Kp meningkat tajam."
  }
];
