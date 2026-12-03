/**
 * MAIN SCRIPT — HELIOS-GEO RESEARCH PORTFOLIO
 * -------------------------------------------------------------------------
 * Konfigurasi Utama:
 * Ganti nilai `PROJECT_WEBSITE_URL` di bawah ini dengan alamat GitHub Pages
 * website proyek terpisah apabila sudah dipublikasikan pada repository lain.
 * Secara default mengarah ke `project.html` yang sudah siap dijalankan.
 */
const PROJECT_WEBSITE_URL = "project.html";

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Studi Literatur",
    short: "Kajian teori fisika Matahari, CME, dan magnetosfer Bumi",
    description: "Mengkaji publikasi ilmiah, buku teks fisika antariksa, serta dokumentasi operasional NASA dan NOAA terkait mekanisme siklus Matahari ke-25, rekoneksi magnetik pada solar flare, propagasi CME, dan respons magnetosfer Bumi.",
    input: "Jurnal ilmiah space weather, dokumentasi GOES, SOHO/LASCO, dan GFZ Potsdam",
    output: "Kerangka konseptual & definisi parameter pengamatan penelitian"
  },
  {
    step: "02",
    title: "Pengumpulan Data Aktivitas Matahari",
    short: "Akuisisi data Sunspot, Solar Flare, dan CME",
    description: "Mengumpulkan data deret waktu bilangan sunspot harian (SILSO), daftar kejadian solar flare kelas M dan X (GOES X-Ray Flux), serta katalog Coronal Mass Ejection (kecepatan, lebar sudut, dan waktu erupsi) melalui basis data NASA DONKI dan NOAA SWPC.",
    input: "Database NASA DONKI, NOAA SWPC, dan WDC-SILSO",
    output: "Dataset terstruktur fenomena Matahari (UTC timestamp & magnitudo)"
  },
  {
    step: "03",
    title: "Pengumpulan Data Aktivitas Geomagnetik",
    short: "Ekstraksi indeks Kp, indeks Dst, dan parameter IMF Bz",
    description: "Mengambil data indeks geomagnetik global Kp (resolusi 3 jam) dari GFZ Potsdam, indeks Disturbance Storm Time (Dst) dari WDC Kyoto, serta data kecepatan angin Matahari dan komponen medan magnet antarplanet (Bz) di titik L1.",
    input: "Arsip indeks Kp (GFZ), Dst (WDC Kyoto), dan telemetri DSCOVR/ACE",
    output: "Dataset deret waktu kondisi magnetosfer dan tingkat badai (G1–G5)"
  },
  {
    step: "04",
    title: "Pengolahan dan Analisis Data",
    short: "Pembersihan data, normalisasi waktu, dan komparasi",
    description: "Melakukan penyelarasan zona waktu (UTC), penyaringan nilai hilang (missing values), pengelompokan intensitas kejadian berdasarkan ambang batas ilmiah, serta analisis deskriptif pola fluktuasi sebelum dan sesudah erupsi Matahari.",
    input: "Dataset mentah Matahari dan geomagnetik dalam rentang periode terpilih",
    output: "Tabel deret waktu tersinkronisasi dan ringkasan statistik kejadian"
  },
  {
    step: "05",
    title: "Identifikasi Hubungan Aktivitas Matahari dengan Geomagnetik Bumi",
    short: "Analisis korelasi dan jeda waktu (time lag) CME ke Bumi",
    description: "Menganalisis keterkaitan antara kemunculan flare kuat dan Halo CME dengan lonjakan indeks Kp ≥ 5, termasuk menghitung selisih waktu kedatangan awan plasma (umumnya 18–72 jam) serta pengaruh orientasi Bz negatif.",
    input: "Pasangan kejadian erupsi Matahari dan respons indeks Kp/Dst",
    output: "Pola korelasi empiris dan estimasi waktu tunda dampak geomagnetik"
  },
  {
    step: "06",
    title: "Visualisasi Hasil Analisis",
    short: "Penyajian grafik interaktif dan dashboard berbasis web",
    description: "Mentransformasikan hasil pengolahan data menjadi grafik deret waktu multi-sumbu, diagram perbandingan intensitas badai, serta antarmuka web edukatif yang mudah dieksplorasi oleh pengguna melalui GitHub Pages.",
    input: "Dataset terolah dan hasil analisis korelasi",
    output: "Website Proyek Interaktif & modul pembelajaran ilmiah"
  },
  {
    step: "07",
    title: "Penyusunan Kesimpulan",
    short: "Sintesis temuan ilmiah dan dokumentasi akhir kelompok",
    description: "Merumuskan kesimpulan komprehensif mengenai seberapa kuat pengaruh aktivitas Matahari terhadap variasi aktivitas geomagnetik Bumi beserta keterbatasan penelitian dan rekomendasi pengembangan lanjutan.",
    input: "Seluruh hasil visualisasi, tabel korelasi, dan kajian literatur",
    output: "Laporan ilmiah kelompok & publikasi portofolio penelitian"
  }
];

/* 1. Render Team Cards */
function renderTeamSection() {
  const grid = document.getElementById("team-grid");
  if (!grid || typeof TEAM_MEMBERS === "undefined") return;

  grid.innerHTML = TEAM_MEMBERS.map((m, index) => `
    <article class="team-card reveal">
      <div class="team-avatar-wrap">
        <img src="${m.photo}" alt="Foto ${m.name}" loading="lazy">
      </div>
      <span class="team-role-badge">${m.role}</span>
      <h3 class="team-name">${m.name}</h3>
      <p class="team-meta">NIM: ${m.nim} • ${m.program}</p>
      <p class="team-bio">${m.bio}</p>

      <button type="button" class="team-contrib-toggle" aria-expanded="false" data-target="contrib-${index}">
        <span><i class="bi bi-list-check"></i> Rincian Kontribusi</span>
        <i class="bi bi-chevron-down"></i>
      </button>
      <ul class="team-contrib-list" id="contrib-${index}">
        ${m.contributions.map(c => `<li>${c}</li>`).join("")}
      </ul>

      <div class="team-links">
        <a href="mailto:${m.email}" class="icon-btn" title="Email ${m.name}" aria-label="Email ${m.name}">
          <i class="bi bi-envelope"></i>
        </a>
        <a href="${m.github}" target="_blank" rel="noopener noreferrer" class="icon-btn" title="GitHub ${m.name}" aria-label="GitHub ${m.name}">
          <i class="bi bi-github"></i>
        </a>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".team-contrib-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      const isOpen = target.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.querySelector(".bi-chevron-down, .bi-chevron-up").className =
        isOpen ? "bi bi-chevron-up" : "bi bi-chevron-down";
    });
  });
}

/* 2. Render Scientific Knowledge / Learning Center */
let activeMaterialCategory = "Semua";
let activeMaterialSearch = "";
let activeMaterialModalIndex = 0;

function renderMaterials() {
  const grid = document.getElementById("materials-grid");
  if (!grid || typeof SCIENTIFIC_MATERIALS === "undefined") return;

  const filtered = SCIENTIFIC_MATERIALS.filter(item => {
    const matchCat = activeMaterialCategory === "Semua" || item.category === activeMaterialCategory;
    const q = activeMaterialSearch.toLowerCase();
    const matchQuery = !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.explanation.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="info-card" style="grid-column: 1 / -1; text-align: center;">
        <p>Tidak ditemukan materi ilmiah yang sesuai dengan kata kunci pencarian Anda.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const globalIdx = SCIENTIFIC_MATERIALS.findIndex(m => m.id === item.id);
    return `
      <article class="material-card" tabindex="0" role="button" data-material-index="${globalIdx}">
        <div class="material-thumb">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <span class="material-num">MODUL ${item.number}</span>
          <span class="material-cat">${item.category}</span>
        </div>
        <div class="material-body">
          <h3 class="material-title">${item.title}</h3>
          <p class="material-summary">${item.summary}</p>
          <span class="material-cta">Pelajari Materi Lengkap <i class="bi bi-arrow-right"></i></span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".material-card").forEach(card => {
    const openFn = () => openMaterialModal(Number(card.dataset.materialIndex));
    card.addEventListener("click", openFn);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFn();
      }
    });
  });
}

function openMaterialModal(index) {
  if (typeof SCIENTIFIC_MATERIALS === "undefined") return;
  activeMaterialModalIndex = (index + SCIENTIFIC_MATERIALS.length) % SCIENTIFIC_MATERIALS.length;
  const item = SCIENTIFIC_MATERIALS[activeMaterialModalIndex];

  const modal = document.getElementById("generic-modal");
  const body = document.getElementById("generic-modal-body");

  body.innerHTML = `
    <span class="section-tag">MODUL ${item.number} • ${item.category}</span>
    <h2 style="font-family: var(--font-display); color: #fff; margin-top: 10px;">${item.title}</h2>
    <p style="color: var(--accent-cyan); font-size: 0.92rem; margin-top: 4px;">${item.subtitle}</p>
    <img src="${item.image}" alt="${item.title}" class="modal-img">

    <div class="modal-section-block">
      <h4><i class="bi bi-journal-text"></i> Penjelasan Ilmiah</h4>
      <p>${item.explanation}</p>
    </div>

    <div class="modal-section-block">
      <h4><i class="bi bi-stars"></i> Konsep Penting</h4>
      <ul style="padding-left: 18px; color: var(--text-soft);">
        ${item.keyConcepts.map(k => `<li style="margin-bottom: 6px;">${k}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section-block">
      <h4><i class="bi bi-diagram-3"></i> Hubungan Materi dengan Penelitian Kelompok</h4>
      <p>${item.researchRelation}</p>
    </div>

    <div class="modal-nav-footer">
      <button type="button" class="btn btn-outline btn-sm" onclick="openMaterialModal(${activeMaterialModalIndex - 1})">
        <i class="bi bi-arrow-left"></i> Modul Sebelumnya
      </button>
      <button type="button" class="btn btn-primary btn-sm" onclick="openMaterialModal(${activeMaterialModalIndex + 1})">
        Modul Berikutnya <i class="bi bi-arrow-right"></i>
      </button>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

/* 3. Render Interactive Research Methodology */
function renderMethodology() {
  const stepsContainer = document.getElementById("method-steps");
  const detailPanel = document.getElementById("method-detail-panel");
  if (!stepsContainer || !detailPanel) return;

  function selectStep(idx) {
    const s = METHODOLOGY_STEPS[idx];
    stepsContainer.querySelectorAll(".method-step-btn").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });

    detailPanel.innerHTML = `
      <span class="section-tag">TAHAP ${s.step} DARI 07</span>
      <h3>${s.title}</h3>
      <p style="color: var(--text-soft);">${s.description}</p>
      <div class="method-meta-grid">
        <div class="method-meta-box">
          <span>SUMBER / INPUT DATA</span>
          <p>${s.input}</p>
        </div>
        <div class="method-meta-box">
          <span>LUARAN TAHAPAN</span>
          <p>${s.output}</p>
        </div>
      </div>
    `;
  }

  stepsContainer.innerHTML = METHODOLOGY_STEPS.map((s, idx) => `
    <button type="button" class="method-step-btn ${idx === 0 ? "active" : ""}" data-step-idx="${idx}">
      <span class="step-badge">${s.step}</span>
      <span class="step-btn-text">
        <strong>${s.title}</strong>
        <small>${s.short}</small>
      </span>
    </button>
  `).join("");

  stepsContainer.querySelectorAll(".method-step-btn").forEach(btn => {
    btn.addEventListener("click", () => selectStep(Number(btn.dataset.stepIdx)));
  });

  selectStep(0);
}

/* 4. Main Project Detail Modal & Link Binding */
function initMainProject() {
  document.querySelectorAll(".js-project-link").forEach(link => {
    link.setAttribute("href", PROJECT_WEBSITE_URL);
  });

  const detailBtn = document.getElementById("btn-project-details");
  if (detailBtn) {
    detailBtn.addEventListener("click", () => {
      const modal = document.getElementById("generic-modal");
      const body = document.getElementById("generic-modal-body");
      body.innerHTML = `
        <span class="section-tag"><i class="bi bi-cpu"></i> ARSITEKTUR WEBSITE PROYEK UTAMA</span>
        <h2 style="font-family: var(--font-display); color: #fff; margin: 10px 0;">
          HELIOS-GEO MONITOR: Platform Analisis Aktivitas Matahari &amp; Geomagnetik Bumi
        </h2>
        <p style="color: var(--text-soft);">
          Website proyek terpisah ini dirancang sebagai dashboard analitik interaktif yang menyajikan visualisasi data deret waktu fenomena Matahari dan respons geomagnetik Bumi secara komprehensif.
        </p>
        <div class="modal-section-block">
          <h4>Fitur Utama pada Website Proyek</h4>
          <ul style="padding-left: 18px; color: var(--text-soft);">
            <li style="margin-bottom: 6px;"><strong>Grafik Korelasi Interaktif (Chart.js):</strong> Perbandingan fluks sinar-X Solar Flare, Bilangan Sunspot, dan Indeks Kp planetary.</li>
            <li style="margin-bottom: 6px;"><strong>Simulasi Studi Kasus Badai Geomagnetik:</strong> Eksplorasi peristiwa badai G5 (Ekstrem), G3 (Kuat), dan kondisi tenang Matahari.</li>
            <li style="margin-bottom: 6px;"><strong>Kalkulator Estimasi Waktu Tiba CME:</strong> Menghitung perkiraan durasi perjalanan awan plasma CME dari Matahari menuju magnetosfer Bumi berdasarkan kecepatan (km/s).</li>
          </ul>
        </div>
        <div class="modal-nav-footer">
          <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">Target URL: ${PROJECT_WEBSITE_URL}</span>
          <a href="${PROJECT_WEBSITE_URL}" class="btn btn-cyan btn-sm">Buka Website Proyek Sekarang <i class="bi bi-box-arrow-up-right"></i></a>
        </div>
      `;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }
}

/* 5. Subtle Space Starfield & Solar Wind Particle Canvas */
function initSpaceCanvas() {
  const canvas = document.getElementById("space-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const stars = Array.from({ length: 85 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.5 + 0.3,
    vx: Math.random() * 0.14 + 0.03,
    alpha: Math.random() * 0.65 + 0.2
  }));

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180, 224, 255, ${s.alpha})`;
      ctx.fill();
      if (!prefersReduced) {
        s.x += s.vx;
        if (s.x > width) s.x = 0;
      }
    }
    if (!prefersReduced) requestAnimationFrame(draw);
  }
  draw();
}

/* 6. Navigation, Modals, Scroll Reveal & Utilities */
function initUIInteractions() {
  // Hide page loader smoothly
  const loader = document.getElementById("page-loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 350);
  }

  // Mobile Menu Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Dropdown toggle on click (especially mobile)
  document.querySelectorAll(".nav-dropdown > button").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      btn.parentElement.classList.toggle("open");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown.open").forEach(d => d.classList.remove("open"));
  });

  // Close mobile drawer when clicking a link
  document.querySelectorAll(".nav-menu a").forEach(a => {
    a.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("open");
    });
  });

  // Navbar scroll state & Back-to-top button
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 30);
    if (backToTop) backToTop.classList.toggle("visible", y > 450);
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Generic Modal Closing
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) {
        backdrop.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".modal-backdrop").classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
      document.body.style.overflow = "";
    }
  });

  // Learning Center Filter & Search
  document.querySelectorAll("[data-material-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-material-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeMaterialCategory = btn.dataset.materialFilter;
      renderMaterials();
    });
  });

  const searchInput = document.getElementById("material-search");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      activeMaterialSearch = e.target.value;
      renderMaterials();
    });
  }

  // Copy group email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.dataset.email;
      navigator.clipboard?.writeText(email);
      const original = copyEmailBtn.innerHTML;
      copyEmailBtn.innerHTML = `<i class="bi bi-check2"></i> Tersalin!`;
      setTimeout(() => { copyEmailBtn.innerHTML = original; }, 2000);
    });
  }

  // Intersection Observer for Reveal Animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initSpaceCanvas();
  renderTeamSection();
  renderMaterials();
  renderMethodology();
  initMainProject();
  if (typeof initGallery === "function") initGallery();
  if (typeof initSchedule === "function") initSchedule();
  initUIInteractions();
});
