/**
 * GALERI DOKUMENTASI INTERAKTIF & LIGHTBOX
 * -------------------------------------------------------------------------
 * Mengelola tampilan dokumentasi kegiatan kelompok, filter kategori,
 * serta fitur perbesar gambar (lightbox modal) dengan navigasi keyboard.
 */

const GALLERY_ITEMS = [
  {
    id: "doc-1",
    category: "Diskusi Tim",
    title: "Diskusi Kelompok & Pemetaan Parameter Cuaca Antariksa",
    date: "07 September 2026",
    image: "assets/images/documentation/doc-1.svg",
    caption: "Pembagian peran tim dan penyusunan kerangka konseptual hubungan fenomena Matahari terhadap variasi geomagnetik Bumi."
  },
  {
    id: "doc-2",
    category: "Pengolahan Data",
    title: "Akuisisi Dataset Solar Flare & CME dari NASA DONKI / NOAA",
    date: "18 September 2026",
    image: "assets/images/documentation/doc-2.svg",
    caption: "Pengunduhan dan verifikasi katalog kejadian solar flare kelas M/X serta kecepatan lontaran massa korona (CME)."
  },
  {
    id: "doc-3",
    category: "Pengolahan Data",
    title: "Ekstraksi Rekaman Indeks Kp & Dst dari GFZ Potsdam",
    date: "02 Oktober 2026",
    image: "assets/images/documentation/doc-3.svg",
    caption: "Sinkronisasi data indeks geomagnetik global resolusi 3-jaman untuk mengidentifikasi onset dan puncak badai geomagnetik."
  },
  {
    id: "doc-4",
    category: "Pengolahan Data",
    title: "Analisis Korelasi Time-Series & Pengujian Time-Lag",
    date: "20 Oktober 2026",
    image: "assets/images/documentation/doc-4.svg",
    caption: "Pengolahan statistik jeda waktu antara erupsi Matahari dan respons gangguan medan magnet di magnetosfer Bumi."
  },
  {
    id: "doc-5",
    category: "Pengembangan Web",
    title: "Perancangan Antarmuka & Visualisasi Interaktif GitHub Pages",
    date: "08 November 2026",
    image: "assets/images/documentation/doc-5.svg",
    caption: "Implementasi desain astronomi modern, grafik interaktif Chart.js, dan struktur repository statis berbasis GitHub Pages."
  },
  {
    id: "doc-6",
    category: "Presentasi",
    title: "Simulasi Pemaparan Hasil Penelitian & Evaluasi Tim",
    date: "26 November 2026",
    image: "assets/images/documentation/doc-6.svg",
    caption: "Uji coba presentasi ilmiah kelompok dan pengecekan kelengkapan dokumentasi sebelum publikasi akhir."
  }
];

let currentGalleryFilter = "Semua";
let currentLightboxIndex = 0;

function renderGallery(filter = "Semua") {
  currentGalleryFilter = filter;
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  const filtered = filter === "Semua"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter);

  grid.innerHTML = filtered.map((item, idx) => `
    <article class="gallery-item" data-index="${idx}" tabindex="0" role="button" aria-label="Perbesar ${item.title}">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-zoom-icon"><i class="bi bi-arrows-fullscreen"></i></div>
      <div class="gallery-overlay">
        <span class="gallery-cat">${item.category} • ${item.date}</span>
        <h3 class="gallery-title">${item.title}</h3>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".gallery-item").forEach(card => {
    const openFn = () => {
      const idx = Number(card.dataset.index);
      openLightbox(filtered, idx);
    };
    card.addEventListener("click", openFn);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFn();
      }
    });
  });
}

function openLightbox(itemsList, index) {
  const modal = document.getElementById("lightbox-modal");
  if (!modal || !itemsList.length) return;
  currentLightboxIndex = index;
  window._activeLightboxList = itemsList;

  const item = itemsList[index];
  document.getElementById("lightbox-img").src = item.image;
  document.getElementById("lightbox-img").alt = item.title;
  document.getElementById("lightbox-cat").textContent = `${item.category} • ${item.date}`;
  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-caption").textContent = item.caption;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function stepLightbox(delta) {
  const list = window._activeLightboxList || GALLERY_ITEMS;
  const nextIdx = (currentLightboxIndex + delta + list.length) % list.length;
  openLightbox(list, nextIdx);
}

function initGallery() {
  renderGallery("Semua");

  document.querySelectorAll("[data-gallery-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.galleryFilter);
    });
  });

  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", e => {
    const modal = document.getElementById("lightbox-modal");
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}
