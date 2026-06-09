import { useState, useEffect } from "react";

const MENTORS = [
  {
    id: 1,
    name: "Laura Vidal",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Laura&backgroundColor=b6e3f4",
    description: "Lleva 8 años en la asociación y es la reina de los eurogames. Le encanta enseñar a gente nueva con paciencia infinita. Si te pierdes con los recursos y las rutas comerciales, ella te guía sin que te sientas mal.",
    games: ["Agricola", "Brass: Birmingham", "Terra Mystica", "Wingspan"],
    email: "laura.vidal@asoc.com",
    discord: "laurav#4321",
    tags: ["eurogame", "estrategia", "familia", "económico"],
  },
  {
    id: 2,
    name: "Marcos Illán",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Marcos&backgroundColor=ffdfbf",
    description: "El narrador del grupo. Si quieres partidas épicas donde la historia importa tanto como ganar, Marcos es tu mentor. Organiza campañas que duran meses y recuerda cada decisión que tomaste.",
    games: ["Gloomhaven", "Pandemic Legacy", "Arkham Horror", "Spirit Island"],
    email: "marcos.illan@asoc.com",
    discord: "MarcosRPG#7890",
    tags: ["narrativo", "campaña", "cooperativo", "temático"],
  },
  {
    id: 3,
    name: "Sofía Reyes",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Sofia&backgroundColor=c0aede",
    description: "Sofía puede explicar cualquier juego en menos de 5 minutos. Especialista en filler y party games, perfecta si buscas risas garantizadas y partidas que no se alarguen más de lo que toca.",
    games: ["Codenames", "Just One", "Dixit", "The Crew"],
    email: "sofia.reyes@asoc.com",
    discord: "sofiaplays#1122",
    tags: ["party", "social", "filler", "familiar"],
  },
  {
    id: 4,
    name: "Diego Pont",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Diego&backgroundColor=d1f4cc",
    description: "Diego es el número uno en juegos de dados y azar controlado. Te enseña a abrazar la incertidumbre y convertirla en estrategia. Perfecto si te gustan las partidas rápidas con mucha tensión.",
    games: ["King of Tokyo", "Sagrada", "Quarriors", "Roll for the Galaxy"],
    email: "diego.pont@asoc.com",
    discord: "DiegoDice#5566",
    tags: ["dados", "azar", "tensión", "rápido"],
  },
  {
    id: 5,
    name: "Ana Torrent",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Ana&backgroundColor=ffd5dc",
    description: "La estratega pura. Ana disfruta de juegos donde cada decisión tiene consecuencias a largo plazo. Sin suerte de por medio, solo cerebro. Te llevará a otro nivel si disfrutas de pensar antes de mover.",
    games: ["Chess", "Puerto Rico", "Twilight Imperium", "Through the Ages"],
    email: "ana.torrent@asoc.com",
    discord: "AnaStrategy#9988",
    tags: ["abstracto", "sin azar", "pesado", "competitivo"],
  },
];

const QUESTIONS = [
  {
    id: "experience",
    question: "¿Cuánta experiencia tienes con los juegos de mesa?",
    options: [
      { label: "Soy nuevo/a, casi no he jugado", value: "nuevo", tags: ["familiar", "filler", "party"] },
      { label: "Conozco los clásicos (Catan, Carcassonne...)", value: "casual", tags: ["eurogame", "familiar", "económico"] },
      { label: "Tengo experiencia y quiero profundizar", value: "medio", tags: ["estrategia", "narrativo", "dados"] },
      { label: "Juego habitualmente y busco retos mayores", value: "avanzado", tags: ["pesado", "sin azar", "campaña", "competitivo"] },
    ],
  },
  {
    id: "vibe",
    question: "¿Qué ambiente buscas en una partida?",
    options: [
      { label: "Risas y caos, que sea divertido sobre todo", value: "party", tags: ["party", "social", "filler"] },
      { label: "Una buena historia, quiero sentirme dentro del juego", value: "narrativo", tags: ["narrativo", "temático", "campaña"] },
      { label: "Que haya estrategia real, quiero pensar", value: "estrategia", tags: ["estrategia", "eurogame", "económico", "sin azar"] },
      { label: "Tensión y emociones, que el azar me sorprenda", value: "tension", tags: ["dados", "azar", "tensión"] },
    ],
  },
  {
    id: "players",
    question: "¿Con cuánta gente sueles jugar?",
    options: [
      { label: "Solo/a o en pareja", value: "pocos", tags: ["abstracto", "sin azar", "estrategia"] },
      { label: "Con 3-4 amigos", value: "medio", tags: ["eurogame", "familiar", "cooperativo"] },
      { label: "Grupo grande, cuantos más mejor", value: "grupo", tags: ["party", "social", "filler"] },
      { label: "Me da igual, me adapto", value: "flexible", tags: ["narrativo", "dados", "temático"] },
    ],
  },
  {
    id: "duration",
    question: "¿Cuánto tiempo quieres dedicar a una partida?",
    options: [
      { label: "Menos de 30 minutos, algo rápido", value: "rapido", tags: ["filler", "party", "rápido", "dados"] },
      { label: "Entre 1 y 2 horas, el punto ideal", value: "medio", tags: ["eurogame", "familiar", "estrategia", "azar"] },
      { label: "3 horas o más, me entrego de lleno", value: "largo", tags: ["pesado", "narrativo", "campaña", "económico"] },
      { label: "Quiero una campaña que dure semanas", value: "campaña", tags: ["campaña", "narrativo", "cooperativo"] },
    ],
  },
  {
    id: "winning",
    question: "¿Qué es lo más importante para ti en un juego?",
    options: [
      { label: "Ganar. Me encanta la competición", value: "competitivo", tags: ["competitivo", "sin azar", "abstracto", "estrategia"] },
      { label: "Cooperar y que todos ganemos juntos", value: "cooperativo", tags: ["cooperativo", "narrativo", "campaña"] },
      { label: "Pasarlo bien, el resultado es lo de menos", value: "social", tags: ["social", "party", "familiar", "filler"] },
      { label: "La experiencia, que sea memorable", value: "experiencia", tags: ["temático", "narrativo", "campaña", "tensión"] },
    ],
  },
  {
    id: "complexity",
    question: "Ante un juego con muchas reglas, ¿qué haces?",
    options: [
      { label: "Me agobio, prefiero algo simple", value: "simple", tags: ["filler", "party", "familiar", "rápido"] },
      { label: "Lo aprendo paso a paso con ayuda", value: "aprendiz", tags: ["eurogame", "familiar", "económico"] },
      { label: "Me gusta el reto de dominar algo complejo", value: "complejo", tags: ["pesado", "estrategia", "sin azar", "campaña"] },
      { label: "Depende del juego, soy flexible", value: "flexible", tags: ["narrativo", "cooperativo", "temático"] },
    ],
  },
];

function matchMentor(answers) {
  const tagScores = {};
  MENTORS.forEach((m) => {
    tagScores[m.id] = 0;
  });

  answers.forEach((answer) => {
    if (!answer) return;
    answer.tags.forEach((tag) => {
      MENTORS.forEach((mentor) => {
        if (mentor.tags.includes(tag)) {
          tagScores[mentor.id] += 1;
        }
      });
    });
  });

  const sorted = [...MENTORS].sort((a, b) => tagScores[b.id] - tagScores[a.id]);
  return sorted[0];
}

const GameDie = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="36" height="36" rx="8" fill="#e8b86d" stroke="#c49a4a" strokeWidth="2"/>
    <circle cx="12" cy="12" r="3" fill="#1a1a2e"/>
    <circle cx="28" cy="12" r="3" fill="#1a1a2e"/>
    <circle cx="20" cy="20" r="3" fill="#1a1a2e"/>
    <circle cx="12" cy="28" r="3" fill="#1a1a2e"/>
    <circle cx="28" cy="28" r="3" fill="#1a1a2e"/>
  </svg>
);

export default function MentorMatcher() {
  const [step, setStep] = useState("welcome");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [mentor, setMentor] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (step === "result") {
      setTimeout(() => setRevealed(true), 600);
    } else {
      setRevealed(false);
    }
  }, [step]);

  function handleStart() {
    setAnimating(true);
    setTimeout(() => {
      setStep("quiz");
      setAnimating(false);
    }, 400);
  }

  function handleSelect(option) {
    setSelected(option);
  }

  function handleNext() {
    if (!selected) return;
    const newAnswers = [...answers, selected];
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
      if (currentQ + 1 < QUESTIONS.length) {
        setAnswers(newAnswers);
        setCurrentQ(currentQ + 1);
        setSelected(null);
      } else {
        const matched = matchMentor(newAnswers);
        setMentor(matched);
        setStep("result");
      }
    }, 350);
  }

  const progress = ((currentQ) / QUESTIONS.length) * 100;

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #1a1a2e; }

        .card-fade { animation: fadeSlide 0.35s ease both; }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .option-btn {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1.5px solid rgba(232,184,109,0.2);
          border-radius: 12px;
          padding: 14px 18px;
          color: #f0e6d3;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 400;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.01em;
        }
        .option-btn:hover {
          background: rgba(232,184,109,0.1);
          border-color: rgba(232,184,109,0.5);
          transform: translateX(4px);
        }
        .option-btn.selected {
          background: rgba(232,184,109,0.18);
          border-color: #e8b86d;
          color: #e8b86d;
          font-weight: 500;
        }

        .next-btn {
          background: #e8b86d;
          color: #1a1a2e;
          border: none;
          border-radius: 10px;
          padding: 13px 32px;
          font-family: 'Cinzel', serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: uppercase;
        }
        .next-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
          transform: none;
        }
        .next-btn:not(:disabled):hover {
          background: #f0c97a;
          transform: translateY(-1px);
          box-shadow: 0 4px 20px rgba(232,184,109,0.3);
        }

        .start-btn {
          background: #e8b86d;
          color: #1a1a2e;
          border: none;
          border-radius: 10px;
          padding: 15px 40px;
          font-family: 'Cinzel', serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: uppercase;
        }
        .start-btn:hover {
          background: #f0c97a;
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(232,184,109,0.4);
        }

        .restart-btn {
          background: transparent;
          color: #e8b86d;
          border: 1.5px solid #e8b86d;
          border-radius: 10px;
          padding: 12px 28px;
          font-family: 'Cinzel', serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: uppercase;
        }
        .restart-btn:hover {
          background: rgba(232,184,109,0.1);
          transform: translateY(-1px);
        }

        .mentor-reveal {
          opacity: 0;
          transform: scale(0.95);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .mentor-reveal.visible {
          opacity: 1;
          transform: scale(1);
        }

        .game-tag {
          display: inline-block;
          background: rgba(232,184,109,0.12);
          border: 1px solid rgba(232,184,109,0.25);
          border-radius: 6px;
          padding: 4px 10px;
          font-size: 12px;
          font-family: 'Inter', sans-serif;
          color: #e8b86d;
          margin: 3px;
        }

        .contact-row {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #b8a99a;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          margin-bottom: 6px;
        }
        .contact-row span.label {
          color: #e8b86d;
          font-weight: 500;
          min-width: 60px;
        }

        .ornament {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 16px 0;
        }
        .ornament-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(232,184,109,0.3), transparent);
        }
        .ornament-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #e8b86d;
          opacity: 0.6;
        }

        .progress-track {
          background: rgba(255,255,255,0.08);
          border-radius: 4px;
          height: 4px;
          width: 100%;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #c49a4a, #e8b86d);
          border-radius: 4px;
          transition: width 0.5s ease;
        }

        .avatar-ring {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border: 3px solid #e8b86d;
          padding: 3px;
          background: #16213e;
          box-shadow: 0 0 30px rgba(232,184,109,0.3);
        }
      `}</style>

      {/* WELCOME */}
      {step === "welcome" && (
        <div style={styles.center} className={animating ? "" : "card-fade"}>
          <div style={styles.card}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <GameDie />
            </div>
            <p style={styles.eyebrow}>Asociación de Juegos de Mesa</p>
            <h1 style={styles.title}>Encuentra tu<br />mentor</h1>
            <div className="ornament">
              <div className="ornament-line" />
              <div className="ornament-dot" />
              <div className="ornament-line" />
            </div>
            <p style={styles.subtitle}>
              Responde {QUESTIONS.length} preguntas sobre tus gustos y te asignaremos el mentor perfecto para ti dentro de la asociación.
            </p>
            <p style={{ ...styles.subtitle, fontSize: 13, opacity: 0.55, marginTop: 8 }}>
              Tarda menos de 2 minutos.
            </p>
            <div style={{ marginTop: 32 }}>
              <button className="start-btn" onClick={handleStart}>Comenzar</button>
            </div>
          </div>
        </div>
      )}

      {/* QUIZ */}
      {step === "quiz" && (
        <div style={styles.center}>
          <div style={{ ...styles.card, maxWidth: 520 }} className={animating ? "" : "card-fade"}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <p style={styles.eyebrow}>Pregunta {currentQ + 1} de {QUESTIONS.length}</p>
              <div style={{ display: "flex", gap: 4 }}>
                {QUESTIONS.map((_, i) => (
                  <div key={i} style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: i < currentQ ? "#e8b86d" : i === currentQ ? "#f0c97a" : "rgba(255,255,255,0.15)",
                    transition: "background 0.3s ease"
                  }} />
                ))}
              </div>
            </div>

            <div className="progress-track" style={{ marginBottom: 24 }}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <h2 style={styles.question}>{QUESTIONS[currentQ].question}</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "24px 0" }}>
              {QUESTIONS[currentQ].options.map((opt) => (
                <button
                  key={opt.value}
                  className={`option-btn${selected?.value === opt.value ? " selected" : ""}`}
                  onClick={() => handleSelect(opt)}
                >
                  {selected?.value === opt.value && <span style={{ marginRight: 8 }}>✦</span>}
                  {opt.label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                className="next-btn"
                disabled={!selected}
                onClick={handleNext}
              >
                {currentQ + 1 === QUESTIONS.length ? "Ver mi mentor" : "Siguiente"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESULT */}
      {step === "result" && mentor && (
        <div style={styles.center}>
          <div style={{ ...styles.card, maxWidth: 520 }}>
            <p style={styles.eyebrow}>Tu mentor ideal</p>
            <h2 style={{ ...styles.title, fontSize: 22, marginBottom: 4 }}>¡Hemos encontrado tu match!</h2>
            <div className="ornament">
              <div className="ornament-line" />
              <div className="ornament-dot" />
              <div className="ornament-line" />
            </div>

            <div className={`mentor-reveal${revealed ? " visible" : ""}`}>
              {/* Avatar + nombre */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "20px 0" }}>
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="avatar-ring"
                />
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 22, color: "#e8b86d", marginTop: 14, letterSpacing: "0.05em" }}>
                  {mentor.name}
                </h3>
              </div>

              {/* Descripción */}
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: "#c8b8a8", lineHeight: 1.65, textAlign: "center", marginBottom: 20 }}>
                {mentor.description}
              </p>

              {/* Juegos favoritos */}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, color: "#e8b86d", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
                  Juegos favoritos
                </p>
                <div>
                  {mentor.games.map((g) => (
                    <span key={g} className="game-tag">{g}</span>
                  ))}
                </div>
              </div>

              <div className="ornament">
                <div className="ornament-line" />
                <div className="ornament-dot" />
                <div className="ornament-line" />
              </div>

              {/* Contacto */}
              <div style={{ marginTop: 16 }}>
                <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, color: "#e8b86d", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
                  Contacto
                </p>
                <div className="contact-row">
                  <span className="label">Email</span>
                  <span>{mentor.email}</span>
                </div>
                <div className="contact-row">
                  <span className="label">Discord</span>
                  <span>{mentor.discord}</span>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
                <button className="restart-btn" onClick={() => {
                  setStep("welcome");
                  setCurrentQ(0);
                  setAnswers([]);
                  setSelected(null);
                  setMentor(null);
                }}>
                  Volver a empezar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 16px",
    fontFamily: "'Inter', sans-serif",
  },
  center: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(232,184,109,0.15)",
    borderRadius: 20,
    padding: "36px 32px",
    width: "100%",
    maxWidth: 460,
    boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
  },
  eyebrow: {
    fontFamily: "'Cinzel', serif",
    fontSize: 11,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "#e8b86d",
    marginBottom: 10,
    textAlign: "center",
  },
  title: {
    fontFamily: "'Cinzel', serif",
    fontSize: 30,
    fontWeight: 700,
    color: "#f0e6d3",
    textAlign: "center",
    lineHeight: 1.25,
    letterSpacing: "0.02em",
  },
  subtitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 15,
    color: "#a09080",
    lineHeight: 1.6,
    textAlign: "center",
  },
  question: {
    fontFamily: "'Cinzel', serif",
    fontSize: 17,
    fontWeight: 600,
    color: "#f0e6d3",
    lineHeight: 1.4,
    letterSpacing: "0.01em",
  },
};