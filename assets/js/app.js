/* FixForge Demo app — vanilla JS, localStorage only, no network calls. */
(function () {
  "use strict";
  var D = window.FIXFORGE;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var icon = function (name) { return '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
  var deviceById = {};
  D.DEVICES.forEach(function (d) { deviceById[d.id] = d; });
  var serviceById = {};
  D.SERVICES.forEach(function (s) { serviceById[s.id] = s; });

  function fmtIDR(n) {
    if (n >= 1000000) {
      var jt = (n / 1000000).toFixed(1).replace(/\.0$/, "").replace(".", ",");
      return "Rp" + jt + " jt";
    }
    return "Rp" + Math.round(n / 1000) + " rb";
  }
  function priceRange(min, max) { return fmtIDR(min) + " – " + fmtIDR(max); }
  function urgencyBadge(u) {
    var cls = u === "Darurat" || u === "Tinggi" ? "badge-danger" : u === "Sedang" ? "badge-warn" : "badge-ok";
    return '<span class="badge ' + cls + '">Urgensi: ' + esc(u) + "</span>";
  }
  function difficultyBadge(d) {
    var cls = d === "Mudah" ? "badge-ok" : d === "Sedang" ? "badge-warn" : "badge-danger";
    return '<span class="badge ' + cls + '">' + esc(d) + "</span>";
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = $("navToggle"), mainNav = $("mainNav");
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  });
  mainNav.addEventListener("click", function (e) {
    if (e.target.closest("a")) { mainNav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Hero stats (real counts from demo catalog) ---------- */
  $("heroStats").innerHTML = [
    [D.DEVICES.length, "Kategori perangkat"],
    [D.SERVICES.length, "Layanan di katalog"],
    [D.GUIDES.length, "Panduan service DIY"],
    [D.DIAGNOSES.length, "Skenario cek kerusakan"]
  ].map(function (s) { return '<div class="stat"><strong>' + s[0] + "</strong><span>" + s[1] + "</span></div>"; }).join("");

  /* ---------- Devices ---------- */
  $("deviceGrid").innerHTML = D.DEVICES.map(function (d) {
    var count = D.SERVICES.filter(function (s) { return s.device === d.id; }).length;
    return '<button type="button" class="device-card" data-device="' + d.id + '" aria-label="Lihat layanan ' + esc(d.name) + '">' +
      '<span class="d-icon">' + icon(d.icon) + "</span><h3>" + esc(d.name) + "</h3><p>" + esc(d.tagline) + "</p>" +
      "<small>" + esc(d.examples) + " · " + count + " layanan</small></button>";
  }).join("");
  $("deviceGrid").addEventListener("click", function (e) {
    var card = e.target.closest("[data-device]");
    if (!card) return;
    $("serviceDevice").value = card.dataset.device;
    renderServices();
    $("layanan").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- Select helpers ---------- */
  function fillDeviceSelect(el, includeAll) {
    el.innerHTML = (includeAll ? '<option value="">Semua perangkat</option>' : "") +
      D.DEVICES.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + "</option>"; }).join("");
  }
  fillDeviceSelect($("serviceDevice"), true);
  fillDeviceSelect($("guideDevice"), true);
  fillDeviceSelect($("checkerDevice"), false);
  fillDeviceSelect($("bkDevice"), false);
  $("serviceCategory").innerHTML = D.CATEGORIES.map(function (c) {
    return '<option value="' + (c === "Semua" ? "" : esc(c)) + '">' + (c === "Semua" ? "Semua kategori" : esc(c)) + "</option>";
  }).join("");

  /* ---------- Services ---------- */
  function renderServices() {
    var q = $("serviceSearch").value.trim().toLowerCase();
    var dev = $("serviceDevice").value, cat = $("serviceCategory").value;
    var list = D.SERVICES.filter(function (s) {
      if (dev && s.device !== dev) return false;
      if (cat && s.category !== cat) return false;
      if (q && (s.name + " " + s.desc + " " + s.category + " " + deviceById[s.device].name).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $("serviceCount").textContent = "Menampilkan " + list.length + " dari " + D.SERVICES.length + " layanan (harga contoh).";
    $("serviceEmpty").hidden = list.length > 0;
    $("serviceGrid").innerHTML = list.map(function (s) {
      var d = deviceById[s.device];
      return '<article class="service-card"><div class="card-top">' +
        '<span class="card-device">' + icon(d.icon) + esc(d.name) + "</span>" +
        '<span class="badge badge-neutral">' + esc(s.category) + "</span></div>" +
        "<h3>" + esc(s.name) + "</h3><p>" + esc(s.desc) + "</p>" +
        (s.notes ? '<div class="card-note">' + esc(s.notes) + "</div>" : "") +
        '<div class="price-row"><div class="price"><small>Estimasi contoh</small>' + priceRange(s.priceMin, s.priceMax) + "</div>" +
        '<span class="duration">' + icon("clock") + esc(s.duration) + "</span></div>" +
        '<button type="button" class="btn btn-ghost" data-book-service="' + s.id + '">Booking layanan ini</button></article>';
    }).join("");
  }
  ["serviceSearch", "serviceDevice", "serviceCategory"].forEach(function (id) {
    $(id).addEventListener("input", renderServices);
    $(id).addEventListener("change", renderServices);
  });
  $("serviceGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-book-service]");
    if (!btn) return;
    var s = serviceById[btn.dataset.bookService];
    prefillBooking({ device: s.device, service: s.name, description: "Estimasi contoh di katalog: " + priceRange(s.priceMin, s.priceMax) + ", durasi " + s.duration + "." });
  });
  renderServices();

  /* ---------- Damage checker ---------- */
  function fillSymptoms() {
    var dev = $("checkerDevice").value;
    var list = D.DIAGNOSES.filter(function (x) { return x.device === dev; });
    $("checkerSymptom").innerHTML = list.map(function (x, i) {
      return '<option value="' + i + '">' + esc(x.symptom) + "</option>";
    }).join("");
  }
  $("checkerDevice").addEventListener("change", fillSymptoms);
  fillSymptoms();

  $("checkerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var dev = $("checkerDevice").value;
    var list = D.DIAGNOSES.filter(function (x) { return x.device === dev; });
    var diag = list[Number($("checkerSymptom").value)];
    if (!diag) return;
    var svc = serviceById[diag.serviceId];
    $("checkerResult").innerHTML =
      '<div class="diag-result"><div class="card-top"><span class="card-device">' + icon(deviceById[dev].icon) + esc(deviceById[dev].name) + "</span>" + urgencyBadge(diag.urgency) + "</div>" +
      "<h3>" + esc(diag.symptom) + "</h3>" +
      '<div class="diag-summary">' +
      "<div><small>Estimasi contoh</small><strong>" + priceRange(diag.priceMin, diag.priceMax) + "</strong></div>" +
      "<div><small>Perkiraan waktu</small><strong>" + esc(diag.duration) + "</strong></div>" +
      "<div><small>Layanan terkait</small><strong>" + esc(svc ? svc.name : "-") + "</strong></div></div>" +
      '<div class="diag-cols"><div><h4>Kemungkinan penyebab</h4><ul>' +
      diag.causes.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>" +
      "<div><h4>Cek aman yang bisa kamu lakukan</h4><ul>" +
      diag.safeChecks.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div></div>" +
      '<div class="redflags"><h4>' + icon("alert") + "Berhenti &amp; cari bantuan bila:</h4><ul>" +
      diag.redFlags.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>" +
      '<button type="button" class="btn btn-primary" id="checkerBookBtn">Booking dengan gejala ini ' + icon("arrow") + "</button>" +
      '<p class="form-hint">Estimasi contoh untuk demo. Harga nyata setelah diagnosis unit.</p></div>';
    $("checkerBookBtn").addEventListener("click", function () {
      prefillBooking({
        device: dev,
        service: (svc ? svc.name : "Diagnosis") + " — " + diag.symptom,
        description: "Hasil cek kerusakan (demo): kemungkinan " + diag.causes.join("; ") +
          ". Estimasi contoh " + priceRange(diag.priceMin, diag.priceMax) + "."
      });
    });
  });

  /* ---------- Guides ---------- */
  var PROGRESS_KEY = "fixforge_guide_progress";
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveProgress(p) { try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch (e) {} }

  function renderGuides() {
    var q = $("guideSearch").value.trim().toLowerCase();
    var dev = $("guideDevice").value, diff = $("guideDifficulty").value;
    var progress = loadProgress();
    var list = D.GUIDES.filter(function (g) {
      if (dev && g.device !== dev) return false;
      if (diff && g.difficulty !== diff) return false;
      if (q && (g.title + " " + g.summary + " " + deviceById[g.device].name).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $("guideCount").textContent = "Menampilkan " + list.length + " dari " + D.GUIDES.length + " panduan.";
    $("guideEmpty").hidden = list.length > 0;
    $("guideGrid").innerHTML = list.map(function (g) {
      var done = (progress[g.id] || []).length;
      var pct = g.steps.length ? Math.round(done / g.steps.length * 100) : 0;
      return '<article class="guide-card"><div class="card-top">' +
        '<span class="card-device">' + icon(deviceById[g.device].icon) + esc(deviceById[g.device].name) + "</span>" +
        difficultyBadge(g.difficulty) + "</div>" +
        "<h3>" + esc(g.title) + "</h3><p>" + esc(g.summary) + "</p>" +
        '<div class="guide-meta"><span class="duration">' + icon("clock") + esc(g.time) + "</span>" +
        '<span class="duration">' + icon("book") + g.steps.length + " langkah</span></div>" +
        (done ? '<div><div class="progress-wrap" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progres panduan"><span style="width:' + pct + '%"></span></div>' +
          '<span class="progress-label">' + done + "/" + g.steps.length + " langkah selesai</span></div>" : "") +
        '<button type="button" class="btn btn-ghost" data-open-guide="' + g.id + '">' + (done ? "Lanjutkan panduan" : "Baca panduan") + "</button></article>";
    }).join("");
  }
  ["guideSearch", "guideDevice", "guideDifficulty"].forEach(function (id) {
    $(id).addEventListener("input", renderGuides);
    $(id).addEventListener("change", renderGuides);
  });
  renderGuides();

  var dialog = $("guideDialog");
  function openGuide(id) {
    var g = D.GUIDES.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    var progress = loadProgress();
    var doneSet = {};
    (progress[g.id] || []).forEach(function (i) { doneSet[i] = true; });
    $("guideDialogMeta").textContent = deviceById[g.device].name + " · " + g.difficulty + " · " + g.time;
    $("guideDialogTitle").textContent = g.title;
    $("guideDialogBody").innerHTML =
      "<p>" + esc(g.summary) + "</p>" +
      '<div class="meta-chips">' + difficultyBadge(g.difficulty) +
      '<span class="badge badge-neutral">' + esc(g.time) + "</span>" +
      '<span class="badge badge-neutral">' + g.steps.length + " langkah</span></div>" +
      '<div class="two-col-lists"><div><h4>Alat yang dibutuhkan</h4><ul>' +
      g.tools.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "<div><h4>Part / bahan</h4><ul>" +
      g.parts.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div></div>" +
      '<div class="dialog-warn"><h4>Peringatan keselamatan</h4><ul>' +
      g.warnings.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "<h4>Langkah-langkah (centang saat selesai)</h4>" +
      '<div class="progress-wrap" role="progressbar" id="guideProgressBar" aria-valuemin="0" aria-valuemax="100" aria-label="Progres langkah"><span></span></div>' +
      '<p class="progress-label" id="guideProgressLabel"></p>' +
      '<ol class="checklist">' + g.steps.map(function (step, i) {
        return '<li class="' + (doneSet[i] ? "done" : "") + '"><input type="checkbox" id="step-' + g.id + "-" + i + '" data-step="' + i + '"' + (doneSet[i] ? " checked" : "") + ">" +
          '<label for="step-' + g.id + "-" + i + '"><strong>Langkah ' + (i + 1) + ".</strong> " + esc(step) + "</label></li>";
      }).join("") + "</ol>" +
      "<h4>Pengujian setelah perbaikan</h4><ul>" +
      g.tests.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<div class="dialog-stop"><h4>Berhenti &amp; serahkan ke teknisi bila:</h4><ul>' +
      g.stop.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";

    function updateBar() {
      var p = loadProgress();
      var done = (p[g.id] || []).length;
      var pct = Math.round(done / g.steps.length * 100);
      var bar = $("guideProgressBar");
      bar.setAttribute("aria-valuenow", String(pct));
      bar.firstElementChild.style.width = pct + "%";
      $("guideProgressLabel").textContent = done + " dari " + g.steps.length + " langkah selesai (" + pct + "%)";
    }
    updateBar();
    dialog.querySelectorAll("[data-step]").forEach(function (box) {
      box.addEventListener("change", function () {
        var p = loadProgress();
        var arr = p[g.id] || [];
        var idx = Number(box.dataset.step);
        if (box.checked && arr.indexOf(idx) === -1) arr.push(idx);
        if (!box.checked) arr = arr.filter(function (i) { return i !== idx; });
        p[g.id] = arr;
        saveProgress(p);
        box.closest("li").classList.toggle("done", box.checked);
        updateBar();
        renderGuides();
      });
    });
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    $("guideDialogClose").focus();
  }
  $("guideGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-open-guide]");
    if (btn) openGuide(btn.dataset.openGuide);
  });
  $("guideDialogClose").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) {
    var r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });

  /* ---------- Process & FAQ ---------- */
  $("processGrid").innerHTML = D.PROCESS.map(function (p) {
    return "<li><h3>" + esc(p.title) + "</h3><p>" + esc(p.desc) + "</p></li>";
  }).join("");
  $("faqList").innerHTML = D.FAQS.map(function (f) {
    return '<details class="faq"><summary>' + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
  }).join("");

  /* ---------- Booking & tracking ---------- */
  var TICKET_KEY = "fixforge_tickets";
  function loadTickets() {
    try { return JSON.parse(localStorage.getItem(TICKET_KEY)) || []; } catch (e) { return []; }
  }
  function saveTickets(t) { try { localStorage.setItem(TICKET_KEY, JSON.stringify(t)); } catch (e) {} }
  function findTicket(code) {
    code = String(code || "").trim().toUpperCase();
    if (code === D.SEEDED_TICKET.code) return D.SEEDED_TICKET;
    return loadTickets().filter(function (t) { return t.code === code; })[0] || null;
  }
  function timelineHTML(stage) {
    return '<ol class="timeline">' + D.TICKET_STAGES.map(function (label, i) {
      var cls = i < stage ? "done" : i === stage ? "current" : "";
      return '<li class="' + cls + '">' + esc(label) + (i === stage ? " — tahap saat ini" : "") + "</li>";
    }).join("") + "</ol>";
  }
  function ticketDetailHTML(t) {
    return '<div class="ticket-detail">' +
      "<span>Nama: <strong>" + esc(t.name) + "</strong></span>" +
      "<span>Perangkat: <strong>" + esc(deviceById[t.device] ? deviceById[t.device].name : t.device) + " — " + esc(t.model) + "</strong></span>" +
      "<span>Layanan: <strong>" + esc(t.service) + "</strong></span>" +
      "<span>Metode: <strong>" + esc(t.method) + "</strong>" + (t.date ? " · Tanggal pilihan: <strong>" + esc(t.date) + "</strong>" : "") + "</span>" +
      (t.description ? "<span>Catatan: " + esc(t.description) + "</span>" : "") +
      "</div>";
  }
  function bookingMessage(t) {
    return "Halo, saya mau booking service (dari website demo FixForge).\n" +
      "Kode tiket: " + t.code + "\nNama: " + t.name + "\nKontak: " + t.contact + "\n" +
      "Perangkat: " + (deviceById[t.device] ? deviceById[t.device].name : t.device) + " — " + t.model + "\n" +
      "Layanan/keluhan: " + t.service + "\nMetode: " + t.method +
      (t.date ? "\nTanggal pilihan: " + t.date : "") +
      (t.description ? "\nDeskripsi: " + t.description : "") +
      "\nMohon info estimasi & jadwalnya. Terima kasih.";
  }

  function prefillBooking(data) {
    if (data.device) $("bkDevice").value = data.device;
    if (data.service) $("bkService").value = data.service;
    if (data.description) $("bkDescription").value = data.description;
    $("booking").scrollIntoView({ behavior: "smooth" });
    setTimeout(function () { $("bkName").focus({ preventScroll: true }); }, 450);
  }

  function setError(id, msg) {
    var el = document.querySelector('[data-error-for="' + id + '"]');
    if (el) el.textContent = msg || "";
    var input = $(id);
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  $("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("bkName").value.trim();
    var contact = $("bkContact").value.trim();
    var device = $("bkDevice").value;
    var model = $("bkModel").value.trim();
    var service = $("bkService").value.trim();
    var consent = $("bkConsent").checked;
    var valid = true;
    setError("bkName", name.length >= 2 ? "" : "Isi nama (minimal 2 karakter)."); if (name.length < 2) valid = false;
    var contactOk = /.+@.+\..+/.test(contact) || contact.replace(/\D/g, "").length >= 9;
    setError("bkContact", contactOk ? "" : "Isi email valid atau nomor kontak minimal 9 digit."); if (!contactOk) valid = false;
    setError("bkDevice", device ? "" : "Pilih perangkat."); if (!device) valid = false;
    setError("bkModel", model.length >= 2 ? "" : "Isi merek & model perangkat."); if (model.length < 2) valid = false;
    setError("bkService", service.length >= 3 ? "" : "Isi layanan atau keluhan utama."); if (service.length < 3) valid = false;
    setError("bkConsent", consent ? "" : "Centang persetujuan demo dulu."); if (!consent) valid = false;
    if (!valid) {
      var firstBad = document.querySelector('#bookingForm [aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }
    var now = new Date();
    var stamp = String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
    var rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    var ticket = {
      code: "FF-" + stamp + "-" + rand,
      name: name, contact: contact, device: device, model: model, service: service,
      method: $("bkMethod").value, date: $("bkDate").value,
      description: $("bkDescription").value.trim(),
      stage: 1, createdAt: now.toISOString()
    };
    var tickets = loadTickets();
    tickets.push(ticket);
    saveTickets(tickets);

    var box = $("bookingConfirmation");
    box.hidden = false;
    box.innerHTML = "<h3>" + icon("check") + "Tiket booking dibuat (demo)</h3>" +
      "<p>Simpan kode ini untuk melacak status di halaman ini. Data hanya ada di browser kamu.</p>" +
      '<div class="ticket-code">' + esc(ticket.code) + "</div>" +
      ticketDetailHTML(ticket) + timelineHTML(ticket.stage) +
      '<label class="field"><span>Pesan siap kirim untuk WhatsApp toko tujuanmu</span>' +
      '<textarea class="copy-box" id="copyMessageBox" rows="7" readonly>' + esc(bookingMessage(ticket)) + "</textarea></label>" +
      '<button type="button" class="btn btn-primary btn-block" id="copyMessageBtn">' + icon("copy") + "Salin pesan booking</button>" +
      '<p class="copy-feedback" id="copyFeedback" aria-live="polite"></p>';
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    $("copyMessageBtn").addEventListener("click", function () {
      var text = $("copyMessageBox").value;
      function done() { $("copyFeedback").textContent = "Pesan tersalin. Tempel di WhatsApp toko service tujuanmu."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          $("copyMessageBox").select(); document.execCommand("copy"); done();
        });
      } else {
        $("copyMessageBox").select(); document.execCommand("copy"); done();
      }
    });
    $("trackCode").value = ticket.code;
  });

  function renderTracking(code) {
    var t = findTicket(code);
    var out = $("trackingResult");
    if (!t) {
      out.innerHTML = '<p class="tracking-error">Tiket “' + esc(String(code || "").trim().toUpperCase() || "-") +
        '” tidak ditemukan di browser ini. Cek lagi kodenya, atau coba tiket demo FF-DEMO-001.</p>';
      return;
    }
    out.innerHTML = '<div class="ticket-code">' + esc(t.code) + "</div>" +
      ticketDetailHTML(t) + timelineHTML(t.stage) +
      '<p class="form-hint">' + (t.code === D.SEEDED_TICKET.code
        ? "Ini tiket contoh bawaan demo."
        : "Tiket ini tersimpan lokal di browser kamu (demo, belum terkirim ke toko mana pun).") + "</p>";
  }
  $("trackingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    renderTracking($("trackCode").value);
  });
  $("trackDemoBtn").addEventListener("click", function () {
    $("trackCode").value = D.SEEDED_TICKET.code;
    renderTracking(D.SEEDED_TICKET.code);
  });
})();
