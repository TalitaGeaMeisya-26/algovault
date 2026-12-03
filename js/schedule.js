/**
 * MANAJEMEN JADWAL & TIMELINE PROYEK INTERAKTIF
 * -------------------------------------------------------------------------
 * Mendukung:
 * - Menampilkan daftar jadwal dari data/schedule.js + localStorage
 * - Filter berdasarkan status (All, Completed, In Progress, Upcoming)
 * - Tambah, Edit, dan Hapus jadwal secara interaktif
 * - Export file `schedule.js` terbaru untuk diperbarui langsung di GitHub
 */

const SCHEDULE_STORAGE_KEY = "heliogeo_project_schedule_v1";
let scheduleData = [];
let currentStatusFilter = "All";

function loadSchedule() {
  try {
    const saved = localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        scheduleData = parsed;
        return;
      }
    }
  } catch (err) {
    console.warn("Gagal membaca localStorage jadwal:", err);
  }
  scheduleData = typeof DEFAULT_SCHEDULE !== "undefined" ? [...DEFAULT_SCHEDULE] : [];
}

function persistSchedule() {
  try {
    localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(scheduleData));
  } catch (err) {
    console.warn("Gagal menyimpan jadwal ke localStorage:", err);
  }
}

function formatIndoDate(isoDate) {
  if (!isoDate) return "-";
  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${Number(parts[2])} ${months[Number(parts[1]) - 1]} ${parts[0]}`;
}

function renderSchedule(filter = currentStatusFilter) {
  currentStatusFilter = filter;
  const container = document.getElementById("timeline-list");
  if (!container) return;

  const sorted = [...scheduleData].sort((a, b) => a.date.localeCompare(b.date));
  const filtered = filter === "All"
    ? sorted
    : sorted.filter(item => item.status === filter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="info-card">
        <p>Belum ada jadwal kegiatan untuk filter <strong>${filter}</strong>. Klik tombol <strong>+ Tambah Jadwal</strong> untuk menambahkan agenda baru.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const statusClass = `status-${item.status.replace(/\s+/g, "-")}`;
    return `
      <article class="timeline-card" data-id="${item.id}">
        <div class="timeline-top">
          <span class="timeline-datetime"><i class="bi bi-calendar-event"></i> ${formatIndoDate(item.date)} • ${item.time}</span>
          <span class="status-badge ${statusClass}">${item.status}</span>
        </div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.description}</p>
        <div class="timeline-card-footer">
          <button type="button" class="btn btn-outline btn-sm" onclick="openScheduleDetail('${item.id}')">
            <i class="bi bi-eye"></i> Detail
          </button>
          <button type="button" class="btn btn-outline btn-sm" onclick="openScheduleForm('${item.id}')">
            <i class="bi bi-pencil-square"></i> Ubah
          </button>
          <button type="button" class="btn btn-outline btn-sm" onclick="deleteScheduleItem('${item.id}')">
            <i class="bi bi-trash"></i> Hapus
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function openScheduleDetail(id) {
  const item = scheduleData.find(s => s.id === id);
  if (!item) return;
  const modal = document.getElementById("generic-modal");
  const body = document.getElementById("generic-modal-body");
  body.innerHTML = `
    <span class="section-tag"><i class="bi bi-clock-history"></i> DETAIL AGENDA PENELITIAN</span>
    <h2 style="font-family: var(--font-display); color: #fff; margin: 10px 0;">${item.title}</h2>
    <p style="font-family: var(--font-mono); color: var(--accent-cyan); font-size: 0.88rem; margin-bottom: 16px;">
      ${formatIndoDate(item.date)} | ${item.time} | Status: ${item.status}
    </p>
    <div class="modal-section-block">
      <h4>Deskripsi Kegiatan</h4>
      <p>${item.description}</p>
    </div>
  `;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openScheduleForm(editId = null) {
  const modal = document.getElementById("schedule-form-modal");
  const form = document.getElementById("schedule-form");
  const heading = document.getElementById("schedule-form-title");

  form.reset();
  document.getElementById("sch-id").value = "";

  if (editId) {
    const item = scheduleData.find(s => s.id === editId);
    if (item) {
      heading.textContent = "Ubah Jadwal Kegiatan";
      document.getElementById("sch-id").value = item.id;
      document.getElementById("sch-title").value = item.title;
      document.getElementById("sch-date").value = item.date;
      document.getElementById("sch-time").value = item.time;
      document.getElementById("sch-status").value = item.status;
      document.getElementById("sch-desc").value = item.description;
    }
  } else {
    heading.textContent = "Tambah Jadwal Kegiatan Baru";
  }

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function deleteScheduleItem(id) {
  const target = scheduleData.find(s => s.id === id);
  if (!target) return;
  if (!confirm(`Hapus jadwal "${target.title}"?`)) return;
  scheduleData = scheduleData.filter(s => s.id !== id);
  persistSchedule();
  renderSchedule();
}

function exportScheduleJSFile() {
  const content = `/**
 * DATA JADWAL & TIMELINE KEGIATAN PROYEK (DIEKSPOR DARI WEBSITE)
 * Ganti file data/schedule.js di repository GitHub Anda dengan file ini.
 */

const DEFAULT_SCHEDULE = ${JSON.stringify(scheduleData, null, 2)};
`;
  const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "schedule.js";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function resetScheduleToDefault() {
  if (!confirm("Kembalikan daftar jadwal ke data awal dari file data/schedule.js?")) return;
  localStorage.removeItem(SCHEDULE_STORAGE_KEY);
  scheduleData = typeof DEFAULT_SCHEDULE !== "undefined" ? [...DEFAULT_SCHEDULE] : [];
  renderSchedule();
}

function initSchedule() {
  loadSchedule();
  renderSchedule("All");

  document.querySelectorAll("[data-schedule-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-schedule-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSchedule(btn.dataset.scheduleFilter);
    });
  });

  const addBtn = document.getElementById("btn-add-schedule");
  if (addBtn) addBtn.addEventListener("click", () => openScheduleForm(null));

  const exportBtn = document.getElementById("btn-export-schedule");
  if (exportBtn) exportBtn.addEventListener("click", exportScheduleJSFile);

  const resetBtn = document.getElementById("btn-reset-schedule");
  if (resetBtn) resetBtn.addEventListener("click", resetScheduleToDefault);

  const form = document.getElementById("schedule-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const id = document.getElementById("sch-id").value;
      const entry = {
        id: id || `sch-${Date.now()}`,
        title: document.getElementById("sch-title").value.trim(),
        date: document.getElementById("sch-date").value,
        time: document.getElementById("sch-time").value.trim(),
        status: document.getElementById("sch-status").value,
        description: document.getElementById("sch-desc").value.trim()
      };

      if (id) {
        scheduleData = scheduleData.map(item => (item.id === id ? entry : item));
      } else {
        scheduleData.push(entry);
      }

      persistSchedule();
      renderSchedule();
      document.getElementById("schedule-form-modal").classList.remove("open");
      document.body.style.overflow = "";
    });
  }
}
