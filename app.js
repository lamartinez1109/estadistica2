/* ================================================
   ESTADÍSTICA CON PICTOGRAMAS — app.js
   Para alumnos de 2° grado de primaria
   ================================================ */

// -----------------------------------------------
// PROBLEMAS
// Cada problema tiene:
//   icon: emoji del pictograma (pelotas, libros, conejos, tortas, copas...)
//   title: título del gráfico
//   question: enunciado
//   rows: filas del pictograma
//     label: nombre de la fila
//     count: cantidad
//     isAnswer: true = la fila que el alumno completa
//   hint: pista para mostrar si se equivoca
//   badge: insignia que se gana al acertar
//   badgeName: nombre de la insignia
//   comprehension: 3 preguntas de interpretación del gráfico
//     text: pregunta
//     options: opciones (array de strings)
//     correctIndex: índice de la opción correcta
// -----------------------------------------------
const PROBLEMS = [
  {
    icon: "⚽",
    unitLabel: "1 gol",
    title: "Goles anotados en 4 partidos",
    question: "El equipo de Matías jugó 4 partidos. Mira la tabla:\n• 1° partido: 5 goles  • 2° partido: 3 goles  • 3° partido: 6 goles\n\n¿Cuántas pelotas debes colocar para el 4° partido si anotaron 2 goles?",
    rows: [
      { label: "1° partido", count: 5 },
      { label: "2° partido", count: 3 },
      { label: "3° partido", count: 6 },
      { label: "4° partido", count: 2, isAnswer: true },
    ],
    hint: "Recuerda: cada pelota representa 1 gol. Si anotaron 2 goles, ¿cuántas pelotas necesitás? ¡Contá con los dedos!",
    badge: "⭐",
    badgeName: "¡Primera estrella!",
    comprehension: [
      {
        text: "¿En qué partido anotaron más goles?",
        options: ["1° partido", "2° partido", "3° partido", "4° partido"],
        correctIndex: 2,
      },
      {
        text: "¿En qué partido anotaron menos goles?",
        options: ["1° partido", "2° partido", "3° partido", "4° partido"],
        correctIndex: 3,
      },
      {
        text: "¿Cuántos goles más anotaron en el 3° partido que en el 4°?",
        options: ["2 goles más", "4 goles más", "6 goles más", "8 goles más"],
        correctIndex: 1,
      },
    ],
  },
  {
    icon: "📚",
    unitLabel: "1 libro",
    title: "Libros leídos por cada alumno",
    question: "En la biblioteca del cole, los alumnos leyeron libros durante el mes:\n• Ana: 4 libros  • Bruno: 6 libros  • Carla: 3 libros\n\n¿Cuántos libros hay que colocar para Daniel, que leyó 5 libros?",
    rows: [
      { label: "Ana", count: 4 },
      { label: "Bruno", count: 6 },
      { label: "Carla", count: 3 },
      { label: "Daniel", count: 5, isAnswer: true },
    ],
    hint: "Daniel leyó 5 libros. Necesitás 5 pictogramas. ¡Contá uno por uno mientras hacés clic!",
    badge: "🌟",
    badgeName: "¡Estrella brillante!",
    comprehension: [
      {
        text: "¿Quién leyó más libros?",
        options: ["Ana", "Bruno", "Carla", "Daniel"],
        correctIndex: 1,
      },
      {
        text: "¿Quién leyó menos libros?",
        options: ["Ana", "Bruno", "Carla", "Daniel"],
        correctIndex: 2,
      },
      {
        text: "¿Cuántos libros leyeron entre Ana y Carla en total?",
        options: ["5 libros", "6 libros", "7 libros", "9 libros"],
        correctIndex: 2,
      },
    ],
  },
  {
    icon: "🐰",
    unitLabel: "1 mascota",
    title: "Mascotas en los hogares del barrio",
    question: "En el barrio de Lucía hicieron una encuesta sobre mascotas:\n• Perros: 7  • Gatos: 4  • Peces: 2\n\nLos conejos son 6. ¿Cuántos pictogramas debes marcar para los conejos?",
    rows: [
      { label: "Perros 🐶", count: 7, icon: "🐶" },
      { label: "Gatos 🐱", count: 4, icon: "🐱" },
      { label: "Peces 🐟", count: 2, icon: "🐟" },
      { label: "Conejos 🐰", count: 6, isAnswer: true, icon: "🐰" },
    ],
    hint: "Son 6 conejos, entonces necesitás marcar 6 pictogramas. ¡Contá mientras vas haciendo clic en cada uno!",
    badge: "🏅",
    badgeName: "¡Medalla de bronce!",
    comprehension: [
      {
        text: "¿Qué mascota es la más común en el barrio?",
        options: ["Perros", "Gatos", "Peces", "Conejos"],
        correctIndex: 0,
      },
      {
        text: "¿Qué mascota es la menos común?",
        options: ["Perros", "Gatos", "Peces", "Conejos"],
        correctIndex: 2,
      },
      {
        text: "¿Cuántas mascotas más hay de perros que de peces?",
        options: ["3 más", "4 más", "5 más", "6 más"],
        correctIndex: 2,
      },
    ],
  },
  {
    icon: "🍰",
    unitLabel: "1 torta",
    title: "Tortas vendidas en la feria",
    question: "En la feria del colegio vendieron tortas cada día:\n• Lunes: 3 tortas  • Martes: 5 tortas  • Jueves: 4 tortas\n\nEl miércoles vendieron 1 torta. ¿Cuántos pictogramas corresponden al miércoles?",
    rows: [
      { label: "Lunes", count: 3 },
      { label: "Martes", count: 5 },
      { label: "Miércoles", count: 1, isAnswer: true },
      { label: "Jueves", count: 4 },
    ],
    hint: "Solo vendieron 1 torta el miércoles. ¡Un solo clic y listo! No te dejes confundir por los otros días.",
    badge: "🥈",
    badgeName: "¡Medalla de plata!",
    comprehension: [
      {
        text: "¿Qué día se vendieron más tortas?",
        options: ["Lunes", "Martes", "Miércoles", "Jueves"],
        correctIndex: 1,
      },
      {
        text: "¿Qué día se vendieron menos tortas?",
        options: ["Lunes", "Martes", "Miércoles", "Jueves"],
        correctIndex: 2,
      },
      {
        text: "¿Cuántas tortas se vendieron entre el lunes y el jueves?",
        options: ["5 tortas", "6 tortas", "7 tortas", "8 tortas"],
        correctIndex: 2,
      },
    ],
  },
  {
    icon: "🏆",
    unitLabel: "1 punto",
    title: "Puntos en el juego de saltar",
    question: "En el recreo jugaron a saltar y anotaron los puntos:\n• Tomás: 6 puntos  • Sofía: 4 puntos  • Lucas: 5 puntos\n\nValeria hizo 8 puntos. ¿Cuántos pictogramas debes colocar para Valeria?",
    rows: [
      { label: "Tomás", count: 6 },
      { label: "Sofía", count: 4 },
      { label: "Lucas", count: 5 },
      { label: "Valeria", count: 8, isAnswer: true },
    ],
    hint: "Valeria hizo 8 puntos: ¡es la más alta! Necesitás marcar 8 pictogramas. Contá en voz alta mientras hacés clic.",
    badge: "🥇",
    badgeName: "¡Medalla de oro!",
    comprehension: [
      {
        text: "¿Quién hizo más puntos?",
        options: ["Tomás", "Sofía", "Lucas", "Valeria"],
        correctIndex: 3,
      },
      {
        text: "¿Quién hizo menos puntos?",
        options: ["Tomás", "Sofía", "Lucas", "Valeria"],
        correctIndex: 1,
      },
      {
        text: "¿Cuántos puntos más hizo Tomás que Lucas?",
        options: ["1 punto más", "2 puntos más", "3 puntos más", "4 puntos más"],
        correctIndex: 0,
      },
    ],
  },
];

// -----------------------------------------------
// ESTADO
// -----------------------------------------------
let currentIndex = 0;
let score = 0;
let stars = 0;
let answered = false;
let studentSelections = {}; // key: rowIndex → value: count clicked

// Comprehension quiz state
let compQuestionIndex = 0;
let compCorrectCount = 0;
let compAnswered = false;

// -----------------------------------------------
// INIT
// -----------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  loadProblem(currentIndex);
});

// -----------------------------------------------
// LOAD PROBLEM
// -----------------------------------------------
function loadProblem(idx) {
  answered = false;
  studentSelections = {};
  compQuestionIndex = 0;
  compCorrectCount = 0;
  compAnswered = false;

  const p = PROBLEMS[idx];
  const total = PROBLEMS.length;

  // Problem header
  document.getElementById('problemNumber').textContent = `Problema ${idx + 1} de ${total}`;
  document.getElementById('problemText').textContent = p.question;
  document.getElementById('chartTitle').textContent = p.title;

  // Legend (icon + unit label)
  document.getElementById('legendIcon').textContent = p.icon;
  document.getElementById('legendText').innerHTML = `Cada ${getIconName(p.icon)} = <strong>${p.unitLabel}</strong>`;

  // Progress bar
  document.getElementById('progressFill').style.width = `${((idx) / total) * 100}%`;

  // Hide/show buttons & sections
  document.getElementById('btnCheck').classList.remove('hidden');
  document.getElementById('btnNext').classList.add('hidden');
  document.getElementById('feedbackBox').classList.add('hidden');
  document.getElementById('feedbackBox').className = 'feedback-box hidden';
  document.getElementById('comprehensionSection').classList.remove('hidden');
  document.getElementById('comprehensionSection').innerHTML = `
    <div class="comp-placeholder">
      <span class="comp-placeholder-icon">🤔</span>
      <span>Completá el pictograma y comprobá tu respuesta.<br>¡Después te haré 3 preguntas sobre el gráfico!</span>
    </div>
  `;

  // Build chart
  buildChart(p, idx);
}

// -----------------------------------------------
// HELPER: nombre del icono para el texto de la leyenda
// -----------------------------------------------
function getIconName(icon) {
  const names = {
    "⚽": "pelota",
    "📚": "libro",
    "🐰": "conejo",
    "🍰": "torta",
    "🏆": "copa",
  };
  return names[icon] || "ícono";
}

// -----------------------------------------------
// BUILD CHART
// -----------------------------------------------
function buildChart(problem, problemIdx) {
  const table = document.getElementById('chartTable');
  table.innerHTML = '';

  // Find max count to know how many slots to render in the answer row
  const maxCount = Math.max(...problem.rows.map(r => r.count));

  problem.rows.forEach((row, rowIdx) => {
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('chart-row');
    rowDiv.dataset.rowIdx = rowIdx;

    if (row.isAnswer) {
      rowDiv.classList.add('row-answer');
    } else {
      rowDiv.classList.add('row-reference');
    }

    // Label
    const label = document.createElement('div');
    label.classList.add('row-label');
    label.textContent = row.label;
    rowDiv.appendChild(label);

    // Balls container
    const ballsWrap = document.createElement('div');
    ballsWrap.classList.add('balls-container');
    ballsWrap.id = `balls-${rowIdx}`;

    if (row.isAnswer) {
      // Render maxCount+2 slots so student can go up/down
      const slots = maxCount + 2;
      studentSelections[rowIdx] = 0;

      for (let i = 0; i < slots; i++) {
        const ball = createBall(i, rowIdx, true, row.icon || problem.icon);
        ballsWrap.appendChild(ball);
      }

      // Wrapper for label below
      const wrapOuter = document.createElement('div');
      wrapOuter.style.flex = '1';

      wrapOuter.appendChild(ballsWrap);

      const instr = document.createElement('div');
      instr.classList.add('row-instruction');
      instr.id = `instr-${rowIdx}`;
      instr.textContent = '👆 Hacé clic en los pictogramas para completar';
      wrapOuter.appendChild(instr);

      rowDiv.appendChild(wrapOuter);
    } else {
      // Reference row: filled icons
      for (let i = 0; i < row.count; i++) {
        const ball = createBall(i, rowIdx, false, row.icon || problem.icon);
        ball.classList.add('active');
        ballsWrap.appendChild(ball);
      }
      rowDiv.appendChild(ballsWrap);
    }

    table.appendChild(rowDiv);
  });
}

// -----------------------------------------------
// CREATE BALL ELEMENT (genérico para cualquier ícono)
// -----------------------------------------------
function createBall(index, rowIdx, interactive, icon) {
  const b = document.createElement('span');
  b.classList.add('ball-icon');
  b.textContent = icon;
  b.dataset.index = index;
  b.dataset.row = rowIdx;

  if (interactive) {
    b.addEventListener('click', () => {
      if (answered) return;
      toggleBall(b, rowIdx, index);
    });
  }

  return b;
}

// -----------------------------------------------
// TOGGLE BALL (student interaction)
// -----------------------------------------------
function toggleBall(ballEl, rowIdx, index) {
  const currentCount = studentSelections[rowIdx];
  const container = document.getElementById(`balls-${rowIdx}`);
  const allBalls = container.querySelectorAll('.ball-icon');

  // Determine new state
  if (ballEl.classList.contains('active')) {
    // Only allow deactivating if it's the LAST active ball (rightmost)
    let lastActiveIdx = -1;
    allBalls.forEach((b, i) => { if (b.classList.contains('active')) lastActiveIdx = i; });
    if (parseInt(ballEl.dataset.index) !== lastActiveIdx) return; // can't deselect from middle
    ballEl.classList.remove('active');
    studentSelections[rowIdx] = currentCount - 1;
  } else {
    // Activate: only allow activating next in sequence
    if (index !== currentCount) return; // must activate in order
    ballEl.classList.add('active');
    studentSelections[rowIdx] = currentCount + 1;
  }

  // Bounce animation
  ballEl.classList.remove('bounce');
  void ballEl.offsetWidth; // reflow
  ballEl.classList.add('bounce');

  // Update instruction
  const count = studentSelections[rowIdx];
  const instr = document.getElementById(`instr-${rowIdx}`);
  if (instr) {
    instr.textContent = count === 0
      ? '👆 Hacé clic en los pictogramas para completar'
      : `✅ Marcaste ${count} pictograma${count !== 1 ? 's' : ''}`;
  }
}

// -----------------------------------------------
// CHECK ANSWER
// -----------------------------------------------
function checkAnswer() {
  if (answered) return;

  const p = PROBLEMS[currentIndex];
  let correct = true;

  p.rows.forEach((row, rowIdx) => {
    if (row.isAnswer) {
      const selected = studentSelections[rowIdx] || 0;
      if (selected !== row.count) correct = false;
    }
  });

  answered = true;
  document.getElementById('btnCheck').classList.add('hidden');

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden');

  if (correct) {
    score++;
    addStar();
    updateScore();

    fb.className = 'feedback-box correct';
    fb.innerHTML = `🎉 ¡Muy bien! Marcaste la cantidad correcta. <strong>¡${score} acierto${score !== 1 ? 's' : ''}!</strong> ⭐`;

    // Launch confetti
    launchConfetti();

    // Highlight correct answer row in green
    highlightAnswerRow(p, true);

  } else {
    fb.className = 'feedback-box incorrect';
    const answerRow = p.rows.find(r => r.isAnswer);
    fb.innerHTML = `😕 <strong>¡Casi!</strong> ${p.hint}<br><br>💡 La respuesta correcta era <strong>${answerRow.count} pictograma${answerRow.count !== 1 ? 's' : ''}</strong>. ¡La próxima te sale!`;

    highlightAnswerRow(p, false);
  }

  // Show comprehension questions after a short delay
  setTimeout(() => {
    startComprehension(p);
  }, correct ? 900 : 600);
}

// -----------------------------------------------
// HIGHLIGHT ANSWER ROW AFTER CHECK
// -----------------------------------------------
function highlightAnswerRow(problem, correct) {
  problem.rows.forEach((row, rowIdx) => {
    if (!row.isAnswer) return;
    const container = document.getElementById(`balls-${rowIdx}`);
    if (!container) return;

    // Deactivate all first
    container.querySelectorAll('.ball-icon').forEach(b => b.classList.remove('active'));

    // Show the correct amount
    const balls = container.querySelectorAll('.ball-icon');
    for (let i = 0; i < row.count; i++) {
      if (balls[i]) balls[i].classList.add('active');
    }

    container.style.border = correct
      ? '2.5px solid #86EFAC'
      : '2.5px solid #FCA5A5';
    container.style.background = correct ? '#DCFCE7' : '#FEF2F2';
  });
}

// -----------------------------------------------
// COMPREHENSION QUESTIONS (3 preguntas por problema)
// -----------------------------------------------
function startComprehension(problem) {
  const section = document.getElementById('comprehensionSection');
  section.classList.remove('hidden');
  renderComprehensionQuestion(problem);
  section.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderComprehensionQuestion(problem) {
  compAnswered = false;
  const q = problem.comprehension[compQuestionIndex];
  const total = problem.comprehension.length;

  const section = document.getElementById('comprehensionSection');
  section.innerHTML = '';

  const header = document.createElement('div');
  header.classList.add('comp-header');
  header.textContent = `🔎 Pregunta ${compQuestionIndex + 1} de ${total} sobre el gráfico`;
  section.appendChild(header);

  const textEl = document.createElement('div');
  textEl.classList.add('comp-question');
  textEl.textContent = q.text;
  section.appendChild(textEl);

  const optionsWrap = document.createElement('div');
  optionsWrap.classList.add('comp-options');

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.classList.add('comp-option');
    btn.textContent = opt;
    btn.addEventListener('click', () => selectCompOption(btn, i, q, problem));
    optionsWrap.appendChild(btn);
  });

  section.appendChild(optionsWrap);

  const fb = document.createElement('div');
  fb.classList.add('comp-feedback', 'hidden');
  fb.id = 'compFeedback';
  section.appendChild(fb);

  const nextBtn = document.createElement('button');
  nextBtn.classList.add('btn-next', 'hidden');
  nextBtn.id = 'compNextBtn';
  nextBtn.textContent = (compQuestionIndex === total - 1) ? '➡️ Siguiente problema' : '➡️ Siguiente pregunta';
  nextBtn.addEventListener('click', () => advanceComprehension(problem));
  section.appendChild(nextBtn);
}

function selectCompOption(btn, selectedIndex, q, problem) {
  if (compAnswered) return;
  compAnswered = true;

  const allBtns = document.querySelectorAll('.comp-option');
  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correctIndex) b.classList.add('comp-correct');
    if (i === selectedIndex && i !== q.correctIndex) b.classList.add('comp-incorrect');
  });

  const fb = document.getElementById('compFeedback');
  fb.classList.remove('hidden');

  if (selectedIndex === q.correctIndex) {
    compCorrectCount++;
    addStar();
    fb.className = 'comp-feedback comp-feedback-correct';
    fb.innerHTML = `✅ ¡Correcto! ⭐ Sumaste una estrella.`;
    launchConfetti();
  } else {
    fb.className = 'comp-feedback comp-feedback-incorrect';
    fb.innerHTML = `❌ La respuesta correcta es: <strong>${q.options[q.correctIndex]}</strong>`;
  }

  document.getElementById('compNextBtn').classList.remove('hidden');
}

function advanceComprehension(problem) {
  compQuestionIndex++;
  if (compQuestionIndex < problem.comprehension.length) {
    renderComprehensionQuestion(problem);
  } else {
    document.getElementById('comprehensionSection').classList.add('hidden');
    document.getElementById('btnNext').classList.remove('hidden');
    document.getElementById('btnNext').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// -----------------------------------------------
// NEXT PROBLEM
// -----------------------------------------------
function nextProblem() {
  currentIndex++;
  if (currentIndex >= PROBLEMS.length) {
    showFinalScreen();
  } else {
    loadProblem(currentIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// -----------------------------------------------
// UPDATE SCORE DISPLAY
// -----------------------------------------------
function updateScore() {
  document.getElementById('scoreDisplay').textContent = score;
  // Add badge to header row
  const badgesRow = document.getElementById('badgesRow');
  const span = document.createElement('span');
  span.textContent = PROBLEMS[currentIndex].badge;
  badgesRow.appendChild(span);
}

// -----------------------------------------------
// STARS (estrellas por cada acierto: pictograma o pregunta)
// -----------------------------------------------
function addStar() {
  stars++;
  const starsDisplay = document.getElementById('starsDisplay');
  if (starsDisplay) {
    starsDisplay.textContent = stars;
    starsDisplay.parentElement.classList.remove('star-bounce');
    void starsDisplay.parentElement.offsetWidth;
    starsDisplay.parentElement.classList.add('star-bounce');
  }
}

// -----------------------------------------------
// FINAL SCREEN
// -----------------------------------------------
function showFinalScreen() {
  const total = PROBLEMS.length;
  document.getElementById('progressFill').style.width = '100%';

  let emoji, msg;
  if (score === total) {
    emoji = '🏆'; msg = `¡Perfecto! Acertaste los ${total} problemas. ¡Sos un/a campeón/a!`;
  } else if (score >= Math.ceil(total / 2)) {
    emoji = '🌟'; msg = `¡Muy bien! Acertaste ${score} de ${total}. ¡Seguí practicando!`;
  } else {
    emoji = '💪'; msg = `Acertaste ${score} de ${total}. ¡La práctica te va a llevar lejos!`;
  }

  document.getElementById('finalEmoji').textContent = emoji;
  document.getElementById('finalScore').textContent = msg;
  document.getElementById('finalStars').textContent = `⭐ Estrellas totales: ${stars}`;

  // Collect earned badges
  const earned = PROBLEMS.filter((_, i) => i < score).map(p => p.badge).join(' ');
  document.getElementById('finalBadges').textContent = earned || '🎮';

  document.getElementById('finalScreen').classList.remove('hidden');
  launchConfetti();
}

function restartGame() {
  currentIndex = 0;
  score = 0;
  stars = 0;
  answered = false;
  studentSelections = {};

  document.getElementById('scoreDisplay').textContent = '0';
  document.getElementById('starsDisplay').textContent = '0';
  document.getElementById('badgesRow').innerHTML = '';
  document.getElementById('finalScreen').classList.add('hidden');

  loadProblem(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// -----------------------------------------------
// CONFETTI
// -----------------------------------------------
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let confettiAnim = null;

function launchConfetti() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  confettiParticles = [];

  const colors = ['#FFD93D','#6BCB77','#4A90D9','#FF6B6B','#A78BFA','#FFA07A'];
  for (let i = 0; i < 120; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 200,
      w: 8 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      opacity: 1,
    });
  }

  if (confettiAnim) cancelAnimationFrame(confettiAnim);
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    p.opacity -= 0.008;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  confettiParticles = confettiParticles.filter(p => p.opacity > 0 && p.y < canvas.height + 20);

  if (confettiParticles.length > 0) {
    confettiAnim = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
