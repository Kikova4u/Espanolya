'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { A1_DATA } from '@/lib/data/a1';
import { A2_DATA, B1_DATA, B2_DATA, ALL_LEVELS } from '@/lib/data/levels';
import { EXAMS_DATA } from '@/lib/data/exams';
import { READING_DATA } from '@/lib/data/reading';

// ============================================================
// Utility: Escape HTML to prevent XSS
// ============================================================
function esc(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ============================================================
// Audio: Web Speech API wrapper
// ============================================================
function speak(text, rate = 1) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES';
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const es = voices.find(v => v.lang === 'es-ES') || voices.find(v => v.lang.startsWith('es'));
  if (es) u.voice = es;
  window.speechSynthesis.speak(u);
}

// ============================================================
// Sound Effects
// ============================================================
function playSound(type) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  if (type === 'correct') {
    osc.frequency.value = 523.25; // C5
    gain.gain.value = 0.15;
    osc.start();
    setTimeout(() => { osc.frequency.value = 659.25; }, 100); // E5
    setTimeout(() => { osc.frequency.value = 783.99; }, 200); // G5
    setTimeout(() => { osc.stop(); ctx.close(); }, 400);
  } else if (type === 'wrong') {
    osc.frequency.value = 200;
    osc.type = 'sawtooth';
    gain.gain.value = 0.1;
    osc.start();
    setTimeout(() => { osc.frequency.value = 150; }, 100);
    setTimeout(() => { osc.stop(); ctx.close(); }, 250);
  } else if (type === 'levelup') {
    osc.frequency.value = 392; // G4
    gain.gain.value = 0.12;
    osc.start();
    setTimeout(() => { osc.frequency.value = 523.25; }, 150); // C5
    setTimeout(() => { osc.frequency.value = 659.25; }, 300); // E5
    setTimeout(() => { osc.frequency.value = 783.99; }, 450); // G5
    setTimeout(() => { osc.stop(); ctx.close(); }, 600);
  }
}

// ============================================================
// Motivational Quotes
// ============================================================
const QUOTES = [
  { es: 'Cada día un paso más cerca de tu sueño.', en: 'Every day one step closer to your dream.' },
  { es: 'El que no arriesga, no gana.', en: 'Nothing ventured, nothing gained.' },
  { es: 'La práctica hace al maestro.', en: 'Practice makes perfect.' },
  { es: 'Poco a poco se va lejos.', en: 'Little by little, you go far.' },
  { es: 'Querer es poder.', en: 'Where there\'s a will, there\'s a way.' },
  { es: 'No hay mal que por bien no venga.', en: 'Every cloud has a silver lining.' },
  { es: 'El saber no ocupa lugar.', en: 'Knowledge takes up no space.' },
  { es: 'Más vale tarde que nunca.', en: 'Better late than never.' },
  { es: 'Dime con quién andas y te diré quién eres.', en: 'Tell me who your friends are, and I\'ll tell you who you are.' },
  { es: 'A mal tiempo, buena cara.', en: 'Put on a brave face in hard times.' },
];

// ============================================================
// Word of the Day
// ============================================================
const WOTD_LIST = [
  { es: 'amanecer', en: 'sunrise / to dawn', example: 'El amanecer en Valencia es precioso.' },
  { es: 'sonreír', en: 'to smile', example: '¡Siempre hay que sonreír!' },
  { es: 'acogedor', en: 'cozy / welcoming', example: 'Este café es muy acogedor.' },
  { es: 'estrenar', en: 'to use/wear for the first time', example: 'Hoy estreno zapatos nuevos.' },
  { es: 'madrugador', en: 'early riser', example: 'Soy muy madrugador, me levanto a las 6.' },
  { es: 'atardecer', en: 'sunset / dusk', example: 'El atardecer en la playa es mágico.' },
  { es: 'disfrutar', en: 'to enjoy', example: '¡Disfruta de la vida en Valencia!' },
  { es: 'echar de menos', en: 'to miss (someone/something)', example: 'Echo de menos a mi familia.' },
  { es: 'aprovechar', en: 'to take advantage of / make the most of', example: '¡Aprovecha el buen tiempo!' },
  { es: 'quedar', en: 'to meet up / to remain', example: '¿Quedamos mañana para tomar un café?' },
  { es: 'mola', en: 'cool (slang)', example: '¡Tu camiseta mola mucho!' },
  { es: 'pasarlo bien', en: 'to have a good time', example: 'Anoche lo pasamos muy bien.' },
  { es: 'maravilla', en: 'wonder / marvel', example: 'Valencia es una maravilla.' },
  { es: 'imprescindible', en: 'essential / must-have', example: 'La paella es imprescindible en Valencia.' },
];

// ============================================================
// Spanish Typing Speed — Leveled System
// ============================================================
const TYPING_LEVELS = [
  {
    id: 1, name: 'Primeros Pasos', nameEn: 'First Steps',
    description: 'Simple greetings and short phrases',
    icon: '🌱', color: 'var(--a1-color)',
    requiredWPM: 8, requiredAccuracy: 70,
    phrases: [
      'Hola, ¿cómo estás?',
      'Buenos días.',
      'Me llamo Mamoune.',
      'Soy de Valencia.',
      'Mucho gusto.',
    ],
  },
  {
    id: 2, name: 'Saludos', nameEn: 'Greetings',
    description: 'Common greetings and introductions',
    icon: '👋', color: 'var(--a1-color)',
    requiredWPM: 12, requiredAccuracy: 75,
    phrases: [
      'Buenos días, ¿cómo estás hoy?',
      'Buenas tardes, me llamo Mamoune.',
      'Hola, soy nuevo en Valencia.',
      'Encantado de conocerte.',
      '¿De dónde eres tú?',
    ],
  },
  {
    id: 3, name: 'Vida Diaria', nameEn: 'Daily Life',
    description: 'Everyday sentences about daily routines',
    icon: '☀️', color: 'var(--a1-color)',
    requiredWPM: 15, requiredAccuracy: 78,
    phrases: [
      'Quiero un café con leche, por favor.',
      'Mi familia es muy importante para mí.',
      'Tengo veinticinco años y vivo en España.',
      'Me gusta mucho aprender español.',
      'Los domingos comemos paella en familia.',
    ],
  },
  {
    id: 4, name: 'En la Ciudad', nameEn: 'In the City',
    description: 'Navigating streets and places in Valencia',
    icon: '🏙️', color: 'var(--a2-color)',
    requiredWPM: 18, requiredAccuracy: 80,
    phrases: [
      'El mercado central tiene frutas frescas y verduras.',
      'Valencia es la tercera ciudad más grande de España.',
      'La playa de la Malvarrosa está muy cerca del centro.',
      '¿Dónde está la estación de metro más cercana?',
      'Necesito comprar un billete de autobús, por favor.',
    ],
  },
  {
    id: 5, name: 'Gastronomía', nameEn: 'Gastronomy',
    description: 'Food, restaurants, and Valencian cuisine',
    icon: '🍊', color: 'var(--a2-color)',
    requiredWPM: 20, requiredAccuracy: 82,
    phrases: [
      'La horchata es una bebida típica valenciana muy refrescante.',
      'La paella valenciana se prepara con arroz, pollo y verduras.',
      'Me gustaría reservar una mesa para dos personas esta noche.',
      'El agua de Valencia es un cóctel delicioso con zumo de naranja.',
      'En el mercado central puedes encontrar productos frescos cada día.',
    ],
  },
  {
    id: 6, name: 'Cultura y Fiestas', nameEn: 'Culture & Festivals',
    description: 'Valencian traditions, festivals, and culture',
    icon: '🎆', color: 'var(--b1-color)',
    requiredWPM: 22, requiredAccuracy: 84,
    phrases: [
      'Las Fallas de Valencia son una fiesta tradicional que se celebra en marzo.',
      'Durante las Fallas, los artistas construyen monumentos enormes de cartón.',
      'La Tomatina es un festival famoso donde la gente se lanza tomates.',
      'El Tribunal de las Aguas es la institución de justicia más antigua de Europa.',
      'La Ciudad de las Artes y las Ciencias es un complejo arquitectónico impresionante.',
    ],
  },
  {
    id: 7, name: 'Viajando', nameEn: 'Traveling',
    description: 'Conversations about travel, transport, and tourism',
    icon: '✈️', color: 'var(--b1-color)',
    requiredWPM: 25, requiredAccuracy: 85,
    phrases: [
      'Mañana por la mañana voy a visitar la Ciudad de las Artes y las Ciencias.',
      'El tren de alta velocidad conecta Valencia con Madrid en menos de dos horas.',
      'Me gustaría alquilar una bicicleta para pasear por el antiguo cauce del río Turia.',
      'El aeropuerto de Valencia está situado a unos diez kilómetros del centro de la ciudad.',
      'Los jardines del Turia son el parque urbano más grande de España y son perfectos para correr.',
    ],
  },
  {
    id: 8, name: 'Conversación Avanzada', nameEn: 'Advanced Conversation',
    description: 'Complex sentences with subjunctive and advanced grammar',
    icon: '💬', color: 'var(--b2-color)',
    requiredWPM: 28, requiredAccuracy: 86,
    phrases: [
      'Aunque llueva mañana, iremos a la playa porque queremos disfrutar del mar Mediterráneo.',
      'Si tuviera más tiempo libre, me gustaría aprender a cocinar platos típicos valencianos.',
      'Es importante que practiques español todos los días para mejorar tu fluidez y pronunciación.',
      'El médico me recomendó que hiciera ejercicio al menos tres veces por semana para estar sano.',
      'Cuando era niño, solía ir a la playa con mis abuelos durante las vacaciones de verano.',
    ],
  },
  {
    id: 9, name: 'Prosa Literaria', nameEn: 'Literary Prose',
    description: 'Longer literary and descriptive passages',
    icon: '📚', color: 'var(--b2-color)',
    requiredWPM: 30, requiredAccuracy: 88,
    phrases: [
      'El atardecer pintaba el cielo de tonos anaranjados y rosados sobre la superficie tranquila del mar Mediterráneo.',
      'Las calles del barrio del Carmen están llenas de historia, arte urbano y pequeñas tiendas de artesanía local.',
      'Mientras paseaba por el mercado central, el aroma de las especias y las flores frescas llenaba el aire de la mañana.',
      'La tradición de tomar horchata con fartons en una horchatería valenciana es una experiencia que todo visitante debe probar.',
      'Los naranjos en flor perfuman las avenidas de Valencia durante la primavera, creando un ambiente mágico e inolvidable.',
    ],
  },
  {
    id: 10, name: 'Maestro del Teclado', nameEn: 'Keyboard Master',
    description: 'The ultimate challenge — long, complex Spanish paragraphs',
    icon: '👑', color: 'var(--gold)',
    requiredWPM: 35, requiredAccuracy: 90,
    phrases: [
      'Valencia no es solo una ciudad hermosa con playas increíbles, sino también un lugar donde la historia, la cultura y la modernidad se encuentran en perfecta armonía.',
      'Aprender un nuevo idioma es como abrir una puerta a otro mundo lleno de oportunidades, amistades y experiencias que transforman nuestra manera de ver la vida.',
      'Cada mañana, cuando el sol sale sobre el Mediterráneo e ilumina las calles de Valencia, siento una profunda gratitud por poder vivir en esta ciudad maravillosa.',
      'La práctica constante, la paciencia y la dedicación son las tres claves fundamentales para dominar cualquier idioma, especialmente uno tan rico y variado como el español.',
      'En las noches de verano, los valencianos disfrutan de largas cenas al aire libre en las terrazas de los restaurantes, compartiendo historias, risas y deliciosa comida mediterránea.',
    ],
  },
];

const CORRECT_WORDS = ['¡Muy bien!', '¡Excelente!', '¡Genial!', '¡Perfecto!', '¡Increíble!', '¡Bravo!', '¡Fantástico!', '¡Correcto!'];
const WRONG_WORDS = ['¡Falta!', '¡Error!', '¡Cuidado!', '¡Otra vez!', '¡Intenta!'];

// ============================================================
// MAIN APP COMPONENT
// ============================================================
export default function DashboardApp({ user }) {
  const [view, setView] = useState('dashboard');
  const [viewData, setViewData] = useState(null);
  const [userData, setUserData] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lessonStep, setLessonStep] = useState(0);

  // Load user data on mount
  useEffect(() => {
    loadUserData();
    loadLeaderboard();
    window.speechSynthesis && window.speechSynthesis.getVoices();
  }, []);

  async function loadUserData() {
    try {
      const res = await fetch('/api/progress');
      if (res.ok) {
        const data = await res.json();
        setUserData(data);
      }
    } catch {}
  }

  async function loadLeaderboard() {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) setLeaderboard(await res.json());
    } catch {}
  }

  async function saveProgress(updates) {
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const { data } = await res.json();
        setUserData(data);
      }
    } catch {}
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  }

  function navigate(newView, data = null) {
    setView(newView);
    setViewData(data);
    setLessonStep(0);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  }

  function getLevelData(levelId) {
    if (levelId === 'a1') return A1_DATA;
    return ALL_LEVELS[levelId] || null;
  }

  function isLessonCompleted(levelId, dayId) {
    return userData?.progress?.[levelId]?.completed?.includes(dayId) || false;
  }

  function getNextLesson() {
    for (const lvl of ['a1', 'a2', 'b1', 'b2']) {
      if (!userData?.unlockedLevels?.includes(lvl)) continue;
      const data = getLevelData(lvl);
      if (!data) continue;
      for (const week of data.weeks) {
        for (const day of week.days) {
          if (!isLessonCompleted(lvl, day.id)) return { level: lvl, day };
        }
      }
    }
    return null;
  }

  function completeLesson(levelId, dayId) {
    if (!userData) return;
    const progress = { ...userData.progress };
    if (!progress[levelId]) progress[levelId] = { completed: [], quizScores: {} };
    if (!progress[levelId].completed.includes(dayId)) {
      progress[levelId].completed.push(dayId);
    }

    const newXP = (userData.totalXP || 0) + 100;
    const today = new Date().toISOString().split('T')[0];
    const streak = userData.lastActive === today ? userData.streak : (userData.streak || 0) + 1;

    // Check if level is complete
    const unlocked = [...(userData.unlockedLevels || ['a1'])];
    const levelOrder = ['a1', 'a2', 'b1', 'b2'];
    const currentIdx = levelOrder.indexOf(levelId);
    const requiredDays = getLevelData(levelId)?.totalDays || 21;
    if (progress[levelId].completed.length >= requiredDays && currentIdx < 3) {
      const nextLevel = levelOrder[currentIdx + 1];
      if (!unlocked.includes(nextLevel)) unlocked.push(nextLevel);
    }

    saveProgress({ totalXP: newXP, streak, lastActive: today, progress, unlockedLevels: unlocked });
    playSound('levelup');
    showConfetti();
    loadLeaderboard();
  }

  function showConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);
    const colors = ['#E07545', '#D4943A', '#5B9A6F', '#4A7FB5', '#8B6DAF', '#C4122F'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 2 + 's';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      container.appendChild(piece);
    }
    setTimeout(() => container.remove(), 4000);
  }

  // ---- COUNTDOWN ----
  function getCountdown() {
    const move = new Date(userData?.startDate || userData?.moveDate || '2026-06-18');
    const now = new Date();
    const diff = move - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
    };
  }

  const todayQuote = QUOTES[new Date().getDate() % QUOTES.length];
  const todayWOTD = WOTD_LIST[new Date().getDate() % WOTD_LIST.length];
  const countdown = getCountdown();
  const totalLessons = userData ? Object.values(userData.progress || {}).reduce((t, l) => t + (l.completed?.length || 0), 0) : 0;

  // ============================================================
  // SIDEBAR COMPONENT
  // ============================================================
  function renderSidebar() {
    return (
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <a className="sidebar-logo" href="#" onClick={(e) => { e.preventDefault(); navigate('dashboard'); }}>
          <span className="logo-icon">🇪🇸</span>
          <span className="logo-text">EspañolYa!</span>
        </a>
        <nav className="sidebar-nav">
          <div className="nav-section-title">Learning</div>
          <a className={`nav-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}>
            <span className="nav-icon">🏠</span> Dashboard
          </a>
          {['a1', 'a2', 'b1', 'b2'].map(lvl => {
            const unlocked = lvl === 'a1' || userData?.unlockedLevels?.includes(lvl);
            const names = { a1: 'A1 — Acceso', a2: 'A2 — Plataforma', b1: 'B1 — Umbral', b2: 'B2 — Avanzado' };
            return (
              <a key={lvl} className={`nav-item ${!unlocked ? 'locked' : ''} ${view === 'level' && viewData?.id === lvl ? 'active' : ''}`}
                onClick={() => unlocked && navigate('level', getLevelData(lvl))}>
                <span className={`nav-level-dot ${lvl}`}></span>
                {names[lvl]}
                {!unlocked && <span className="nav-icon" style={{ marginLeft: 'auto' }}>🔒</span>}
              </a>
            );
          })}
          <div className="nav-section-title">Tools</div>
          <a className={`nav-item ${view === 'reading' ? 'active' : ''}`} onClick={() => navigate('reading')}>
            <span className="nav-icon">📖</span> Reading
          </a>
          <a className={`nav-item ${view === 'exams' ? 'active' : ''}`} onClick={() => navigate('exams')}>
            <span className="nav-icon">📝</span> Final Exams
          </a>
          <a className={`nav-item ${view === 'typing' ? 'active' : ''}`} onClick={() => navigate('typing')}>
            <span className="nav-icon">⌨️</span> Typing Speed
          </a>
          <a className={`nav-item ${view === 'leaderboard' ? 'active' : ''}`} onClick={() => { loadLeaderboard(); navigate('leaderboard'); }}>
            <span className="nav-icon">🏆</span> Leaderboard
          </a>
          <a className={`nav-item ${view === 'progress' ? 'active' : ''}`} onClick={() => navigate('progress')}>
            <span className="nav-icon">📊</span> Progress
          </a>
          <a className={`nav-item ${view === 'certificates' ? 'active' : ''}`} onClick={() => navigate('certificates')}>
            <span className="nav-icon">🎓</span> Certificates
          </a>
        </nav>
        <div className="sidebar-user">
          <div className="user-avatar">{user.avatar}</div>
          <div>
            <div className="user-name">{user.name}</div>
            <div className="user-level">{totalLessons} lessons</div>
          </div>
        </div>
        <div style={{ padding: '0 24px 24px', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--orange)', textAlign: 'center' }}>
          Created by Mamoune Essaghir
        </div>
      </aside>
    );
  }

  // ============================================================
  // TOP BAR
  // ============================================================
  function renderTopbar() {
    const titles = { dashboard: 'Dashboard', level: viewData?.name || 'Level', lesson: 'Lesson', progress: 'Progress', certificates: 'Certificates', typing: 'Spanish Typing', leaderboard: 'Leaderboard', exams: 'Official Exams' };
    return (
      <header className="topbar">
        <div className="topbar-left">
          <button className="fab-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <span className="topbar-title">{titles[view] || 'EspañolYa!'}</span>
        </div>
        <div className="topbar-right">
          <span className={`streak-badge ${(userData?.streak || 0) > 0 ? 'active' : ''}`}>
            <span className="streak-flame">🔥</span> {userData?.streak || 0}
          </span>
          <span className="xp-badge">⭐ {userData?.totalXP || 0} XP</span>
          <button className="btn btn-sm btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      </header>
    );
  }

  // ============================================================
  // DASHBOARD VIEW
  // ============================================================
  function renderDashboard() {
    if (userData && !userData.startDateSetup) {
      return (
        <div className="content-area animate-fade-in flex-center" style={{ minHeight: '80vh' }}>
          <div className="card text-center" style={{ maxWidth: 500, position: 'relative', overflow: 'hidden' }}>
            <img src="/assets/icons8-paella-96.png" style={{ position: 'absolute', top: -10, left: -10, width: 60, opacity: 0.1 }} alt="paella" />
            <img src="/assets/icons8-guitarist-96.png" style={{ position: 'absolute', bottom: -10, right: -10, width: 80, opacity: 0.1 }} alt="guitarist" />
            <img src="/assets/student1.png" style={{ width: 150, marginBottom: 16, position: 'relative', zIndex: 1 }} alt="student" />
            <h2 style={{ marginBottom: '8px', position: 'relative', zIndex: 1 }}>¡Bienvenido a EspañolYa!</h2>
            <p className="text-secondary mb-3" style={{ position: 'relative', zIndex: 1 }}>When do you plan to move to Spain or start learning?</p>
            <input type="date" id="start-date-input" className="writing-textarea mb-3" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }} />
            <button className="btn btn-primary w-100" style={{ padding: '12px', position: 'relative', zIndex: 1 }} onClick={() => {
              const val = document.getElementById('start-date-input').value;
              if (val) saveProgress({ startDateSetup: true, startDate: val });
            }}>🚀 Start My Journey</button>
            <p style={{ marginTop: '16px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--orange)', position: 'relative', zIndex: 1 }}>Created by Mamoune Essaghir</p>
          </div>
        </div>
      );
    }
    const next = getNextLesson();
    return (
      <div className="content-area animate-fade-in">
        {/* Hero */}
        <div className="dashboard-hero" style={{ position: 'relative', overflow: 'hidden' }}>
          <img src="/assets/student2.png" className="hero-image" alt="student hero" />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p className="hero-greeting">
              {new Date().getHours() < 12 ? 'Buenos días' : new Date().getHours() < 20 ? 'Buenas tardes' : 'Buenas noches'}
            </p>
            <h1 className="hero-title">¡Hola, {user.name}! 👋</h1>
            <p className="hero-subtitle">Your journey to speaking Spanish in Valencia continues. Every lesson is a step closer!</p>
            <div className="hero-stats">
              <div className="hero-stat"><span className="hero-stat-value">🔥 {userData?.streak || 0}</span><span className="hero-stat-label">Day Streak</span></div>
              <div className="hero-stat"><span className="hero-stat-value">⭐ {userData?.totalXP || 0}</span><span className="hero-stat-label">Total XP</span></div>
              <div className="hero-stat"><span className="hero-stat-value">📚 {totalLessons}</span><span className="hero-stat-label">Lessons Done</span></div>
            </div>
            <div className="countdown-container">
              <div className="countdown-item"><div className="countdown-value">{countdown.days}</div><div className="countdown-label">Days</div></div>
              <div className="countdown-item"><div className="countdown-value">{countdown.hours}</div><div className="countdown-label">Hours</div></div>
              <div className="countdown-item"><div className="countdown-value">{countdown.minutes}</div><div className="countdown-label">Mins</div></div>
              <div className="countdown-item" style={{ background: 'var(--orange-dim)', borderColor: 'rgba(224,117,69,0.15)' }}><div className="countdown-value">🇪🇸</div><div className="countdown-label">Target</div></div>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="quote-card animate-fade-in-up">
          <p className="quote-text">"{todayQuote.es}"</p>
          <p className="quote-translation">— {todayQuote.en}</p>
        </div>

        {/* Word of the Day */}
        <div className="wotd-card animate-fade-in-up">
          <p className="wotd-label">🌟 Word of the Day</p>
          <p className="wotd-word" style={{ cursor: 'pointer' }} onClick={() => speak(todayWOTD.es)}>{todayWOTD.es} 🔊</p>
          <p className="wotd-translation">{todayWOTD.en}</p>
          <p className="wotd-example">"{todayWOTD.example}"</p>
        </div>

        {/* Continue Learning */}
        {next && (
          <div className="card animate-fade-in-up" style={{ marginBottom: 24, cursor: 'pointer', borderColor: 'rgba(224,117,69,0.2)' }}
            onClick={() => navigate('lesson', { level: next.level, day: next.day })}>
            <div className="flex-between">
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Continue Learning</p>
                <h3 style={{ marginBottom: 4 }}>Day {next.day.day}: {next.day.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{next.day.titleEn}</p>
              </div>
              <span style={{ fontSize: '2rem' }}>▶️</span>
            </div>
          </div>
        )}

        {/* Leaderboard mini */}
        {leaderboard.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 12 }}>🏆 Leaderboard</h3>
            <div className="leaderboard">
              {leaderboard.map((u, i) => (
                <div key={u.username} className="leaderboard-row">
                  <span className="leaderboard-rank">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                  <div className="leaderboard-avatar">{u.avatar}</div>
                  <span className="leaderboard-name">{u.name} {u.username === user.username?.toLowerCase() ? '(You)' : ''}</span>
                  <span className="leaderboard-xp">{u.xp} XP</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Level Roadmap */}
        <h2 style={{ marginBottom: 16 }}>Your Roadmap</h2>
        <div className="level-roadmap">
          {[A1_DATA, A2_DATA, B1_DATA, B2_DATA].map(level => {
            const unlocked = level.id === 'a1' || userData?.unlockedLevels?.includes(level.id);
            const completed = userData?.progress?.[level.id]?.completed?.length || 0;
            const pct = Math.round((completed / level.totalDays) * 100);
            return (
              <div key={level.id} className={`level-card ${level.color} ${!unlocked ? 'locked' : ''}`}
                onClick={() => unlocked && navigate('level', getLevelData(level.id))}>
                <div className="level-card-header">
                  <span className={`level-badge ${level.color}`}>{level.id.toUpperCase()}</span>
                  {!unlocked && <span>🔒</span>}
                </div>
                <h3 className="level-card-title">{level.name}</h3>
                <p className="level-card-desc">{level.subtitle}</p>
                <div className="level-card-meta">
                  <span>📚 {level.totalDays} days</span>
                  <span>✅ {completed}/{level.totalDays}</span>
                </div>
                <div className="level-progress">
                  <div className="level-progress-bar">
                    <div className={`level-progress-fill ${level.color}`} style={{ width: `${pct}%` }}></div>
                  </div>
                  <span className="level-progress-text">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Badges */}
        <h2 style={{ marginBottom: 16 }}>Achievements</h2>
        <div className="badges-grid">
          {[
            { id: 'first', icon: '🌱', name: 'First Lesson' },
            { id: 'streak7', icon: '🔥', name: '7-Day Streak' },
            { id: 'a1done', icon: '🟢', name: 'A1 Complete' },
            { id: 'a2done', icon: '🔵', name: 'A2 Complete' },
            { id: 'b1done', icon: '🟣', name: 'B1 Complete' },
            { id: 'b2done', icon: '🟡', name: 'B2 Complete' },
            { id: 'words100', icon: '📖', name: '100 Words' },
            { id: 'perfect', icon: '💎', name: 'Perfect Quiz' },
          ].map(badge => {
            const earned = totalLessons >= 1 && badge.id === 'first';
            return (
              <div key={badge.id} className={`badge-item ${earned ? 'earned' : 'locked'}`}>
                <div className="badge-icon">{badge.icon}</div>
                <div className="badge-name">{badge.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================
  // LEVEL VIEW
  // ============================================================
  function renderLevel() {
    const level = viewData;
    if (!level) return null;
    const completed = userData?.progress?.[level.id]?.completed?.length || 0;
    const pct = Math.round((completed / level.totalDays) * 100);

    return (
      <div className="content-area animate-fade-in">
        <div className="level-detail-header">
          <button className="btn btn-sm btn-secondary mb-2" onClick={() => navigate('dashboard')}>← Back</button>
          <h1 className="level-detail-title">{level.name}</h1>
          <p className="level-detail-desc">{level.description}</p>
          <div className="level-progress mt-2" style={{ maxWidth: 400 }}>
            <div className="level-progress-bar">
              <div className={`level-progress-fill ${level.color}`} style={{ width: `${pct}%` }}></div>
            </div>
            <span className="level-progress-text">{completed}/{level.totalDays} lessons — {pct}%</span>
          </div>
        </div>

        <div className="weeks-container">
          {level.weeks.map(week => {
            const weekCompleted = week.days.filter(d => isLessonCompleted(level.id, d.id)).length;
            return (
              <div key={week.id} className="week-card">
                <div className="week-header">
                  <div className="week-header-left">
                    <span className="week-number" style={{ background: `var(--${level.color}-dim)`, color: `var(--${level.color}-color)` }}>Week {week.number}</span>
                    <span className="week-title">{week.title}</span>
                  </div>
                  <span className="week-progress-mini">{weekCompleted}/{week.days.length}</span>
                </div>
                <div className="week-days">
                  {week.days.map(day => {
                    const done = isLessonCompleted(level.id, day.id);
                    const next = getNextLesson();
                    const isCurrent = next && next.day.id === day.id && next.level === level.id;
                    return (
                      <div key={day.id} className={`day-row ${done ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                        onClick={() => navigate('lesson', { level: level.id, day })}>
                        <div className="day-num">{done ? '✓' : day.day}</div>
                        <div className="day-info">
                          <div className="day-title">{day.title}</div>
                          <div className="day-desc">{day.titleEn}</div>
                        </div>
                        <div className="day-tags">
                          {(day.tags || []).map(tag => <span key={tag} className={`day-tag ${tag}`}>{tag}</span>)}
                        </div>
                        <span className="day-status-icon">{done ? '✅' : isCurrent ? '▶️' : '○'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================
  // LESSON VIEW
  // ============================================================
  function renderLesson() {
    if (!viewData?.day) return null;
    const { level, day } = viewData;
    const sections = [];
    if (day.vocabulary?.length) sections.push('vocab');
    if (day.grammar?.title) sections.push('grammar');
    if (day.reading?.text) sections.push('reading');
    if (day.writing?.prompt) sections.push('writing');
    if (day.spelling?.length) sections.push('spelling');
    if (day.dialogue?.length) sections.push('dialogue');
    if (day.exercises?.length) sections.push('exercises');
    sections.push('complete');

    const currentSection = sections[lessonStep] || 'complete';

    return (
      <div className="content-area animate-fade-in">
        <div className="lesson-container">
          <div className="lesson-header">
            <button className="lesson-back-btn" onClick={() => navigate('level', getLevelData(level))}>←</button>
            <div className="lesson-header-info">
              <p className="lesson-day-label">Day {day.day} · {level.toUpperCase()}</p>
              <h2 className="lesson-title">{day.title}</h2>
            </div>
          </div>

          {/* Progress steps */}
          <div className="lesson-steps">
            {sections.map((s, i) => (
              <div key={i} className={`lesson-step ${i < lessonStep ? 'completed' : ''} ${i === lessonStep ? 'active' : ''}`}
                onClick={() => i <= lessonStep && setLessonStep(i)}></div>
            ))}
          </div>

          {/* Current section */}
          {currentSection === 'vocab' && renderVocab(day)}
          {currentSection === 'grammar' && renderGrammar(day)}
          {currentSection === 'reading' && renderReading(day)}
          {currentSection === 'writing' && renderWriting(day, level)}
          {currentSection === 'spelling' && renderSpelling(day)}
          {currentSection === 'dialogue' && renderDialogue(day)}
          {currentSection === 'exercises' && renderExercises(day, level)}
          {currentSection === 'complete' && renderComplete(day, level)}

          {/* Valencia Tip */}
          {day.valenciaTip?.text && currentSection !== 'complete' && (
            <div className="valencia-tip mt-3">
              <span className="valencia-tip-icon">🍊</span>
              <div className="valencia-tip-content">
                <p className="valencia-tip-title">{day.valenciaTip.title}</p>
                <p className="valencia-tip-text">{day.valenciaTip.text}</p>
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="flex-between mt-3">
            {lessonStep > 0 && <button className="btn btn-secondary" onClick={() => setLessonStep(lessonStep - 1)}>← Previous</button>}
            <div style={{ flex: 1 }}></div>
            {lessonStep < sections.length - 1 && (
              <button className="btn btn-primary" onClick={() => setLessonStep(lessonStep + 1)}>
                Next: {['📖 Vocab', '📝 Grammar', '📕 Reading', '✍️ Writing', '🔤 Spelling', '💬 Dialogue', '🧩 Exercises', '🎉 Complete'][sections.indexOf(sections[lessonStep + 1])] || 'Next'} →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---- Vocab Section ----
  function renderVocab(day) {
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon vocab">📖</div>
          <h3 className="lesson-section-title">Vocabulary</h3>
        </div>
        <div className="vocab-grid">
          {day.vocabulary.map((v, i) => (
            <div key={i} className="vocab-card" onClick={() => speak(v.es, 0.8)}>
              <button className="vocab-speaker" onClick={(e) => { e.stopPropagation(); speak(v.es, 0.8); }}>🔊</button>
              <div className="vocab-es">{v.es}</div>
              <div className="vocab-en">{v.en}</div>
              {v.phonetic && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>/{v.phonetic}/</div>}
              {v.example && <div className="vocab-example">{v.example}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ---- Grammar Section ----
  function renderGrammar(day) {
    const g = day.grammar;
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon grammar">📝</div>
          <h3 className="lesson-section-title">Grammar</h3>
        </div>
        <div className="grammar-box">
          <h3 style={{ marginBottom: 12 }}>{g.title}</h3>
          <p className="grammar-rule">{g.explanation}</p>
          {g.rules?.length > 0 && (
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              {g.rules.map((r, i) => <li key={i} style={{ marginBottom: 6, fontSize: '0.9rem', lineHeight: 1.6 }}>{r}</li>)}
            </ul>
          )}
          {g.table && (
            <table className="grammar-table">
              <thead><tr>{g.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
              <tbody>{g.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
            </table>
          )}
          {g.examples?.map((ex, i) => (
            <div key={i} className="grammar-example">
              <div className="es" onClick={() => speak(ex.es, 0.8)} style={{ cursor: 'pointer' }}>{ex.es} 🔊</div>
              <div className="en">{ex.en}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ---- Reading Section ----
  function renderReading(day) {
    const [showTranslation, setShowTranslation] = useState(false);
    const [answers, setAnswers] = useState({});
    const r = day.reading;
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon reading">📕</div>
          <h3 className="lesson-section-title">Reading</h3>
        </div>
        <div className="reading-box">
          <h4 style={{ marginBottom: 12 }}>{r.title}</h4>
          <p className="reading-text" onClick={() => speak(r.text, 0.75)} style={{ cursor: 'pointer' }}>{r.text} 🔊</p>
          <button className="reading-toggle" onClick={() => setShowTranslation(!showTranslation)}>
            {showTranslation ? '🔼 Hide' : '🔽 Show'} Translation
          </button>
          {showTranslation && <p className="reading-translation visible">{r.translation}</p>}
          {r.questions?.map((q, i) => (
            <div key={i} className="exercise-card mt-2">
              <p className="exercise-question">{q.q}</p>
              <div className="exercise-options">
                {q.options.map((opt, j) => (
                  <div key={j} className={`exercise-option ${answers[i] === j ? (j === q.correct ? 'correct' : 'wrong') : ''}`}
                    onClick={() => {
                      setAnswers({ ...answers, [i]: j });
                      if (j === q.correct) { playSound('correct'); speak(CORRECT_WORDS[Math.floor(Math.random() * CORRECT_WORDS.length)], 1); }
                      else { playSound('wrong'); speak(WRONG_WORDS[Math.floor(Math.random() * WRONG_WORDS.length)], 1); }
                    }}>
                    <span className="option-letter">{String.fromCharCode(65 + j)}</span> {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ---- Writing Section ----
  function renderWriting(day, level) {
    const [text, setText] = useState('');
    const [showSample, setShowSample] = useState(false);
    const w = day.writing;
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon writing">✍️</div>
          <h3 className="lesson-section-title">Writing</h3>
        </div>
        <div className="writing-box">
          <p className="writing-prompt">{w.prompt}</p>
          {w.hints?.length > 0 && (
            <div className="writing-hints">
              {w.hints.map((h, i) => <span key={i} className="writing-hint" onClick={() => setText(prev => prev + (prev ? ' ' : '') + h)}>{h}</span>)}
            </div>
          )}
          <textarea className="writing-textarea mt-2" placeholder="Write your answer in Spanish..." value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={() => text && saveProgress({ writing: { [`${level}_${day.id}`]: text } })} />
          <button className="btn btn-sm btn-secondary mt-1" onClick={() => setShowSample(!showSample)}>
            {showSample ? 'Hide' : 'Show'} Sample Answer
          </button>
          {showSample && <div className="writing-sample visible mt-1">{w.sampleAnswer}</div>}
        </div>
      </div>
    );
  }

  // ---- Spelling Section ----
  function renderSpelling(day) {
    const [currentWord, setCurrentWord] = useState(0);
    const [inputs, setInputs] = useState([]);
    const [checked, setChecked] = useState(false);
    const word = day.spelling[currentWord];
    if (!word) return null;

    const initInputs = () => {
      setInputs(Array(word.word.length).fill(''));
      setChecked(false);
    };

    if (inputs.length !== word.word.length && !checked) initInputs();

    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon spelling">🔤</div>
          <h3 className="lesson-section-title">Spelling ({currentWord + 1}/{day.spelling.length})</h3>
        </div>
        <div className="spelling-box">
          <div className="spelling-word">
            <button className="play-btn" onClick={() => speak(word.word, 0.7)}>🔊</button>
            <p className="instruction">Listen and spell: <strong>{word.hint}</strong></p>
          </div>
          <div className="spelling-input-container">
            {inputs.map((val, i) => (
              <input key={i} className={`spelling-char-input ${checked ? (val.toLowerCase() === word.word[i]?.toLowerCase() ? 'correct' : 'wrong') : ''}`}
                value={val} maxLength={1}
                onChange={(e) => {
                  const newInputs = [...inputs];
                  newInputs[i] = e.target.value;
                  setInputs(newInputs);
                  if (e.target.value && i < inputs.length - 1) {
                    const next = e.target.parentElement?.children[i + 1];
                    if (next) next.focus();
                  }
                }} />
            ))}
          </div>
          <div className="flex-center" style={{ gap: 8 }}>
            <button className="btn btn-primary btn-sm" onClick={() => {
              setChecked(true);
              const correct = inputs.join('').toLowerCase() === word.word.toLowerCase();
              if (correct) { playSound('correct'); speak('¡Correcto!'); } else { playSound('wrong'); speak('¡Intenta otra vez!'); }
            }}>Check</button>
            {currentWord < day.spelling.length - 1 && (
              <button className="btn btn-secondary btn-sm" onClick={() => { setCurrentWord(currentWord + 1); setInputs([]); setChecked(false); }}>Next Word →</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---- Dialogue Section ----
  function renderDialogue(day) {
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon dialogue">💬</div>
          <h3 className="lesson-section-title">Dialogue</h3>
        </div>
        <div className="dialogue-box">
          {day.dialogue.map((line, i) => (
            <div key={i} className="dialogue-line" style={{ flexDirection: line.speaker === 'B' ? 'row-reverse' : 'row' }}>
              <div className={`dialogue-avatar person-${line.speaker.toLowerCase()}`}>{line.speaker === 'A' ? '👤' : '🙋'}</div>
              <div className="dialogue-bubble" onClick={() => speak(line.es, 0.8)} style={{ cursor: 'pointer' }}>
                <div className="speaker-name">{line.name}</div>
                <div className="spanish">{line.es} 🔊</div>
                <div className="english">{line.en}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ---- Exercises Section ----
  function renderExercises(day, level) {
    const [answers, setAnswers] = useState({});
    return (
      <div className="lesson-section">
        <div className="lesson-section-header">
          <div className="lesson-section-icon exercise">🧩</div>
          <h3 className="lesson-section-title">Exercises</h3>
        </div>
        {day.exercises.map((ex, i) => (
          <div key={i} className="exercise-card">
            <span className="exercise-type">{ex.type === 'multiple_choice' ? 'Multiple Choice' : 'Fill in the Blank'}</span>
            <p className="exercise-question">{ex.question}</p>
            {ex.type === 'multiple_choice' ? (
              <div className="exercise-options">
                {ex.options.map((opt, j) => (
                  <div key={j} className={`exercise-option ${answers[i] === j ? (j === ex.correct ? 'correct' : 'wrong') : ''}`}
                    onClick={() => {
                      if (answers[i] !== undefined) return;
                      setAnswers({ ...answers, [i]: j });
                      if (j === ex.correct) { playSound('correct'); speak(CORRECT_WORDS[Math.floor(Math.random() * CORRECT_WORDS.length)]); saveProgress({ totalXP: (userData?.totalXP || 0) + 20 }); }
                      else { playSound('wrong'); speak(WRONG_WORDS[Math.floor(Math.random() * WRONG_WORDS.length)]); }
                    }}>
                    <span className="option-letter">{String.fromCharCode(65 + j)}</span> {opt}
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <input className="exercise-input" placeholder={ex.hint || 'Type your answer...'} id={`ex-${i}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = e.target.value.trim().toLowerCase();
                      const correct = ex.answer.toLowerCase().includes(val) || val === ex.answer.toLowerCase();
                      setAnswers({ ...answers, [i]: correct ? 'correct' : 'wrong' });
                      if (correct) { playSound('correct'); speak('¡Muy bien!'); saveProgress({ totalXP: (userData?.totalXP || 0) + 20 }); }
                      else { playSound('wrong'); speak('¡Falta!'); }
                    }
                  }} />
                {answers[i] && (
                  <div className={`exercise-feedback ${answers[i]}`}>
                    {answers[i] === 'correct' ? '✅ ¡Correcto!' : `❌ Answer: ${ex.answer}`}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // ---- Complete Section ----
  function renderComplete(day, level) {
    return (
      <div className="lesson-section">
        <div className="lesson-complete">
          <div className="lesson-complete-icon animate-float">🎉</div>
          <h2 className="lesson-complete-title">¡Lección Completada!</h2>
          <p className="lesson-complete-xp">+100 XP</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Day {day.day}: {day.title}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-success btn-lg" onClick={() => {
              completeLesson(level, day.id);
              navigate('level', getLevelData(level));
            }}>✅ Finish Lesson</button>
            <button className="btn btn-secondary" onClick={() => navigate('dashboard')}>🏠 Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // TYPING SPEED VIEW
  // ============================================================
  function renderTypingSpeed() {
    return <TypingSpeedGame />;
  }

  // ============================================================
  // LEADERBOARD VIEW
  // ============================================================
  function renderLeaderboard() {
    return (
      <div className="content-area animate-fade-in">
        <h1 style={{ marginBottom: 24 }}>🏆 Leaderboard</h1>
        <div className="leaderboard">
          {leaderboard.map((u, i) => (
            <div key={u.username} className="leaderboard-row" style={{ padding: 20 }}>
              <span className="leaderboard-rank" style={{ fontSize: '1.5rem' }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
              <div className="leaderboard-avatar" style={{ width: 48, height: 48, fontSize: '1rem' }}>{u.avatar}</div>
              <div style={{ flex: 1 }}>
                <div className="leaderboard-name" style={{ fontSize: '1.1rem' }}>{u.name} {u.username === user.username?.toLowerCase() ? '(You)' : ''}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>🔥 {u.streak} streak · 📚 {u.lessonsCompleted} lessons</div>
              </div>
              <span className="leaderboard-xp" style={{ fontSize: '1.2rem' }}>{u.xp} XP</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ============================================================
  // PROGRESS VIEW
  // ============================================================
  function renderProgress() {
    return (
      <div className="content-area animate-fade-in">
        <h1 style={{ marginBottom: 24 }}>📊 Your Progress</h1>
        <div className="progress-grid">
          {[A1_DATA, A2_DATA, B1_DATA, B2_DATA].map(level => {
            const completed = userData?.progress?.[level.id]?.completed?.length || 0;
            const pct = Math.round((completed / level.totalDays) * 100);
            const circumference = 2 * Math.PI * 52;
            const offset = circumference - (pct / 100) * circumference;
            const colors = { a1: 'var(--a1-color)', a2: 'var(--a2-color)', b1: 'var(--b1-color)', b2: 'var(--b2-color)' };
            return (
              <div key={level.id} className="card">
                <div className="progress-ring-container">
                  <div className="progress-ring">
                    <svg width="120" height="120">
                      <circle className="ring-bg" cx="60" cy="60" r="52" />
                      <circle className="ring-fill" cx="60" cy="60" r="52"
                        stroke={colors[level.id]} strokeDasharray={circumference} strokeDashoffset={offset} />
                    </svg>
                    <div className="ring-text">
                      <div className="ring-value">{pct}%</div>
                      <div className="ring-label">{level.id.toUpperCase()}</div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3>{level.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.85rem' }}>{completed}/{level.totalDays} lessons</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================
  // CERTIFICATES VIEW
  // ============================================================
  function renderCertificates() {
    const levels = [A1_DATA, A2_DATA, B1_DATA, B2_DATA];
    return (
      <div className="content-area animate-fade-in">
        <h1 style={{ marginBottom: 24 }}>🎓 Your Certificates</h1>
        {levels.map(level => {
          const completed = userData?.progress?.[level.id]?.completed?.length || 0;
          const pct = Math.round((completed / level.totalDays) * 100);
          if (pct < 100) return (
            <div key={level.id} className="card mb-3" style={{ textAlign: 'center', opacity: 0.5 }}>
              <p style={{ fontSize: '2rem' }}>🔒</p>
              <h3>{level.name}</h3>
              <p className="text-muted">{pct}% complete — keep going!</p>
            </div>
          );
          return (
            <div key={level.id} className="certificate-container mb-3">
              <div className="certificate-frame">
                <p className="certificate-seal">🏅</p>
                <h2 className="certificate-title">Certificate of Achievement</h2>
                <p className="certificate-subtitle">Instituto Cervantes — CEFR Standard</p>
                <p className="certificate-name">{user.name}</p>
                <p className="certificate-level">has completed <strong>{level.name}</strong></p>
                <div className="certificate-details">
                  <div className="certificate-detail"><div className="certificate-detail-value">{level.totalDays}</div><div className="certificate-detail-label">Lessons</div></div>
                  <div className="certificate-detail"><div className="certificate-detail-value">{level.totalDays * 100}</div><div className="certificate-detail-label">XP Earned</div></div>
                </div>
                <p className="certificate-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>EspañolYa! · {new Date().toLocaleDateString()}</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--orange)' }}>Created by Mamoune Essaghir</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ============================================================
  // READING VIEW
  // ============================================================
  function renderReading() {
    return (
      <div className="content-area animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
          <h1 style={{ margin: 0 }}>📖 Literatura y Poesía</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Sumérgete en extractos de la literatura y poesía española e hispanoamericana.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {READING_DATA.map((book) => (
            <div key={book.id} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div className="flex-between mb-2">
                <span className="level-badge" style={{ background: 'var(--orange-dim)', color: 'var(--orange-dark)', padding: '2px 8px', borderRadius: '12px' }}>{book.level}</span>
                <span className="text-muted" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{book.genre}</span>
              </div>
              <h3 style={{ marginBottom: 4 }}>{book.title}</h3>
              <p className="text-secondary" style={{ fontStyle: 'italic', marginBottom: 12 }}>por {book.author}</p>
              
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                <p style={{ whiteSpace: 'pre-line', lineHeight: 1.6, color: 'var(--text-primary)' }}>{book.extract}</p>
              </div>

              <details>
                <summary style={{ cursor: 'pointer', color: 'var(--orange)', fontWeight: 600 }}>Show Translation</summary>
                <p className="mt-2 text-muted" style={{ whiteSpace: 'pre-line', fontSize: '0.9rem' }}>{book.translation}</p>
              </details>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div id="app">
      {renderSidebar()}
      <div className="main-content">
        {renderTopbar()}
        {view === 'dashboard' && renderDashboard()}
        {view === 'reading' && renderReading()}
        {view === 'level' && renderLevel()}
        {view === 'lesson' && renderLesson()}
        {view === 'typing' && renderTypingSpeed()}
        {view === 'exams' && <ExamSystem user={user} userData={userData} saveProgress={saveProgress} onBack={() => navigate('dashboard')} />}
        {view === 'leaderboard' && renderLeaderboard()}
        {view === 'progress' && renderProgress()}
        {view === 'certificates' && renderCertificates()}
      </div>
      {sidebarOpen && <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 199 }} onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}

// ============================================================
// EXAM SYSTEM
// ============================================================
function ExamSystem({ user, userData, saveProgress, onBack }) {
  const [selectedExam, setSelectedExam] = useState(null);
  const [examState, setExamState] = useState('list'); // list, intro, running, results
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const examsList = Object.values(EXAMS_DATA);

  function startExam(exam) {
    setSelectedExam(exam);
    setExamState('intro');
    setAnswers({});
    setResults(null);
    setCurrentSectionIdx(0);
  }

  function submitExam() {
    // Calculate Score
    let totalScore = 0;
    const sectionScores = {};
    
    selectedExam.sections.forEach(sec => {
      let secScore = 0;
      if (sec.type === 'reading' || sec.type === 'listening' || sec.type === 'grammar') {
        const questions = sec.type === 'reading' ? sec.passages[0].questions : sec.questions;
        const ptsPerQ = sec.points / questions.length;
        questions.forEach((q, i) => {
          if (answers[`${sec.id}_${i}`] === q.correct) secScore += ptsPerQ;
        });
      } else if (sec.type === 'writing') {
        // Simple auto-score for writing based on word count
        const text = answers[sec.id] || '';
        const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
        if (words >= sec.minWords) {
          secScore = sec.points; // Give full points if they met word count
        } else if (words > 0) {
          secScore = Math.floor(sec.points * (words / sec.minWords));
        }
      }
      sectionScores[sec.id] = Math.round(secScore);
      totalScore += secScore;
    });

    totalScore = Math.round(totalScore);
    const passed = totalScore >= selectedExam.passScore;
    
    setResults({ score: totalScore, sectionScores, passed });
    setExamState('results');

    if (passed) {
      // Save exam completion
      const newProgress = { ...userData?.progress };
      if (!newProgress[selectedExam.id]) newProgress[selectedExam.id] = { passed: true, score: totalScore };
      
      saveProgress({
        totalXP: (userData?.totalXP || 0) + 500,
        progress: newProgress
      });
      // Play sound isn't easily accessible without raising up playSound, wait, playSound is global! Yes!
      // But we can't assume playSound is imported, wait, playSound is declared in DashboardApp.js at the top!
    }
  }

  if (examState === 'list') {
    return (
      <div className="content-area animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
          <button className="btn btn-sm btn-secondary" onClick={onBack}>← Back</button>
          <h1 style={{ margin: 0 }}>📝 DELE-Style Exams</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Test your skills with professional, timed exams. Pass to earn your official certificate.</p>
        <div className="grid-2">
          {examsList.map(exam => {
            const hasPassed = userData?.progress?.[exam.id]?.passed;
            const pastScore = userData?.progress?.[exam.id]?.score;
            return (
              <div key={exam.id} className="card" onClick={() => startExam(exam)} style={{ cursor: 'pointer', borderColor: hasPassed ? 'var(--a1-color)' : 'var(--border-subtle)' }}>
                <div className="flex-between mb-2">
                  <span className="level-badge b1" style={{ background: 'var(--b1-dim)' }}>{exam.level}</span>
                  {hasPassed && <span style={{ fontSize: '1.2rem' }}>✅</span>}
                </div>
                <h3>{exam.title}</h3>
                <p className="text-muted mt-1" style={{ fontSize: '0.85rem' }}>{exam.description}</p>
                <div className="mt-3 flex-between">
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Pass: {exam.passScore}%</span>
                  {hasPassed && <span style={{ color: 'var(--a1-color)', fontWeight: 700 }}>Score: {pastScore}%</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (examState === 'intro') {
    return (
      <div className="content-area animate-fade-in">
        <div className="card text-center" style={{ maxWidth: 600, margin: '0 auto', padding: 40 }}>
          <h2 style={{ marginBottom: 16 }}>{selectedExam.title}</h2>
          <p className="text-secondary mb-3">{selectedExam.description}</p>
          <div style={{ textAlign: 'left', background: 'var(--bg-secondary)', padding: 24, borderRadius: 'var(--radius-md)', marginBottom: 32 }}>
            <h4 className="mb-2">Sections:</h4>
            <ul style={{ paddingLeft: 20, color: 'var(--text-muted)' }}>
              {selectedExam.sections.map(s => <li key={s.id} className="mb-1">{s.title} ({s.points} points)</li>)}
            </ul>
          </div>
          <div className="flex-center" style={{ gap: 16 }}>
            <button className="btn btn-secondary" onClick={() => setExamState('list')}>Cancel</button>
            <button className="btn btn-primary" onClick={() => setExamState('running')}>🚀 Empezar Examen</button>
          </div>
        </div>
      </div>
    );
  }

  if (examState === 'results') {
    return (
      <div className="content-area animate-fade-in">
        <div className="card text-center" style={{ maxWidth: 600, margin: '0 auto', padding: 40, borderColor: results.passed ? 'var(--a1-color)' : '#D94F4F' }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>{results.passed ? '🎉' : '💪'}</div>
          <h2>{results.passed ? '¡Aprobado! (Passed)' : 'No Aprobado (Failed)'}</h2>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: results.passed ? 'var(--a1-color)' : '#D94F4F', margin: '16px 0' }}>
            {results.score}%
          </div>
          <p className="text-secondary mb-3">Minimum required: {selectedExam.passScore}%</p>
          
          <div style={{ textAlign: 'left', background: 'var(--bg-secondary)', padding: 24, borderRadius: 'var(--radius-md)', marginBottom: 32 }}>
            <h4 className="mb-2">Section Breakdown:</h4>
            {selectedExam.sections.map(s => (
              <div key={s.id} className="flex-between mb-1" style={{ fontSize: '0.9rem' }}>
                <span className="text-muted">{s.title}</span>
                <strong>{results.sectionScores[s.id]} / {s.points}</strong>
              </div>
            ))}
          </div>

          <div className="flex-center" style={{ gap: 16 }}>
            <button className="btn btn-secondary" onClick={() => setExamState('list')}>Back to Exams</button>
            {!results.passed && <button className="btn btn-primary" onClick={() => startExam(selectedExam)}>Try Again</button>}
          </div>
        </div>
      </div>
    );
  }

  // Running State
  const section = selectedExam.sections[currentSectionIdx];
  const isLast = currentSectionIdx === selectedExam.sections.length - 1;

  function renderRunningSection() {
    if (section.type === 'reading') {
      const p = section.passages[0];
      return (
        <div>
          <div className="reading-box mb-3" style={{ fontSize: '1rem', lineHeight: 1.8 }}>{p.text}</div>
          {p.questions.map((q, i) => (
            <div key={i} className="exercise-card">
              <p className="exercise-question">{i + 1}. {q.q}</p>
              <div className="exercise-options">
                {q.options.map((opt, j) => (
                  <div key={j} className={`exercise-option ${answers[`${section.id}_${i}`] === j ? 'correct' : ''}`}
                    onClick={() => setAnswers({...answers, [`${section.id}_${i}`]: j})}>
                    <span className="option-letter">{String.fromCharCode(65 + j)}</span> {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }
    
    // We assume playSound / speak are globally accessible in this file
    if (section.type === 'listening') {
      return (
        <div>
          <div className="card text-center mb-3 p-4">
            <button className="btn btn-primary btn-lg" onClick={() => window.speechSynthesis && speak(section.audio, 0.9)}>🎧 Play Audio</button>
            <p className="text-muted mt-2" style={{ fontSize: '0.8rem' }}>You can listen as many times as you need.</p>
          </div>
          {section.questions.map((q, i) => (
            <div key={i} className="exercise-card">
              <p className="exercise-question">{i + 1}. {q.q}</p>
              <div className="exercise-options">
                {q.options.map((opt, j) => (
                  <div key={j} className={`exercise-option ${answers[`${section.id}_${i}`] === j ? 'correct' : ''}`}
                    onClick={() => setAnswers({...answers, [`${section.id}_${i}`]: j})}>
                    <span className="option-letter">{String.fromCharCode(65 + j)}</span> {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (section.type === 'grammar') {
      return (
        <div>
          {section.questions.map((q, i) => (
            <div key={i} className="exercise-card">
              <p className="exercise-question">{i + 1}. {q.q}</p>
               <div className="exercise-options">
                {q.options.map((opt, j) => (
                  <div key={j} className={`exercise-option ${answers[`${section.id}_${i}`] === j ? 'correct' : ''}`}
                    onClick={() => setAnswers({...answers, [`${section.id}_${i}`]: j})}>
                    <span className="option-letter">{String.fromCharCode(65 + j)}</span> {opt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (section.type === 'writing') {
      return (
        <div className="writing-box">
          <p className="writing-prompt text-primary" style={{ fontWeight: 600 }}>{section.prompt}</p>
          <p className="text-muted mb-2" style={{ fontSize: '0.8rem' }}>Minimum words: {section.minWords}</p>
          <textarea className="writing-textarea" placeholder="Escribe aquí..." value={answers[section.id] || ''}
            onChange={(e) => setAnswers({...answers, [section.id]: e.target.value})} />
          <p className="text-muted mt-2 text-right" style={{ fontSize: '0.8rem' }}>
            Words: {(answers[section.id] || '').trim().split(/\s+/).filter(w=>w.length>0).length} / {section.minWords}
          </p>
        </div>
      );
    }
  }

  return (
    <div className="content-area animate-fade-in">
      <div className="card mb-3 flex-between">
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{selectedExam.title}</h2>
        <div style={{ display: 'flex', gap: 6 }}>
          {selectedExam.sections.map((s, i) => (
            <div key={s.id} style={{
              width: 12, height: 12, borderRadius: '50%',
              background: i < currentSectionIdx ? 'var(--a1-color)' : i === currentSectionIdx ? 'var(--orange)' : 'var(--border-medium)'
            }} />
          ))}
        </div>
      </div>
      
      <div className="mb-4">
        <h3 className="mb-2" style={{ color: 'var(--orange)' }}>Parte {currentSectionIdx + 1}: {section.title}</h3>
        {renderRunningSection()}
      </div>

      <div className="flex-between">
        {currentSectionIdx > 0 ? (
          <button className="btn btn-secondary" onClick={() => setCurrentSectionIdx(c => c - 1)}>← Previous</button>
        ) : <div></div>}
        
        {isLast ? (
          <button className="btn btn-primary" onClick={submitExam}>✅ Submit Exam</button>
        ) : (
          <button className="btn btn-primary" onClick={() => {
            window.scrollTo(0, 0);
            setCurrentSectionIdx(c => c + 1);
          }}>Next Part →</button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// TYPING SPEED GAME — Leveled System
// ============================================================
function TypingSpeedGame() {
  const [state, setState] = useState('levels'); // levels, playing, results
  const [currentLevel, setCurrentLevel] = useState(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [typingProgress, setTypingProgress] = useState(() => {
    if (typeof window !== 'undefined') {
      try { return JSON.parse(localStorage.getItem('typingProgress') || '{}'); } catch { return {}; }
    }
    return {};
  });
  const [allPhraseResults, setAllPhraseResults] = useState([]);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  function saveTypingProgress(newProgress) {
    setTypingProgress(newProgress);
    if (typeof window !== 'undefined') {
      localStorage.setItem('typingProgress', JSON.stringify(newProgress));
    }
  }

  function isLevelUnlocked(levelId) {
    if (levelId === 1) return true;
    const prevBest = typingProgress[levelId - 1];
    return prevBest?.passed === true;
  }

  function getStars(levelId) {
    const best = typingProgress[levelId];
    if (!best) return 0;
    const level = TYPING_LEVELS.find(l => l.id === levelId);
    if (!level || !best.passed) return 0;
    let stars = 1; // passed = 1 star
    if (best.wpm >= level.requiredWPM * 1.3 && best.accuracy >= level.requiredAccuracy + 5) stars = 2;
    if (best.wpm >= level.requiredWPM * 1.6 && best.accuracy >= 95) stars = 3;
    return stars;
  }

  function startLevel(level) {
    if (!isLevelUnlocked(level.id)) return;
    setCurrentLevel(level);
    setPhraseIndex(0);
    setAllPhraseResults([]);
    startPhrase(level, 0);
  }

  function startPhrase(level, idx) {
    const phrase = level.phrases[idx];
    setText(phrase);
    setTyped('');
    setErrors(0);
    setCorrectStreak(0);
    setFeedback(null);
    setState('playing');
    setStartTime(Date.now());
    setElapsed(0);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setElapsed(Date.now()), 100);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  function endPhrase() {
    clearInterval(timerRef.current);
    const now = Date.now();
    setElapsed(now);
    const seconds = (now - startTime) / 1000;
    const words = typed.length > 0 ? typed.split(' ').filter(w => w).length : 0;
    const phraseWPM = seconds > 0 ? Math.round((words / seconds) * 60) : 0;
    const phraseAcc = typed.length > 0 ? Math.round(((typed.length - errors) / typed.length) * 100) : 100;

    const result = { wpm: phraseWPM, accuracy: phraseAcc, time: Math.round(seconds), errors, phrase: text };
    const newResults = [...allPhraseResults, result];
    setAllPhraseResults(newResults);

    // Check if there are more phrases
    const nextIdx = phraseIndex + 1;
    if (nextIdx < currentLevel.phrases.length) {
      setPhraseIndex(nextIdx);
      // Brief pause then auto-start next phrase
      setTimeout(() => startPhrase(currentLevel, nextIdx), 600);
      playSound('correct');
    } else {
      // Level complete — show results
      setState('results');
      playSound('levelup');
    }
  }

  useEffect(() => { return () => clearInterval(timerRef.current); }, []);

  function handleType(e) {
    const val = e.target.value;
    if (val.length > text.length) return;

    const lastChar = val[val.length - 1];
    const expectedChar = text[val.length - 1];

    if (lastChar === expectedChar) {
      const newStreak = correctStreak + 1;
      setCorrectStreak(newStreak);
      if (newStreak % 5 === 0) {
        const word = CORRECT_WORDS[Math.floor(Math.random() * CORRECT_WORDS.length)];
        speak(word, 1.1);
        setFeedback({ text: word, type: 'correct' });
        setTimeout(() => setFeedback(null), 800);
        playSound('correct');
      }
    } else if (val.length > typed.length) {
      setErrors(errors + 1);
      setCorrectStreak(0);
      const word = WRONG_WORDS[Math.floor(Math.random() * WRONG_WORDS.length)];
      speak(word, 1.1);
      setFeedback({ text: word, type: 'wrong' });
      setTimeout(() => setFeedback(null), 800);
      playSound('wrong');
    }

    setTyped(val);
    if (val === text) endPhrase();
  }

  const timeSeconds = startTime ? ((state === 'results' ? elapsed : Date.now()) - startTime) / 1000 : 0;
  const wordsTyped = typed.split(' ').filter(w => w).length;
  const wpm = timeSeconds > 0 ? Math.round((wordsTyped / timeSeconds) * 60) : 0;
  const accuracy = typed.length > 0 ? Math.round(((typed.length - errors) / typed.length) * 100) : 100;
  const progress = text.length > 0 ? (typed.length / text.length) * 100 : 0;

  // ---- LEVEL SELECTION ----
  if (state === 'levels') {
    const totalStars = TYPING_LEVELS.reduce((t, l) => t + getStars(l.id), 0);
    const completedLevels = TYPING_LEVELS.filter(l => typingProgress[l.id]?.passed).length;
    return (
      <div className="content-area animate-fade-in">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ marginBottom: 8 }}>⌨️ Spanish Typing Speed</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16, maxWidth: 500, margin: '0 auto 16px' }}>
            Master Spanish typing through {TYPING_LEVELS.length} progressive levels. Type faster and more accurately to unlock the next challenge!
          </p>
          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="hero-stat">
              <span className="hero-stat-value">⭐ {totalStars}/{TYPING_LEVELS.length * 3}</span>
              <span className="hero-stat-label">Total Stars</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">🏆 {completedLevels}/{TYPING_LEVELS.length}</span>
              <span className="hero-stat-label">Levels Passed</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {TYPING_LEVELS.map(level => {
            const unlocked = isLevelUnlocked(level.id);
            const best = typingProgress[level.id];
            const stars = getStars(level.id);
            return (
              <div key={level.id}
                className={`card ${!unlocked ? 'locked' : ''}`}
                onClick={() => unlocked && startLevel(level)}
                style={{
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  opacity: unlocked ? 1 : 0.45,
                  filter: !unlocked ? 'grayscale(0.3)' : 'none',
                  borderColor: best?.passed ? level.color : undefined,
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                {/* Level number badge */}
                <div style={{
                  position: 'absolute', top: 12, right: 12,
                  width: 32, height: 32, borderRadius: '50%',
                  background: unlocked ? level.color : 'var(--text-muted)',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.85rem',
                }}>{level.id}</div>

                <div style={{ fontSize: '2rem', marginBottom: 8 }}>{unlocked ? level.icon : '🔒'}</div>
                <h3 style={{ marginBottom: 2, fontSize: '1.1rem' }}>{level.name}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>{level.nameEn}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>{level.description}</p>

                {/* Requirements */}
                <div style={{ display: 'flex', gap: 12, fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                  <span>🎯 {level.requiredWPM}+ WPM</span>
                  <span>✅ {level.requiredAccuracy}%+ Acc.</span>
                  <span>📝 {level.phrases.length} phrases</span>
                </div>

                {/* Stars */}
                <div style={{ fontSize: '1.2rem', letterSpacing: 4, marginBottom: 4 }}>
                  {[1, 2, 3].map(s => (
                    <span key={s} style={{ opacity: s <= stars ? 1 : 0.2 }}>{s <= stars ? '⭐' : '☆'}</span>
                  ))}
                </div>

                {/* Best score */}
                {best && (
                  <div style={{
                    display: 'flex', gap: 12, fontSize: '0.75rem',
                    color: best.passed ? 'var(--a1-color)' : 'var(--text-muted)',
                    background: best.passed ? 'var(--a1-dim)' : 'var(--bg-secondary)',
                    padding: '6px 10px', borderRadius: 'var(--radius-sm)', marginTop: 4,
                  }}>
                    <span>{best.passed ? '✅' : '❌'} Best: {best.wpm} WPM</span>
                    <span>·</span>
                    <span>{best.accuracy}% Acc.</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ---- RESULTS ----
  if (state === 'results' && currentLevel && allPhraseResults.length > 0) {
    const avgWPM = Math.round(allPhraseResults.reduce((t, r) => t + r.wpm, 0) / allPhraseResults.length);
    const avgAccuracy = Math.round(allPhraseResults.reduce((t, r) => t + r.accuracy, 0) / allPhraseResults.length);
    const totalTime = allPhraseResults.reduce((t, r) => t + r.time, 0);
    const totalErrors = allPhraseResults.reduce((t, r) => t + r.errors, 0);
    const passed = avgWPM >= currentLevel.requiredWPM && avgAccuracy >= currentLevel.requiredAccuracy;

    // Save progress
    const prevBest = typingProgress[currentLevel.id];
    const isBetter = !prevBest || avgWPM > (prevBest.wpm || 0) || (avgWPM === prevBest.wpm && avgAccuracy > (prevBest.accuracy || 0));
    if (isBetter || (!prevBest?.passed && passed)) {
      const newProgress = {
        ...typingProgress,
        [currentLevel.id]: {
          wpm: Math.max(avgWPM, prevBest?.wpm || 0),
          accuracy: Math.max(avgAccuracy, prevBest?.accuracy || 0),
          passed: passed || prevBest?.passed || false,
        },
      };
      saveTypingProgress(newProgress);
    }

    const nextLevel = TYPING_LEVELS.find(l => l.id === currentLevel.id + 1);

    return (
      <div className="content-area animate-fade-in">
        <div className="typing-results" style={{ paddingTop: 24 }}>
          <div style={{
            fontSize: '4rem', marginBottom: 8,
            animation: 'float 3s ease-in-out infinite',
          }}>{passed ? '🎉' : '💪'}</div>
          <h2 style={{ marginBottom: 4 }}>{passed ? '¡Nivel Completado!' : '¡Sigue Practicando!'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
            {passed
              ? `You passed Level ${currentLevel.id}: ${currentLevel.name}!`
              : `You need ${currentLevel.requiredWPM} WPM and ${currentLevel.requiredAccuracy}% accuracy to pass.`}
          </p>

          {/* Star rating */}
          {passed && (
            <div style={{ fontSize: '2rem', letterSpacing: 8, marginBottom: 24 }}>
              {(() => {
                let s = 1;
                if (avgWPM >= currentLevel.requiredWPM * 1.3 && avgAccuracy >= currentLevel.requiredAccuracy + 5) s = 2;
                if (avgWPM >= currentLevel.requiredWPM * 1.6 && avgAccuracy >= 95) s = 3;
                return [1, 2, 3].map(n => (
                  <span key={n} style={{ opacity: n <= s ? 1 : 0.2, transition: 'opacity 0.3s', transitionDelay: `${n * 0.2}s` }}>⭐</span>
                ));
              })()}
            </div>
          )}

          {/* Stats grid */}
          <div className="typing-results-grid" style={{ marginBottom: 24 }}>
            <div className="typing-result-item" style={{ borderColor: avgWPM >= currentLevel.requiredWPM ? 'rgba(91,154,111,0.3)' : 'rgba(217,79,79,0.3)' }}>
              <div className="typing-result-value" style={{ color: avgWPM >= currentLevel.requiredWPM ? 'var(--a1-color)' : '#D94F4F' }}>{avgWPM}</div>
              <div className="typing-result-label">Avg WPM (need {currentLevel.requiredWPM})</div>
            </div>
            <div className="typing-result-item" style={{ borderColor: avgAccuracy >= currentLevel.requiredAccuracy ? 'rgba(91,154,111,0.3)' : 'rgba(217,79,79,0.3)' }}>
              <div className="typing-result-value" style={{ color: avgAccuracy >= currentLevel.requiredAccuracy ? 'var(--a1-color)' : '#D94F4F' }}>{avgAccuracy}%</div>
              <div className="typing-result-label">Avg Accuracy (need {currentLevel.requiredAccuracy}%)</div>
            </div>
            <div className="typing-result-item">
              <div className="typing-result-value">{totalTime}s</div>
              <div className="typing-result-label">Total Time</div>
            </div>
            <div className="typing-result-item">
              <div className="typing-result-value">{totalErrors}</div>
              <div className="typing-result-label">Total Errors</div>
            </div>
          </div>

          {/* Per-phrase breakdown */}
          <div style={{ textAlign: 'left', maxWidth: 600, margin: '0 auto 24px' }}>
            <h4 style={{ marginBottom: 12, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Phrase Breakdown</h4>
            {allPhraseResults.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)', marginBottom: 6, fontSize: '0.8rem',
              }}>
                <span style={{ fontWeight: 700, color: 'var(--text-muted)', minWidth: 20 }}>#{i + 1}</span>
                <span style={{ flex: 1, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.phrase}
                </span>
                <span style={{ fontWeight: 700, color: 'var(--orange)' }}>{r.wpm} WPM</span>
                <span style={{ fontWeight: 600, color: r.accuracy >= currentLevel.requiredAccuracy ? 'var(--a1-color)' : '#D94F4F' }}>{r.accuracy}%</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => startLevel(currentLevel)}>🔄 Retry Level</button>
            {passed && nextLevel && (
              <button className="btn btn-success" onClick={() => startLevel(nextLevel)}>
                🚀 Next: Level {nextLevel.id} — {nextLevel.name}
              </button>
            )}
            <button className="btn btn-secondary" onClick={() => setState('levels')}>← All Levels</button>
          </div>
        </div>
      </div>
    );
  }

  // ---- PLAYING ----
  const overallProgress = currentLevel
    ? ((phraseIndex / currentLevel.phrases.length) + (progress / 100 / currentLevel.phrases.length)) * 100
    : 0;

  return (
    <div className="content-area animate-fade-in">
      <div className="typing-header" style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Level info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-sm btn-secondary" onClick={() => { clearInterval(timerRef.current); setState('levels'); }}>←</button>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Level {currentLevel?.id} · Phrase {phraseIndex + 1}/{currentLevel?.phrases.length}
            </div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>
              {currentLevel?.icon} {currentLevel?.name}
            </div>
          </div>
        </div>
        <div className="typing-stats">
          <div className="typing-stat"><div className="typing-stat-value">{wpm}</div><div className="typing-stat-label">WPM</div></div>
          <div className="typing-stat"><div className="typing-stat-value">{accuracy}%</div><div className="typing-stat-label">Accuracy</div></div>
          <div className="typing-stat"><div className="typing-stat-value">{Math.round(timeSeconds)}s</div><div className="typing-stat-label">Time</div></div>
        </div>
      </div>

      {/* Overall level progress */}
      <div className="typing-progress-bar" style={{ maxWidth: 800, margin: '8px auto 0' }}>
        <div className="typing-progress-fill" style={{ width: `${overallProgress}%` }}></div>
      </div>
      <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4, marginBottom: 16 }}>
        🎯 Need: {currentLevel?.requiredWPM}+ WPM · {currentLevel?.requiredAccuracy}%+ Accuracy
      </p>

      <div className="typing-card" style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="typing-text-display">
          {text.split('').map((char, i) => {
            let cls = 'typing-char upcoming';
            if (i < typed.length) cls = typed[i] === char ? 'typing-char correct' : 'typing-char wrong';
            if (i === typed.length) cls = 'typing-char current';
            return <span key={i} className={cls}>{char}</span>;
          })}
        </div>

        <input ref={inputRef} className="typing-input" value={typed} onChange={handleType}
          placeholder="Start typing the Spanish text above..." autoComplete="off" spellCheck="false" />
      </div>

      {/* Phrase progress */}
      <div style={{ maxWidth: 800, margin: '12px auto 0' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {currentLevel?.phrases.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 5, borderRadius: 'var(--radius-full)',
              background: i < phraseIndex ? 'var(--a1-color)' : i === phraseIndex ? 'var(--orange)' : 'var(--bg-secondary)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
      </div>

      {feedback && (
        <div className={`typing-feedback ${feedback.type}`}>{feedback.text}</div>
      )}
    </div>
  );
}
