// ==========================================
// KONFIGURASI SISTEM UJIAN
// ==========================================
const CONFIG = {
  MAX_ATTEMPTS: 3,         // Maksimal 3x pengerjaan
  MAX_VIOLATIONS: 3,       // Maksimal 3x pelanggaran (ke-4 langsung kunci)
  TOTAL_QUESTIONS: 25,     // Jumlah soal per sesi
  DURATION_MINUTES: 45,    // Waktu pengerjaan (menit)
  KKM_SCORE: 75,           // Batas nilai tuntas
  TEACHER_PIN: "992026"    // Ganti PIN Guru sesuai keinginan Anda
};

// Kunci penyimpanan lokal browser (localStorage)
const STORAGE_KEYS = {
  ATTEMPTS: "remidi_fisika_attempts_v1",
  IS_LOCKED: "remidi_fisika_locked_v1",
  LOCK_REASON: "remidi_fisika_lock_reason_v1",
  LAST_RESULT: "remidi_fisika_last_result_v1"
};

// State Ujian
let examState = {
  studentName: "",
  studentClass: "",
  studentAbsen: "",
  selectedQuestions: [],
  userAnswers: {},
  doubtQuestions: {},
  currentIndex: 0,
  violations: 0,
  timeLeft: CONFIG.DURATION_MINUTES * 60,
  timerInterval: null,
  isExamActive: false,
  wakeLock: null
};

// ==========================================
// INISIALISASI SAAT HALAMAN DIMUAT
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  checkInitialLockStatus();
  setupSecurityListeners();
  setupEventListeners();
});

function checkInitialLockStatus() {
  const isLocked = localStorage.getItem(STORAGE_KEYS.IS_LOCKED) === "true";
  const attempts = parseInt(localStorage.getItem(STORAGE_KEYS.ATTEMPTS) || "0", 10);
  const remaining = Math.max(0, CONFIG.MAX_ATTEMPTS - attempts);

  // Update teks sisa kesempatan di layar login
  const remText = document.getElementById("remaining-attempts-text");
  if (remText) {
    remText.textContent = `${remaining} dari ${CONFIG.MAX_ATTEMPTS} kali`;
  }

  // Jika sudah terkunci atau percobaan sudah >= 3
  if (isLocked || attempts >= CONFIG.MAX_ATTEMPTS) {
    const savedResult = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_RESULT) || "null");
    const reason = localStorage.getItem(STORAGE_KEYS.LOCK_REASON) || "Batas maksimal 3 kali pengerjaan telah tercapai.";
    showLockedResultScreen(savedResult, reason);
  }
}

// ==========================================
// WAKE LOCK API (MEMBANTU MENAHAN LAYAR HP TETAP MENYALA)
// ==========================================
async function requestScreenWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      examState.wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (err) {
    console.warn("WakeLock tidak didukung atau ditolak browser:", err);
  }
}

// ==========================================
// MULAI UJIAN
// ==========================================
function startExam(e) {
  e.preventDefault();

  const attempts = parseInt(localStorage.getItem(STORAGE_KEYS.ATTEMPTS) || "0", 10);
  const isLocked = localStorage.getItem(STORAGE_KEYS.IS_LOCKED) === "true";

  if (isLocked || attempts >= CONFIG.MAX_ATTEMPTS) {
    alert("Perangkat ini telah terkunci!");
    checkInitialLockStatus();
    return;
  }

  // Ambil data siswa
  examState.studentName = document.getElementById("student-name").value.trim();
  examState.studentClass = document.getElementById("student-class").value;
  examState.studentAbsen = document.getElementById("student-absen").value;

  // Catat penambahan percobaan saat mulai mengerjakan
  const currentAttempt = attempts + 1;
  localStorage.setItem(STORAGE_KEYS.ATTEMPTS, currentAttempt.toString());

  // Reset state ujian
  examState.violations = 0;
  examState.currentIndex = 0;
  examState.userAnswers = {};
  examState.doubtQuestions = {};
  examState.timeLeft = CONFIG.DURATION_MINUTES * 60;
  examState.isExamActive = true;

  // Acak 25 soal dari bank soal (mendukung nama variabel `questions` atau `questionBank`)
  const bank = typeof questions !== "undefined" ? questions : (typeof questionBank !== "undefined" ? questionBank : []);
  examState.selectedQuestions = shuffleArray([...bank]).slice(0, CONFIG.TOTAL_QUESTIONS);

  // Masuk Fullscreen & WakeLock
  enterFullscreen();
  requestScreenWakeLock();

  // Update UI Header & Layar
  document.getElementById("attempt-badge").textContent = `Percobaan: ${currentAttempt}/${CONFIG.MAX_ATTEMPTS}`;
  document.getElementById("violation-badge").textContent = `Pelanggaran: 0/${CONFIG.MAX_VIOLATIONS}`;
  document.getElementById("student-mini-info").innerHTML = `
    <strong>${examState.studentName}</strong><br>
    Kelas ${examState.studentClass} • Absen ${examState.studentAbsen}
  `;

  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-result").classList.add("hidden");
  document.getElementById("screen-exam").classList.remove("hidden");
  document.getElementById("exam-hud").classList.remove("hidden");

  renderNavGrid();
  renderQuestion(0);
  startTimer();
}

// ==========================================
// SISTEM ANTI-CHEAT & DETEKSI LAYAR HP MATI
// ==========================================
function setupSecurityListeners() {
  // 1. Deteksi pindah tab, minimize, atau layar HP mati/sleep
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && examState.isExamActive) {
      registerViolation("Layar HP mati/terkunci atau Anda berpindah tab/aplikasi lain!");
    } else if (!document.hidden && examState.isExamActive) {
      requestScreenWakeLock();
    }
  });

  // 2. Deteksi kehilangan fokus jendela (split screen / notifikasi mengambang)
  window.addEventListener("blur", () => {
    if (examState.isExamActive) {
      registerViolation("Jendela ujian kehilangan fokus (membuka aplikasi lain atau panel notifikasi).");
    }
  });

  // 3. Deteksi keluar dari mode Fullscreen
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && examState.isExamActive) {
      registerViolation("Anda keluar dari mode layar penuh (Fullscreen).");
    }
  });

  // 4. Blokir Klik Kanan, Copy, Paste, dan Shortcut DevTools
  document.addEventListener("contextmenu", (e) => {
    if (examState.isExamActive) e.preventDefault();
  });
  document.addEventListener("copy", (e) => {
    if (examState.isExamActive) e.preventDefault();
  });
  document.addEventListener("paste", (e) => {
    if (examState.isExamActive) e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    if (!examState.isExamActive) return;
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
      (e.ctrlKey && (e.key === "u" || e.key === "U" || e.key === "c" || e.key === "v"))
    ) {
      e.preventDefault();
    }
  });
}

let violationCooldown = false;
function registerViolation(reasonText) {
  if (!examState.isExamActive || violationCooldown) return;

  // Mencegah double-count dalam 1,5 detik saat blur & visibilitychange aktif bersamaan
  violationCooldown = true;
  setTimeout(() => { violationCooldown = false; }, 1500);

  examState.violations++;
  document.getElementById("violation-badge").textContent = `Pelanggaran: ${examState.violations}/${CONFIG.MAX_VIOLATIONS}`;

  // Jika pelanggaran LEBIH DARI 3 KALI (pelanggaran ke-4), kunci permanen!
  if (examState.violations > CONFIG.MAX_VIOLATIONS) {
    finishExam(true, `Terkunci otomatis karena melanggar tata tertib lebih dari ${CONFIG.MAX_VIOLATIONS} kali (${reasonText})`);
    return;
  }

  // Tampilkan modal peringatan (untuk pelanggaran 1, 2, dan 3)
  document.getElementById("warning-message").textContent = reasonText;
  document.getElementById("warning-counter-text").textContent = `Pelanggaran ke-${examState.violations} dari batas maksimal ${CONFIG.MAX_VIOLATIONS}`;
  document.getElementById("modal-warning").classList.remove("hidden");
}

// ==========================================
// RENDER SOAL & NAVIGASI
// ==========================================
function renderQuestion(index) {
  examState.currentIndex = index;
  const q = examState.selectedQuestions[index];
  if (!q) return;

  document.getElementById("q-number-label").textContent = `Soal ${index + 1} dari ${examState.selectedQuestions.length}`;
  document.getElementById("q-type-label").textContent = q.type || "Pilihan Ganda";

  const stimulusEl = document.getElementById("q-stimulus");
  if (q.stimulus) {
    stimulusEl.innerHTML = q.stimulus;
    stimulusEl.classList.remove("hidden");
  } else {
    stimulusEl.innerHTML = "";
    stimulusEl.classList.add("hidden");
  }

  document.getElementById("q-text").innerHTML = q.question || q.text;

  // Render Opsi Jawaban
  const optionsContainer = document.getElementById("q-options");
  optionsContainer.innerHTML = "";
  const labels = ["A", "B", "C", "D", "E"];

  (q.options || []).forEach((optText, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (examState.userAnswers[index] === optIdx ? " selected" : "");
    btn.innerHTML = `<span class="opt-letter">${labels[optIdx]}.</span> <span>${optText}</span>`;
    btn.onclick = () => {
      examState.userAnswers[index] = optIdx;
      renderQuestion(index);
      renderNavGrid();
    };
    optionsContainer.appendChild(btn);
  });

  // Checkbox Ragu-ragu
  const chkDoubt = document.getElementById("chk-doubt");
  chkDoubt.checked = !!examState.doubtQuestions[index];

  // Tombol Prev/Next
  document.getElementById("btn-prev").disabled = index === 0;
  document.getElementById("btn-next").disabled = index === examState.selectedQuestions.length - 1;

  renderNavGrid();
}

function renderNavGrid() {
  const grid = document.getElementById("nav-grid");
  grid.innerHTML = "";

  examState.selectedQuestions.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = idx + 1;
    btn.className = "nav-btn";

    if (idx === examState.currentIndex) btn.classList.add("active");
    if (examState.doubtQuestions[idx]) {
      btn.classList.add("doubt");
    } else if (examState.userAnswers[idx] !== undefined) {
      btn.classList.add("answered");
    }

    btn.onclick = () => renderQuestion(idx);
    grid.appendChild(btn);
  });
}

// ==========================================
// TIMER & PENYELESAIAN UJIAN
// ==========================================
function startTimer() {
  clearInterval(examState.timerInterval);
  examState.timerInterval = setInterval(() => {
    examState.timeLeft--;
    const mins = Math.floor(examState.timeLeft / 60);
    const secs = examState.timeLeft % 60;
    document.getElementById("timer-display").textContent =
      `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    if (examState.timeLeft <= 0) {
      finishExam(false, "Waktu pengerjaan telah habis.");
    }
  }, 1000);
}

function finishExam(forcedByViolation = false, reasonMessage = "") {
  examState.isExamActive = false;
  clearInterval(examState.timerInterval);
  document.getElementById("modal-warning").classList.add("hidden");

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  // Hitung Skor Akhir (Tanpa menampilkan kunci jawaban)
  let correctCount = 0;
  examState.selectedQuestions.forEach((q, idx) => {
    const correctIdx = q.answer !== undefined ? q.answer : q.correct;
    if (examState.userAnswers[idx] === correctIdx) {
      correctCount++;
    }
  });

  const totalQ = examState.selectedQuestions.length || 1;
  const finalScore = Math.round((correctCount / totalQ) * 100);
  const attemptsUsed = parseInt(localStorage.getItem(STORAGE_KEYS.ATTEMPTS) || "1", 10);

  const resultData = {
    name: examState.studentName,
    studentClass: examState.studentClass,
    absen: examState.studentAbsen,
    score: finalScore,
    attemptsUsed: attemptsUsed,
    forcedByViolation: forcedByViolation,
    reasonMessage: reasonMessage
  };

  localStorage.setItem(STORAGE_KEYS.LAST_RESULT, JSON.stringify(resultData));

  // Cek apakah harus dikunci permanen:
  // 1. Jika dipaksa berhenti karena pelanggaran > 3x
  // 2. Jika sudah mencapai batas maksimal 3x pengerjaan
  if (forcedByViolation || attemptsUsed >= CONFIG.MAX_ATTEMPTS) {
    const lockReason = forcedByViolation
      ? reasonMessage
      : `Anda telah menyelesaikan batas maksimal ${CONFIG.MAX_ATTEMPTS} kali percobaan ujian.`;
    localStorage.setItem(STORAGE_KEYS.IS_LOCKED, "true");
    localStorage.setItem(STORAGE_KEYS.LOCK_REASON, lockReason);
    showLockedResultScreen(resultData, lockReason);
  } else {
    showNormalResultScreen(resultData);
  }
}

// ==========================================
// TAMPILAN LAYAR HASIL (TERKUNCI VS MASIH ADA KESEMPATAN)
// ==========================================
function showNormalResultScreen(data) {
  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-exam").classList.add("hidden");
  document.getElementById("exam-hud").classList.add("hidden");
  document.getElementById("screen-result").classList.remove("hidden");

  const remaining = CONFIG.MAX_ATTEMPTS - data.attemptsUsed;
  const isPassed = data.score >= CONFIG.KKM_SCORE;

  document.getElementById("result-icon").textContent = isPassed ? "✓" : "!";
  document.getElementById("result-title").textContent = "Ujian Remidi Selesai";
  document.getElementById("result-student-info").textContent =
    `${data.name} (${data.studentClass} / Absen ${data.absen})`;

  document.getElementById("final-score-display").textContent = data.score;
  const statusEl = document.getElementById("final-status-display");
  statusEl.textContent = isPassed ? "TUNTAS (KKM 75)" : "BELUM TUNTAS (KKM 75)";
  statusEl.className = "status-badge " + (isPassed ? "status-pass" : "status-fail");

  document.getElementById("attempt-info-result").textContent =
    `Percobaan ke-${data.attemptsUsed} dari ${CONFIG.MAX_ATTEMPTS}. Sisa kesempatan mengulang: ${remaining} kali.`;
  document.getElementById("security-note-text").textContent =
    "Kunci jawaban dan pembahasan tidak ditampilkan demi keamanan soal.";

  const btnRetry = document.getElementById("btn-retry-exam");
  btnRetry.classList.remove("hidden");
  btnRetry.textContent = `Kerjakan Ulang (Sisa ${remaining} Kesempatan)`;
}

function showLockedResultScreen(data, lockReason) {
  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-exam").classList.add("hidden");
  document.getElementById("exam-hud").classList.add("hidden");
  document.getElementById("screen-result").classList.remove("hidden");

  document.getElementById("result-icon").textContent = "🔒";
  document.getElementById("result-title").textContent = "Akses Ujian Terkunci";

  if (data) {
    const isPassed = data.score >= CONFIG.KKM_SCORE;
    document.getElementById("result-student-info").textContent =
      `${data.name} (${data.studentClass} / Absen ${data.absen})`;
    document.getElementById("final-score-display").textContent = data.score;

    const statusEl = document.getElementById("final-status-display");
    if (data.forcedByViolation) {
      statusEl.textContent = "DIDISKUALIFIKASI / TERKUNCI PELANGGARAN";
      statusEl.className = "status-badge status-fail";
    } else {
      statusEl.textContent = isPassed ? "TUNTAS (KKM 75)" : "BELUM TUNTAS (KKM 75)";
      statusEl.className = "status-badge " + (isPassed ? "status-pass" : "status-fail");
    }
    document.getElementById("attempt-info-result").textContent =
      `Total percobaan digunakan: ${data.attemptsUsed} dari ${CONFIG.MAX_ATTEMPTS}.`;
  } else {
    document.getElementById("final-score-display").textContent = "--";
    document.getElementById("final-status-display").textContent = "PERANGKAT TERKUNCI";
  }

  document.getElementById("security-note-text").innerHTML =
    `<strong>Status Perangkat Terkunci:</strong> ${lockReason}<br>Kunci jawaban tidak ditampilkan demi keamanan soal.`;

  // Sembunyikan tombol ulangi
  document.getElementById("btn-retry-exam").classList.add("hidden");
}

// ==========================================
// EVENT LISTENERS TOMBOL & MODAL
// ==========================================
function setupEventListeners() {
  document.getElementById("login-form").addEventListener("submit", startExam);

  document.getElementById("btn-prev").addEventListener("click", () => {
    if (examState.currentIndex > 0) renderQuestion(examState.currentIndex - 1);
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    if (examState.currentIndex < examState.selectedQuestions.length - 1) {
      renderQuestion(examState.currentIndex + 1);
    }
  });

  document.getElementById("chk-doubt").addEventListener("change", (e) => {
    examState.doubtQuestions[examState.currentIndex] = e.target.checked;
    renderNavGrid();
  });

  document.getElementById("btn-submit-exam").addEventListener("click", () => {
    const answeredCount = Object.keys(examState.userAnswers).length;
    const total = examState.selectedQuestions.length;
    if (confirm(`Anda telah menjawab ${answeredCount} dari ${total} soal. Yakin ingin mengumpulkan jawaban?`)) {
      finishExam(false, "Dikumpulkan oleh peserta.");
    }
  });

  // Tombol Kembali ke Layar Penuh di Modal Peringatan
  document.getElementById("btn-resume-fullscreen").addEventListener("click", () => {
    document.getElementById("modal-warning").classList.add("hidden");
    enterFullscreen();
    requestScreenWakeLock();
  });

  // Tombol Kerjakan Ulang (Jika masih ada sisa kesempatan)
  document.getElementById("btn-retry-exam").addEventListener("click", () => {
    document.getElementById("screen-result").classList.add("hidden");
    document.getElementById("screen-login").classList.remove("hidden");
    checkInitialLockStatus();
  });

  // Modal Reset Guru
  document.getElementById("btn-teacher-unlock").addEventListener("click", () => {
    document.getElementById("teacher-pin-input").value = "";
    document.getElementById("modal-pin").classList.remove("hidden");
  });

  document.getElementById("btn-cancel-pin").addEventListener("click", () => {
    document.getElementById("modal-pin").classList.add("hidden");
  });

  document.getElementById("btn-confirm-pin").addEventListener("click", () => {
    const pin = document.getElementById("teacher-pin-input").value;
    if (pin === CONFIG.TEACHER_PIN) {
      localStorage.removeItem(STORAGE_KEYS.ATTEMPTS);
      localStorage.removeItem(STORAGE_KEYS.IS_LOCKED);
      localStorage.removeItem(STORAGE_KEYS.LOCK_REASON);
      localStorage.removeItem(STORAGE_KEYS.LAST_RESULT);
      document.getElementById("modal-pin").classList.add("hidden");
      alert("Kunci perangkat dan riwayat percobaan berhasil direset!");
      location.reload();
    } else {
      alert("PIN Guru salah!");
    }
  });
}

// ==========================================
// HELPER FUNCTIONS
// ==========================================
function enterFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
