// ==========================================
// KONFIGURASI SISTEM UJIAN
// ==========================================
const CONFIG = {
  MAX_ATTEMPTS: 3,         // Maksimal 3x pengerjaan
  MAX_VIOLATIONS: 3,       // Maksimal 3x pelanggaran (ke-4 langsung kunci)
  TOTAL_QUESTIONS: 25,     // Jumlah soal per sesi
  DURATION_MINUTES: 45,    // Waktu pengerjaan (menit)
  KKM_SCORE: 75,           // Batas nilai tuntas
  TEACHER_PIN: "992026",   // PIN Guru untuk reset kunci langsung
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxLMel-_EnlRm8vrXBriNwxIXZDcZHfo03BvZAdi956grrHCNfCwOokAouyQ7xZhqe2/exec"
};

const STORAGE_KEYS = {
  ATTEMPTS: "remidi_fisika_attempts_v1",
  IS_LOCKED: "remidi_fisika_locked_v1",
  LOCK_REASON: "remidi_fisika_lock_reason_v1",
  LAST_RESULT: "remidi_fisika_last_result_v1"
};

let examState = {
  studentName: "",
  studentClass: "",
  studentAbsen: "",
  selectedQuestions: [],
  userAnswers: {},      // Menyimpan jawaban berdasarkan q.id (misal: { Q001: "C", Q003: ["A","C","D"], ... })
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

  const remText = document.getElementById("remaining-attempts-text");
  if (remText) {
    remText.textContent = `${remaining} dari ${CONFIG.MAX_ATTEMPTS} kali`;
  }

  if (isLocked || attempts >= CONFIG.MAX_ATTEMPTS) {
    const savedResult = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_RESULT) || "null");
    const reason = localStorage.getItem(STORAGE_KEYS.LOCK_REASON) || "Batas maksimal 3 kali pengerjaan telah tercapai.";
    showLockedResultScreen(savedResult, reason);
  }
}

async function requestScreenWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      examState.wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (err) {
    console.warn("WakeLock tidak didukung/ditolak:", err);
  }
}

// ==========================================
// MULAI UJIAN
// ==========================================
function startExam(e) {
  e.preventDefault();

  if (typeof QUESTION_BANK === "undefined" || !Array.isArray(QUESTION_BANK) || QUESTION_BANK.length === 0) {
    alert("Bank soal (QUESTION_BANK) gagal dimuat! Pastikan file questions.js berada di folder yang sama.");
    return;
  }

  const attempts = parseInt(localStorage.getItem(STORAGE_KEYS.ATTEMPTS) || "0", 10);
  const isLocked = localStorage.getItem(STORAGE_KEYS.IS_LOCKED) === "true";

  if (isLocked || attempts >= CONFIG.MAX_ATTEMPTS) {
    alert("Perangkat ini telah terkunci!");
    checkInitialLockStatus();
    return;
  }

  examState.studentName = document.getElementById("student-name").value.trim();
  examState.studentClass = document.getElementById("student-class").value;
  examState.studentAbsen = document.getElementById("student-absen").value;

  const currentAttempt = attempts + 1;
  localStorage.setItem(STORAGE_KEYS.ATTEMPTS, currentAttempt.toString());

  examState.violations = 0;
  examState.currentIndex = 0;
  examState.userAnswers = {};
  examState.doubtQuestions = {};
  examState.timeLeft = CONFIG.DURATION_MINUTES * 60;
  examState.isExamActive = true;

  // Acak 25 soal dari QUESTION_BANK
  examState.selectedQuestions = shuffleArray([...QUESTION_BANK]).slice(0, CONFIG.TOTAL_QUESTIONS);

  enterFullscreen();
  requestScreenWakeLock();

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
// ANTI-CHEAT & DETEKSI LAYAR HP MATI
// ==========================================
function setupSecurityListeners() {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && examState.isExamActive) {
      registerViolation("Layar HP mati/terkunci atau Anda berpindah tab/aplikasi lain!");
    } else if (!document.hidden && examState.isExamActive) {
      requestScreenWakeLock();
    }
  });

  window.addEventListener("blur", () => {
    if (examState.isExamActive) {
      registerViolation("Jendela ujian kehilangan fokus (membuka aplikasi lain atau panel notifikasi).");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && examState.isExamActive) {
      registerViolation("Anda keluar dari mode layar penuh (Fullscreen).");
    }
  });

  document.addEventListener("contextmenu", (e) => { if (examState.isExamActive) e.preventDefault(); });
  document.addEventListener("copy", (e) => { if (examState.isExamActive) e.preventDefault(); });
  document.addEventListener("paste", (e) => { if (examState.isExamActive) e.preventDefault(); });
  document.addEventListener("keydown", (e) => {
    if (!examState.isExamActive) return;
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) ||
      (e.ctrlKey && ["U", "C", "V"].includes(e.key.toUpperCase()))
    ) {
      e.preventDefault();
    }
  });
}

let violationCooldown = false;
function registerViolation(reasonText) {
  if (!examState.isExamActive || violationCooldown) return;
  violationCooldown = true;
  setTimeout(() => { violationCooldown = false; }, 1500);

  examState.violations++;
  document.getElementById("violation-badge").textContent = `Pelanggaran: ${examState.violations}/${CONFIG.MAX_VIOLATIONS}`;

  // Jika pelanggaran > 3 kali (pelanggaran ke-4), langsung kunci permanen
  if (examState.violations > CONFIG.MAX_VIOLATIONS) {
    finishExam(true, `Terkunci otomatis karena melanggar aturan lebih dari ${CONFIG.MAX_VIOLATIONS} kali (${reasonText})`);
    return;
  }

  document.getElementById("warning-message").textContent = reasonText;
  document.getElementById("warning-counter-text").textContent = `Pelanggaran ke-${examState.violations} dari batas maksimal ${CONFIG.MAX_VIOLATIONS}`;
  document.getElementById("modal-warning").classList.remove("hidden");
}

// ==========================================
// RENDER 4 TIPE SOAL (PG, PGK, BS, JODOH)
// ==========================================
function renderQuestion(index) {
  examState.currentIndex = index;
  const q = examState.selectedQuestions[index];
  if (!q) return;

  const typeNames = {
    pg: "Pilihan Ganda",
    pgk: "Pilihan Ganda Kompleks",
    bs: "Benar / Salah",
    jodoh: "Menjodohkan"
  };

  document.getElementById("q-number-label").textContent = `Soal ${index + 1} dari ${examState.selectedQuestions.length}`;
  document.getElementById("q-type-label").textContent = typeNames[q.type] || "Pilihan Ganda";

  const stimulusEl = document.getElementById("q-stimulus");
  if (q.stimulus) {
    stimulusEl.innerHTML = q.stimulus;
    stimulusEl.classList.remove("hidden");
  } else {
    stimulusEl.innerHTML = "";
    stimulusEl.classList.add("hidden");
  }

  document.getElementById("q-text").innerHTML = q.question;

  const optionsContainer = document.getElementById("q-options");
  optionsContainer.innerHTML = "";

  // 1. TIPE PILIHAN GANDA (pg)
  if (q.type === "pg") {
    q.options.forEach((opt) => {
      const isSelected = examState.userAnswers[q.id] === opt.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (isSelected ? " selected active" : "");

      btn.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        padding: 12px 16px;
        margin-bottom: 10px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        transition: all 0.15s ease;
        border: 2px solid ${isSelected ? "#2563eb" : "#cbd5e1"};
        background-color: ${isSelected ? "#dbeafe" : "#ffffff"};
        color: ${isSelected ? "#1e3a8a" : "#0f172a"};
        font-weight: ${isSelected ? "600" : "400"};
      `;

      btn.innerHTML = `
        <span class="opt-letter" style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 30px;
          height: 30px;
          border-radius: 50%;
          font-weight: 700;
          background-color: ${isSelected ? "#2563eb" : "#e2e8f0"};
          color: ${isSelected ? "#ffffff" : "#334155"};
        ">${opt.id}</span>
        <span>${opt.text}</span>
      `;

      btn.onclick = () => {
        examState.userAnswers[q.id] = opt.id;
        renderQuestion(index);
        renderNavGrid();
      };
      optionsContainer.appendChild(btn);
    });
  }

  // 2. TIPE PILIHAN GANDA KOMPLEKS (pgk - pilih lebih dari satu)
  else if (q.type === "pgk") {
    const currentSelected = Array.isArray(examState.userAnswers[q.id]) ? examState.userAnswers[q.id] : [];
    q.options.forEach((opt) => {
      const isChecked = currentSelected.includes(opt.id);
      const label = document.createElement("label");
      label.className = "option-btn" + (isChecked ? " selected active" : "");

      label.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 12px 16px;
        margin-bottom: 10px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        border: 2px solid ${isChecked ? "#2563eb" : "#cbd5e1"};
        background-color: ${isChecked ? "#dbeafe" : "#ffffff"};
        color: ${isChecked ? "#1e3a8a" : "#0f172a"};
        font-weight: ${isChecked ? "600" : "400"};
      `;

      label.innerHTML = `
        <input type="checkbox" value="${opt.id}" ${isChecked ? "checked" : ""} style="width:18px;height:18px;accent-color:#2563eb;" />
        <span class="opt-letter" style="font-weight:700;">${opt.id}.</span>
        <span>${opt.text}</span>
      `;

      label.querySelector("input").addEventListener("change", (e) => {
        let updated = [...currentSelected];
        if (e.target.checked) {
          if (!updated.includes(opt.id)) updated.push(opt.id);
        } else {
          updated = updated.filter((item) => item !== opt.id);
        }
        updated.sort();
        if (updated.length > 0) {
          examState.userAnswers[q.id] = updated;
        } else {
          delete examState.userAnswers[q.id];
        }
        renderQuestion(index);
        renderNavGrid();
      });

      optionsContainer.appendChild(label);
    });
  }

  // 3. TIPE BENAR / SALAH (bs)
  else if (q.type === "bs") {
    const currentBS = examState.userAnswers[q.id] || {};
    const table = document.createElement("table");
    table.style.width = "100%";
    table.style.borderCollapse = "collapse";
    table.innerHTML = `
      <thead>
        <tr style="background:#f1f5f9;">
          <th style="padding:10px;border:1px solid #cbd5e1;text-align:left;">Pernyataan</th>
          <th style="padding:10px;border:1px solid #cbd5e1;width:85px;text-align:center;">Benar</th>
          <th style="padding:10px;border:1px solid #cbd5e1;width:85px;text-align:center;">Salah</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    q.statements.forEach((stmt, sIdx) => {
      const tr = document.createElement("tr");
      const val = currentBS[sIdx];
      tr.innerHTML = `
        <td style="padding:10px;border:1px solid #cbd5e1;">${stmt}</td>
        <td style="padding:10px;border:1px solid #cbd5e1;text-align:center;">
          <input type="radio" name="bs_${q.id}_${sIdx}" value="B" ${val === "B" ? "checked" : ""} style="width:18px;height:18px;cursor:pointer;" />
        </td>
        <td style="padding:10px;border:1px solid #cbd5e1;text-align:center;">
          <input type="radio" name="bs_${q.id}_${sIdx}" value="S" ${val === "S" ? "checked" : ""} style="width:18px;height:18px;cursor:pointer;" />
        </td>
      `;

      tr.querySelectorAll("input").forEach((radio) => {
        radio.addEventListener("change", (e) => {
          const updatedBS = { ...(examState.userAnswers[q.id] || {}) };
          updatedBS[sIdx] = e.target.value;
          examState.userAnswers[q.id] = updatedBS;
          renderNavGrid();
        });
      });

      tbody.appendChild(tr);
    });
    optionsContainer.appendChild(table);
  }

  // 4. TIPE MENJODOHKAN (jodoh)
  else if (q.type === "jodoh") {
    const currentMatch = examState.userAnswers[q.id] || {};
    q.leftItems.forEach((item) => {
      const row = document.createElement("div");
      row.style.padding = "12px";
      row.style.border = "1px solid #cbd5e1";
      row.style.borderRadius = "8px";
      row.style.marginBottom = "10px";
      row.style.background = "#f8fafc";

      let selectHTML = `<option value="">-- Pilih Pasangan Jawaban --</option>`;
      q.rightOptions.forEach((rOpt) => {
        const selectedAttr = currentMatch[item.id] === rOpt.id ? "selected" : "";
        selectHTML += `<option value="${rOpt.id}" ${selectedAttr}>${rOpt.text}</option>`;
      });

      row.innerHTML = `
        <div style="margin-bottom:8px;font-weight:500;">${item.text}</div>
        <select style="width:100%;padding:8px;border-radius:6px;border:1px solid #94a3b8;">
          ${selectHTML}
        </select>
      `;

      row.querySelector("select").addEventListener("change", (e) => {
        const updatedMatch = { ...(examState.userAnswers[q.id] || {}) };
        if (e.target.value) {
          updatedMatch[item.id] = e.target.value;
        } else {
          delete updatedMatch[item.id];
        }
        if (Object.keys(updatedMatch).length > 0) {
          examState.userAnswers[q.id] = updatedMatch;
        } else {
          delete examState.userAnswers[q.id];
        }
        renderNavGrid();
      });

      optionsContainer.appendChild(row);
    });
  }

  document.getElementById("chk-doubt").checked = !!examState.doubtQuestions[q.id];
  document.getElementById("btn-prev").disabled = index === 0;
  document.getElementById("btn-next").disabled = index === examState.selectedQuestions.length - 1;

  renderNavGrid();
}

function isQuestionAnswered(q) {
  const ans = examState.userAnswers[q.id];
  if (!ans) return false;
  if (q.type === "pg") return Boolean(ans);
  if (q.type === "pgk") return Array.isArray(ans) && ans.length > 0;
  if (q.type === "bs") return Object.keys(ans).length === q.statements.length;
  if (q.type === "jodoh") return Object.keys(ans).length === q.leftItems.length;
  return false;
}

function renderNavGrid() {
  const grid = document.getElementById("nav-grid");
  grid.innerHTML = "";

  examState.selectedQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = idx + 1;
    btn.className = "nav-btn";

    const isCurrent = idx === examState.currentIndex;
    const isDoubt = !!examState.doubtQuestions[q.id];
    const isAnswered = isQuestionAnswered(q);

    let bgColor = "#ffffff";
    let textColor = "#1e293b";
    let borderColor = "#cbd5e1";

    if (isDoubt) {
      bgColor = "#fef08a";
      textColor = "#854d0e";
      borderColor = "#eab308";
    } else if (isAnswered) {
      bgColor = "#22c55e";
      textColor = "#ffffff";
      borderColor = "#16a34a";
    }

    if (isCurrent) {
      borderColor = "#2563eb";
    }

    btn.style.cssText = `
      background-color: ${bgColor};
      color: ${textColor};
      border: ${isCurrent ? "3px solid " + borderColor : "1.5px solid " + borderColor};
      font-weight: 700;
      border-radius: 6px;
      cursor: pointer;
    `;

    btn.onclick = () => renderQuestion(idx);
    grid.appendChild(btn);
  });
}

// ==========================================
// TIMER & PENGIRIMAN JAWABAN KE SERVER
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

async function finishExam(forcedByViolation = false, reasonMessage = "") {
  examState.isExamActive = false;
  clearInterval(examState.timerInterval);
  document.getElementById("modal-warning").classList.add("hidden");

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  const attemptsUsed = parseInt(localStorage.getItem(STORAGE_KEYS.ATTEMPTS) || "1", 10);

  // Tampilkan layar hasil segera dengan status memproses skor dari server
  document.getElementById("screen-login").classList.add("hidden");
  document.getElementById("screen-exam").classList.add("hidden");
  document.getElementById("exam-hud").classList.add("hidden");
  document.getElementById("screen-result").classList.remove("hidden");

  document.getElementById("result-student-info").textContent =
    `${examState.studentName} (${examState.studentClass} / Absen ${examState.studentAbsen})`;
  document.getElementById("final-score-display").textContent = "...";
  document.getElementById("final-status-display").textContent = "MENGHITUNG SKOR...";

  let serverScore = "--";

  // Kirim jawaban ke Google Apps Script untuk dinilai secara aman tanpa kunci jawaban di client
  if (CONFIG.APPS_SCRIPT_URL && CONFIG.APPS_SCRIPT_URL.startsWith("http")) {
    try {
      const payload = {
        nama: examState.studentName,
        kelas: examState.studentClass,
        absen: examState.studentAbsen,
        percobaanKe: attemptsUsed,
        violations: examState.violations,
        pelanggaran: examState.violations,
        statusKunci: forcedByViolation ? "TERKUNCI_PELANGGARAN" : "SELESAI",
        questionIds: examState.selectedQuestions.map((q) => q.id),
        answers: examState.userAnswers
      };

      const response = await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });
      const resJson = await response.json();
      if (resJson && resJson.ok && resJson.score !== undefined) {
        serverScore = resJson.score;
      } else {
        console.error("Server error:", resJson);
        serverScore = "Terkirim (Cek Guru)";
      }
    } catch (err) {
      console.error("Gagal mengirim jawaban ke server:", err);
      serverScore = "Terkirim (Cek Guru)";
    }
  } else {
    const answeredCount = examState.selectedQuestions.filter((q) => isQuestionAnswered(q)).length;
    serverScore = `Terjawab ${answeredCount}/${examState.selectedQuestions.length}`;
  }

  const resultData = {
    name: examState.studentName,
    studentClass: examState.studentClass,
    absen: examState.studentAbsen,
    score: serverScore,
    attemptsUsed: attemptsUsed,
    forcedByViolation: forcedByViolation,
    reasonMessage: reasonMessage
  };

  localStorage.setItem(STORAGE_KEYS.LAST_RESULT, JSON.stringify(resultData));

  // Kunci perangkat jika pelanggaran > 3 kali ATAU percobaan sudah mencapai 3 kali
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

function showNormalResultScreen(data) {
  const remaining = CONFIG.MAX_ATTEMPTS - data.attemptsUsed;
  const numericScore = typeof data.score === "number" ? data.score : null;
  const isPassed = numericScore !== null && numericScore >= CONFIG.KKM_SCORE;

  document.getElementById("result-icon").textContent = isPassed ? "✓" : "!";
  document.getElementById("result-title").textContent = "Ujian Remidi Selesai";
  document.getElementById("result-student-info").textContent =
    `${data.name} (${data.studentClass} / Absen ${data.absen})`;

  document.getElementById("final-score-display").textContent = data.score;
  const statusEl = document.getElementById("final-status-display");
  if (numericScore !== null) {
    statusEl.textContent = isPassed ? "TUNTAS (KKM 75)" : "BELUM TUNTAS (KKM 75)";
    statusEl.className = "status-badge " + (isPassed ? "status-pass" : "status-fail");
  } else {
    statusEl.textContent = "JAWABAN TERSIMPAN";
  }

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
    const numericScore = typeof data.score === "number" ? data.score : null;
    const isPassed = numericScore !== null && numericScore >= CONFIG.KKM_SCORE;
    document.getElementById("result-student-info").textContent =
      `${data.name} (${data.studentClass} / Absen ${data.absen})`;
    document.getElementById("final-score-display").textContent = data.score;

    const statusEl = document.getElementById("final-status-display");
    if (data.forcedByViolation) {
      statusEl.textContent = "TERKUNCI AKIBAT PELANGGARAN";
      statusEl.className = "status-badge status-fail";
    } else if (numericScore !== null) {
      statusEl.textContent = isPassed ? "TUNTAS (KKM 75)" : "BELUM TUNTAS (KKM 75)";
      statusEl.className = "status-badge " + (isPassed ? "status-pass" : "status-fail");
    } else {
      statusEl.textContent = "PERANGKAT TERKUNCI";
    }
    document.getElementById("attempt-info-result").textContent =
      `Total percobaan digunakan: ${data.attemptsUsed} dari ${CONFIG.MAX_ATTEMPTS}.`;
  } else {
    document.getElementById("final-score-display").textContent = "--";
    document.getElementById("final-status-display").textContent = "PERANGKAT TERKUNCI";
  }

  document.getElementById("security-note-text").innerHTML =
    `<strong>Status Perangkat Terkunci:</strong> ${lockReason}<br>Kunci jawaban tidak ditampilkan demi keamanan soal.`;

  document.getElementById("btn-retry-exam").classList.add("hidden");
}

// ==========================================
// EVENT LISTENERS (TERMASUK RESET JARAK JAUH OPSI 1)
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
    const q = examState.selectedQuestions[examState.currentIndex];
    if (q) {
      examState.doubtQuestions[q.id] = e.target.checked;
      renderNavGrid();
    }
  });

  document.getElementById("btn-submit-exam").addEventListener("click", () => {
    const answeredCount = examState.selectedQuestions.filter((q) => isQuestionAnswered(q)).length;
    const total = examState.selectedQuestions.length;
    if (confirm(`Anda telah menjawab ${answeredCount} dari ${total} soal. Yakin ingin mengumpulkan jawaban?`)) {
      finishExam(false, "Dikumpulkan oleh peserta.");
    }
  });

  document.getElementById("btn-resume-fullscreen").addEventListener("click", () => {
    document.getElementById("modal-warning").classList.add("hidden");
    enterFullscreen();
    requestScreenWakeLock();
  });

  document.getElementById("btn-retry-exam").addEventListener("click", () => {
    document.getElementById("screen-result").classList.add("hidden");
    document.getElementById("screen-login").classList.remove("hidden");
    checkInitialLockStatus();
  });

  document.getElementById("btn-teacher-unlock").addEventListener("click", () => {
    document.getElementById("teacher-pin-input").value = "";
    document.getElementById("modal-pin").classList.remove("hidden");
  });

  document.getElementById("btn-cancel-pin").addEventListener("click", () => {
    document.getElementById("modal-pin").classList.add("hidden");
  });

  document.getElementById("btn-confirm-pin").addEventListener("click", () => {
    const pin = document.getElementById("teacher-pin-input").value.trim();
    if (pin === String(CONFIG.TEACHER_PIN).trim()) {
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

  // FITUR OPSI 1: TOMBOL CEK IZIN RESET JARAK JAUH DARI GOOGLE SPREADSHEET
  const btnUnlock = document.getElementById("btn-teacher-unlock");
  if (btnUnlock && !document.getElementById("btn-remote-reset")) {
    const remoteBtn = document.createElement("button");
    remoteBtn.id = "btn-remote-reset";
    remoteBtn.type = "button";
    remoteBtn.textContent = "Cek Izin Reset Jarak Jauh dari Guru";
    remoteBtn.style.cssText = "margin-top:8px;padding:10px 14px;border-radius:8px;border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;font-weight:600;cursor:pointer;width:100%;";
    btnUnlock.parentNode.insertBefore(remoteBtn, btnUnlock.nextSibling);

    remoteBtn.addEventListener("click", async () => {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_RESULT) || "null");
      const nama = saved?.name || prompt("Masukkan Nama Lengkap sesuai yang didaftarkan:");
      const kelas = saved?.studentClass || prompt("Masukkan Kelas (contoh: X-1):");
      const absen = saved?.absen || prompt("Masukkan Nomor Absen:");
      if (!nama || !kelas || !absen) return;

      remoteBtn.textContent = "Mengecek izin ke server guru...";
      remoteBtn.disabled = true;

      try {
        const url = `${CONFIG.APPS_SCRIPT_URL}?action=check_reset&nama=${encodeURIComponent(nama)}&kelas=${encodeURIComponent(kelas)}&absen=${encodeURIComponent(absen)}`;
        const res = await fetch(url);
        const json = await res.json();

        if (json.reset) {
          localStorage.removeItem(STORAGE_KEYS.ATTEMPTS);
          localStorage.removeItem(STORAGE_KEYS.IS_LOCKED);
          localStorage.removeItem(STORAGE_KEYS.LOCK_REASON);
          localStorage.removeItem(STORAGE_KEYS.LAST_RESULT);
          alert("Izin reset disetujui guru! Perangkat berhasil dibuka kembali.");
          location.reload();
        } else {
          alert("Belum ada izin reset dari guru untuk nama/kelas/absen tersebut.");
        }
      } catch (err) {
        alert("Gagal terhubung ke server guru. Periksa koneksi internet.");
      } finally {
        remoteBtn.textContent = "Cek Izin Reset Jarak Jauh dari Guru";
        remoteBtn.disabled = false;
      }
    });
  }
}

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
