/* CampusAct - JavaScript, DOM, Event Handling, jQuery, dan AJAX */
"use strict";

const STORAGE_KEY = "campusact_registrations";
let activities = [];
let activeFilter = "Semua";

// AJAX: mengambil data kegiatan dari file JSON lokal menggunakan jQuery.
function loadActivities() {
  $.ajax({
    url: "data/kegiatan.json",
    method: "GET",
    dataType: "json",
    success: function (data) {
      activities = data;
      renderActivities();
      populateActivityOptions();
    },
    error: function () {
      $("#activityGrid").html('<div class="empty-state">Data kegiatan gagal dimuat. Jalankan project melalui Live Server atau server lokal.</div>');
      $("#resultCount").text("Data tidak tersedia");
    }
  });
}

function renderActivities() {
  const filtered = activeFilter === "Semua"
    ? activities
    : activities.filter(item => item.kategori === activeFilter);

  $("#resultCount").text(filtered.length + " kegiatan ditemukan");

  if (filtered.length === 0) {
    $("#activityGrid").html('<div class="empty-state">Belum ada kegiatan untuk kategori ini.</div>');
    return;
  }

  // Manipulasi DOM menggunakan jQuery .html() dan .append().
  $("#activityGrid").empty();
  filtered.forEach(item => {
    const card = $(`
      <article class="activity-card">
        <div class="card-art ${item.warna}">
          <span class="category-tag">${item.kategori}</span>
          <span class="art-emoji" aria-hidden="true">${item.ikon}</span>
        </div>
        <div class="card-content">
          <div class="card-meta"><span>◷ ${item.tanggal}</span><span>⌖ ${item.lokasi}</span></div>
          <h3>${escapeHTML(item.nama)}</h3>
          <p>${escapeHTML(item.deskripsi)}</p>
          <div class="card-footer"><span>Kuota: ${item.kuota} peserta</span><button type="button" class="choose-activity" data-id="${item.id}">Daftar ↗</button></div>
        </div>
      </article>
    `);
    $("#activityGrid").append(card);
  });
}

function populateActivityOptions() {
  const select = $("#kegiatanSelect");
  select.find("option:not(:first)").remove();
  activities.forEach(item => {
    select.append($("<option>", { value: item.id, text: item.nama + " — " + item.tanggal }));
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getRegistrations() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveRegistrations(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderParticipants() {
  const registrations = getRegistrations();
  const tbody = document.getElementById("participantTable");
  document.getElementById("participantTotal").textContent = registrations.length + " pendaftar";
  tbody.innerHTML = "";

  if (registrations.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-table">Belum ada peserta terdaftar.</td></tr>';
    return;
  }

  registrations.forEach(person => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHTML(person.nama)}</td>
      <td>${escapeHTML(person.nim)}</td>
      <td>${escapeHTML(person.kegiatanNama)}</td>
      <td>${escapeHTML(person.tanggalDaftar)}</td>
      <td><button class="delete-btn" data-id="${person.id}" type="button">Hapus</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function setError(field, message) {
  document.getElementById(field + "Error").textContent = message;
}

function clearErrors() {
  ["nama", "nim", "email", "prodi", "kegiatan", "persetujuan"].forEach(field => setError(field, ""));
}

function validateForm(data) {
  let valid = true;
  clearErrors();

  if (data.nama.trim().length < 3) { setError("nama", "Nama minimal 3 karakter."); valid = false; }
  if (!/^[0-9]{5,15}$/.test(data.nim.trim())) { setError("nim", "NIM harus berupa 5–15 angka."); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) { setError("email", "Masukkan alamat email yang valid."); valid = false; }
  if (data.prodi.trim().length < 2) { setError("prodi", "Program studi wajib diisi."); valid = false; }
  if (!data.kegiatan) { setError("kegiatan", "Silakan pilih kegiatan."); valid = false; }
  if (!data.persetujuan) { setError("persetujuan", "Persetujuan wajib dicentang."); valid = false; }

  const duplicate = getRegistrations().some(person => person.nim === data.nim.trim() && person.kegiatanId === data.kegiatan);
  if (duplicate) { setError("nim", "NIM ini sudah terdaftar pada kegiatan tersebut."); valid = false; }

  return valid;
}

$(document).ready(function () {
  loadActivities();
  renderParticipants();

  // Event Handling: filter kategori menggunakan delegated event.
  $("#filterTabs").on("click", ".filter-btn", function () {
    $(".filter-btn").removeClass("selected");
    $(this).addClass("selected");
    activeFilter = $(this).data("filter");
    renderActivities();
  });

  // jQuery effect dan manipulasi elemen.
  $("#activityGrid").on("click", ".choose-activity", function () {
    $("#kegiatanSelect").val(String($(this).data("id")));
    $("html, body").animate({ scrollTop: $("#pendaftaran").offset().top - 75 }, 500);
    $("#nama").trigger("focus");
    showToast("Kegiatan dipilih. Lengkapi formulir pendaftaran.");
  });

  // Validasi dan proses submit form.
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const data = {
      nama: $("#nama").val(),
      nim: $("#nim").val(),
      email: $("#email").val(),
      prodi: $("#prodi").val(),
      kegiatan: $("#kegiatanSelect").val(),
      alasan: $("#alasan").val(),
      persetujuan: $("#persetujuan").is(":checked")
    };

    if (!validateForm(data)) {
      $("#formMessage").removeClass("success").addClass("error").text("Periksa kembali data yang kamu masukkan.");
      showToast("Pendaftaran belum berhasil. Periksa formulir.");
      return;
    }

    const activity = activities.find(item => String(item.id) === String(data.kegiatan));
    const registrations = getRegistrations();
    registrations.push({
      id: Date.now(),
      nama: data.nama.trim(),
      nim: data.nim.trim(),
      email: data.email.trim(),
      prodi: data.prodi.trim(),
      kegiatanId: data.kegiatan,
      kegiatanNama: activity ? activity.nama : "Kegiatan",
      alasan: data.alasan.trim(),
      tanggalDaftar: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
    });
    saveRegistrations(registrations);
    renderParticipants();
    this.reset();
    $("#formMessage").removeClass("error").addClass("success").text("Pendaftaran berhasil disimpan. Sampai bertemu di kegiatan!");
    showToast("Berhasil! Pendaftaranmu sudah tercatat.");
  });

  // Hapus data peserta: konfirmasi sebelum mengubah localStorage.
  $("#participantTable").on("click", ".delete-btn", function () {
    const id = Number($(this).data("id"));
    if (!window.confirm("Yakin ingin menghapus data peserta ini?")) return;
    const updated = getRegistrations().filter(person => person.id !== id);
    saveRegistrations(updated);
    renderParticipants();
    showToast("Data peserta berhasil dihapus.");
  });

  // Event DOM untuk menu navigasi responsif.
  document.getElementById("menuToggle").addEventListener("click", function () {
    const links = document.getElementById("navLinks");
    const isOpen = links.classList.toggle("open");
    this.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("navLinks").classList.remove("open");
      document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    });
  });
});
