// ============================================================================
// KONFIGURASI UTAMA
// ============================================================================
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxLMel-_EnlRm8vrXBriNwxIXZDcZHfo03BvZAdi956grrHCNfCwOokAouyQ7xZhqe2/exec";
const EXAM_DURATION_SEC = 45 * 60; // 45 menit
const MAX_VIOLATIONS = 3;
const TOTAL_EXAM_QUESTIONS = 25;
// Hash FNV-1a untuk PIN Guru default: "123456"
const TEACHER_PIN_HASH = "3576278137";
const STORAGE_KEY = "sman9_remidi_fisika_x_state_v1";

// ============================================================================
// STATE APLIKASI
// ============================================================================
let state = {
  status: "login", // login | active | submitted
  student: null,
  selectedQuestions: [],
  currentIndex: 0,
  answers: {},
  doubts: {},
  violations: 0,
  endTime: null,
  result: null
};

let timerInterval = null;
let isSubmitting = false;

// ============================================================================
// UTILITAS KEAMANAN & HASHING
// ============================================================================
function fnv1aHash(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return (hash >>> 0).toString();
}

function playAlarmSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(620, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch (e) {}
}

function enterFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = JSON.parse(raw);
    } catch (e) {}
  }
}

// ============================================================================
// SAMPLING ACAK PROPORSIONAL 25 SOAL DARI 100 BANK SOAL
// ============================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRandomExamQuestions() {
  // Kelompokkan berdasarkan topik materi agar proporsional
  const byTopic = {};
  QUESTION_BANK.forEach(q => {
    if (!byTopic[q.topic]) byTopic[q.topic] = [];
    byTopic[q.topic].push(q);
  });

  const topics = Object.keys(byTopic);
  let picked = [];
  const perTopic = Math.floor(TOTAL_EXAM_QUESTIONS / topics.length);

  topics.forEach(t => {
    const shuffled = shuffleArray(byTopic[t]);
    picked.push(...shuffled.slice(0, perTopic));
  });

  // Lengkapi sisa soal hingga tepat 25 butir
  if (picked.length < TOTAL_EXAM_QUESTIONS) {
    const pickedIds = new Set(picked.map(q => q.id));
    const remaining = shuffleArray(QUESTION_BANK.filter(q => !pickedIds.has(q.id)));
    picked.push(...remaining.slice(0, TOTAL_EXAM_QUESTIONS - picked.length));
  }

  // Acak urutan 25 soal & acak opsi pada tiap soal
  return shuffleArray(picked).map(q => {
    const clone = JSON.parse(JSON.stringify(q));
    if (clone.type === "pg" || clone.type === "pgk") {
      clone.options = shuffleArray(clone.options);
    } else if (clone.type === "jodoh") {
      clone.rightOptions = shuffleArray(clone.rightOptions);
    }
    return clone;
  });
}

// ============================================================================
// INISIALISASI & ROUTING LAYAR
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  bindSecurityEvents();
  bindUIEvents();

  if (state.status === "submitted") {
    showResultScreen();
  } else if (state.status === "active" && state.selectedQuestions.length > 0) {
    resumeActiveExam();
  } else {
    document.getElementById("screen-login").classList.remove("hidden");
  }
});

function bindUIEvents() {
  // Login Form
  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("student-name").value.trim();
    const kelas = document.getElementById("student-class").value;
    const absen = document.getElementById("student-absen").value.trim();

    if (!nama || !kelas || !absen) return;

    state.student = { nama, kelas, absen };
    state.selectedQuestions = buildRandomExamQuestions();
    state.status = "active";
    state.currentIndex = 0;
    state.answers = {};
    state.doubts = {};
    state.violations = 0;
    state.endTime = Date.now() + EXAM_DURATION_SEC * 1000;
    saveState();

    enterFullscreen();
    resumeActiveExam();
  });

  // Navigasi Prev / Next / Ragu
  document.getElementById("btn-prev").addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      saveState();
      renderQuestion();
    }
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    if (state.currentIndex < state.selectedQuestions.length - 1) {
      state.currentIndex++;
      saveState();
      renderQuestion();
    }
  });

  document.getElementById("chk-doubt").addEventListener("change", (e) => {
    const qId = state.selectedQuestions[state.currentIndex].id;
    state.doubts[qId] = e.target.checked;
    saveState();
    renderNavGrid();
  });

  // Kumpulkan
  document.getElementById("btn-submit-exam").addEventListener("click", () => {
    const unanswered = state.selectedQuestions.filter(q => !isQuestionAnswered(q)).length;
    const msg = unanswered > 0
      ? `Masih ada ${unanswered} soal belum dijawab. Yakin ingin mengumpulkan sekarang?`
      : "Apakah Anda yakin ingin mengumpulkan jawaban ujian remidi sekarang?";
    if (confirm(msg)) {
      submitExam(false);
    }
  });

  // Modal Warning Resume
  document.getElementById("btn-resume-fullscreen").addEventListener("click", () => {
    document.getElementById("modal-warning").classList.add("hidden");
    enterFullscreen();
  });

  // Unlock Guru
  document.getElementById("btn-teacher-unlock").addEventListener("click", () => {
    document.getElementById("teacher-pin-input").value = "";
    document.getElementById("modal-pin").classList.remove("hidden");
  });

  document.getElementById("btn-cancel-pin").addEventListener("click", () => {
    document.getElementById("modal-pin").classList.add("hidden");
  });

  document.getElementById("btn-confirm-pin").addEventListener("click", () => {
    const pin = document.getElementById("teacher-pin-input").value.trim();
    if (fnv1aHash(pin) === TEACHER_PIN_HASH) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    } else {
      alert("PIN Guru salah!");
    }
  });
}

// ============================================================================
// ANTI-CHEAT LISTENERS
// ============================================================================
function bindSecurityEvents() {
  // Blokir klik kanan & copy-paste
  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("copy", e => e.preventDefault());
  document.addEventListener("cut", e => e.preventDefault());
  document.addEventListener("paste", e => e.preventDefault());

  // Blokir shortcut keyboard
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "F12" ||
      (e.ctrlKey && ["c", "v", "u", "s", "p", "a"].includes(e.key.toLowerCase())) ||
      (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(e.key.toLowerCase()))
    ) {
      e.preventDefault();
    }
  });

  // Deteksi pindah tab / minimize
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.status === "active" && !isSubmitting) {
      registerViolation("Anda terdeteksi berpindah tab atau membuka aplikasi lain!");
    }
  });

  // Deteksi keluar dari Fullscreen
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && state.status === "active" && !isSubmitting) {
      registerViolation("Anda keluar dari mode Layar Penuh (Fullscreen)!");
    }
  });
}

function registerViolation(reason) {
  state.violations++;
  saveState();
  playAlarmSound();

  document.getElementById("violation-badge").textContent =
    `Pelanggaran: ${state.violations}/${MAX_VIOLATIONS}`;

  if (state.violations >= MAX_VIOLATIONS) {
    document.getElementById("modal-warning").classList.add("hidden");
    alert("Batas pelanggaran terlampaui (3x). Ujian otomatis dikumpulkan dan dikunci!");
    submitExam(true);
  } else {
    document.getElementById("warning-message").textContent = reason;
    document.getElementById("warning-counter-text").textContent =
      `Pelanggaran: ${state.violations} / ${MAX_VIOLATIONS}`;
    document.getElementById("modal-warning").classList.remove("hidden");
  }
}

// ============================================================================
// RENDER SOAL & TIMER
// ============================================================================
function resumeActiveExam() {
  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-result").classList.add("hidden");
  document.getElementById("screen-exam").classList.remove("hidden");
  document.getElementById("exam-hud").classList.remove("hidden");

  document.getElementById("student-mini-info").innerHTML =
    `<strong>${state.student.nama}</strong><br>Kelas ${state.student.kelas} • Absen ${state.student.absen}`;
  document.getElementById("violation-badge").textContent =
    `Pelanggaran: ${state.violations}/${MAX_VIOLATIONS}`;

  startTimer();
  renderNavGrid();
  renderQuestion();
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  const tick = () => {
    const remaining = Math.max(0, Math.floor((state.endTime - Date.now()) / 1000));
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    document.getElementById("timer-display").textContent = `${m}:${s}`;

    if (remaining <= 0 && state.status === "active") {
      clearInterval(timerInterval);
      submitExam(true);
    }
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

function isQuestionAnswered(q) {
  const ans = state.answers[q.id];
  if (!ans) return false;
  if (q.type === "pg") return typeof ans === "string" && ans.length > 0;
  if (q.type === "pgk") return Array.isArray(ans) && ans.length > 0;
  if (q.type === "bs") return Array.isArray(ans) && ans.every(v => v === "B" || v === "S");
  if (q.type === "jodoh") {
    return q.leftItems.every(item => ans[item.id] && ans[item.id].length > 0);
  }
  return false;
}

function renderNavGrid() {
  const grid = document.getElementById("nav-grid");
  grid.innerHTML = "";
  state.selectedQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-btn";
    btn.textContent = idx + 1;

    if (idx === state.currentIndex) btn.classList.add("active");
    if (state.doubts[q.id]) btn.classList.add("doubt");
    else if (isQuestionAnswered(q)) btn.classList.add("answered");

    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      saveState();
      renderQuestion();
    });
    grid.appendChild(btn);
  });
}

function renderQuestion() {
  const q = state.selectedQuestions[state.currentIndex];
  const total = state.selectedQuestions.length;

  document.getElementById("q-number-label").textContent = `Soal ${state.currentIndex + 1} dari ${total}`;
  const typeMap = {
    pg: "Pilihan Ganda",
    pgk: "Pilihan Ganda Kompleks (Pilih > 1)",
    bs: "Benar – Salah",
    jodoh: "Menjodohkan"
  };
  document.getElementById("q-type-label").textContent = typeMap[q.type] || "Soal";
  document.getElementById("q-stimulus").innerHTML = q.stimulus || "";
  document.getElementById("q-text").innerHTML = q.question;
  document.getElementById("chk-doubt").checked = !!state.doubts[q.id];

  const container = document.getElementById("q-options");
  container.innerHTML = "";

  // 1. PILIHAN GANDA BIASA
  if (q.type === "pg") {
    const current = state.answers[q.id] || "";
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.className = "option-item";
      label.innerHTML = `
        <input type="radio" name="opt_${q.id}" value="${opt.id}" ${current === opt.id ? "checked" : ""} />
        <span>${opt.text}</span>
      `;
      label.querySelector("input").addEventListener("change", () => {
        state.answers[q.id] = opt.id;
        saveState();
        renderNavGrid();
      });
      container.appendChild(label);
    });
  }

  // 2. PILIHAN GANDA KOMPLEKS (CHECKBOX)
  else if (q.type === "pgk") {
    const current = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.className = "option-item";
      label.innerHTML = `
        <input type="checkbox" value="${opt.id}" ${current.includes(opt.id) ? "checked" : ""} />
        <span>${opt.text}</span>
      `;
      label.querySelector("input").addEventListener("change", (e) => {
        let arr = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
        if (e.target.checked) {
          if (!arr.includes(opt.id)) arr.push(opt.id);
        } else {
          arr = arr.filter(v => v !== opt.id);
        }
        state.answers[q.id] = arr;
        saveState();
        renderNavGrid();
      });
      container.appendChild(label);
    });
  }

  // 3. BENAR - SALAH
  else if (q.type === "bs") {
    const current = Array.isArray(state.answers[q.id])
      ? state.answers[q.id]
      : new Array(q.statements.length).fill("");

    const table = document.createElement("table");
    table.className = "matrix-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Pernyataan</th>
          <th class="center-cell">Benar</th>
          <th class="center-cell">Salah</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");

    q.statements.forEach((stmt, idx) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${stmt}</td>
        <td class="center-cell"><input type="radio" name="bs_${q.id}_${idx}" value="B" ${current[idx] === "B" ? "checked" : ""} /></td>
        <td class="center-cell"><input type="radio" name="bs_${q.id}_${idx}" value="S" ${current[idx] === "S" ? "checked" : ""} /></td>
      `;
      tr.querySelectorAll("input").forEach(radio => {
        radio.addEventListener("change", (e) => {
          const updated = Array.isArray(state.answers[q.id])
            ? [...state.answers[q.id]]
            : new Array(q.statements.length).fill("");
          updated[idx] = e.target.value;
          state.answers[q.id] = updated;
          saveState();
          renderNavGrid();
        });
      });
      tbody.appendChild(tr);
    });
    container.appendChild(table);
  }

  // 4. MENJODOHKAN
  else if (q.type === "jodoh") {
    const current = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
      ? state.answers[q.id]
      : {};

    q.leftItems.forEach(left => {
      const row = document.createElement("div");
      row.className = "match-row";

      const select = document.createElement("select");
      select.innerHTML = `<option value="">-- Pilih Pasangan --</option>` +
        q.rightOptions.map(r =>
          `<option value="${r.id}" ${current[left.id] === r.id ? "selected" : ""}>${r.text}</option>`
        ).join("");

      select.addEventListener("change", (e) => {
        const updated = { ...(state.answers[q.id] || {}) };
        updated[left.id] = e.target.value;
        state.answers[q.id] = updated;
        saveState();
        renderNavGrid();
      });

      row.innerHTML = `<div>${left.text}</div>`;
      row.appendChild(select);
      container.appendChild(row);
    });
  }

  document.getElementById("btn-prev").disabled = state.currentIndex === 0;
  document.getElementById("btn-next").disabled = state.currentIndex === total - 1;
  renderNavGrid();
}

// ============================================================================
// PENGIRIMAN DATA KE GOOGLE APPS SCRIPT
// ============================================================================
async function submitExam(isAuto) {
  if (isSubmitting) return;
  isSubmitting = true;
  if (timerInterval) clearInterval(timerInterval);

  const btnSubmit = document.getElementById("btn-submit-exam");
  btnSubmit.disabled = true;
  btnSubmit.textContent = "Mengirim & Menghitung Nilai...";

  const payload = {
    nama: state.student.nama,
    kelas: state.student.kelas,
    absen: state.student.absen,
    violations: state.violations,
    questionIds: state.selectedQuestions.map(q => q.id),
    answers: state.answers
  };

  try {
    const response = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const resData = await response.json();

    state.status = "submitted";
    state.result = resData.ok
      ? { score: resData.score, status: resData.status }
      : { score: "Terkirim", status: "Menunggu Verifikasi Guru" };
  } catch (err) {
    state.status = "submitted";
    state.result = {
      score: "Tersimpan Lokal",
      status: "Cek Koneksi / Hubungi Guru"
    };
  }

  saveState();
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
  showResultScreen();
}

function showResultScreen() {
  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-exam").classList.add("hidden");
  document.getElementById("exam-hud").classList.add("hidden");
  document.getElementById("screen-result").classList.remove("hidden");

  if (state.student) {
    document.getElementById("result-student-info").textContent =
      `${state.student.nama} • Kelas ${state.student.kelas} • No. Absen ${state.student.absen}`;
  }

  if (state.result) {
    document.getElementById("final-score-display").textContent = state.result.score;
    const badge = document.getElementById("final-status-display");
    badge.textContent = state.result.status;
    badge.className = "status-badge " +
      (state.result.status === "TUNTAS" ? "status-pass" : "status-fail");
  }
}
