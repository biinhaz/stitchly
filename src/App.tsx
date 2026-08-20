import { useState } from "react";
import "./style.css";

const navigation = [
  { label: "Início", icon: "⌂" },
  { label: "Projetos", icon: "▤" },
  { label: "Receitas", icon: "▧" },
  { label: "Perfil", icon: "♙" },
];

function App() {
  const [activeTab, setActiveTab] = useState("Início");

  return (
    <main className="phone-shell" aria-label="Stitchly">
      <div className="status-bar">
        <span>9:41</span>
        <span className="status-icons">● ))) ▰</span>
      </div>
      <section className="app-view">
        <header className="topbar">
          <button className="icon-button" aria-label="Abrir menu">
            ☰
          </button>
          <div className="brand-mark">
            <span className="yarn-mark">◉</span> Stitchly
          </div>
          <button
            className="icon-button notification"
            aria-label="Notificações"
          >
            ♡<i />
          </button>
        </header>
        <div className="content">
          <p className="eyebrow">QUARTA-FEIRA, 12 DE JUNHO</p>
          <h1>
            {activeTab === "Início" ? (
              <>
                Oi, crocheteira! <span>🧶</span>
              </>
            ) : (
              activeTab
            )}
          </h1>
          <p className="intro">O que vamos criar hoje?</p>

          <section className="featured-project">
            <div>
              <span className="section-label">MEU PROJETO</span>
              <h2>Flores da Primavera</h2>
              <p>4 de 12 flores prontas</p>
            </div>
            <div className="flower-art" aria-hidden="true">
              ✿
            </div>
            <div className="progress">
              <span />
            </div>
          </section>

          <div className="section-heading">
            <h2>Continue criando</h2>
            <button>
              Ver todos <span>→</span>
            </button>
          </div>
          <div className="project-list">
            <article className="project-card pink-card">
              <div className="project-art">🌸</div>
              <div>
                <h3>Buquê de flores</h3>
                <p>Em andamento</p>
                <div className="mini-progress">
                  <span />
                </div>
              </div>
              <b>35%</b>
            </article>
            <article className="project-card cream-card">
              <div className="project-art">🧺</div>
              <div>
                <h3>Cesta de carinho</h3>
                <p>Última edição ontem</p>
                <div className="mini-progress">
                  <span />
                </div>
              </div>
              <b>70%</b>
            </article>
          </div>

          <section className="quick-section">
            <div className="section-heading">
              <h2>Acesso rápido</h2>
            </div>
            <div className="quick-grid">
              <button>
                <span>＋</span>Novo projeto
              </button>
              <button>
                <span>▤</span>Receitas salvas
              </button>
              <button>
                <span>♡</span>Meus pontos
              </button>
            </div>
          </section>
        </div>
      </section>
      <nav className="bottom-nav" aria-label="Navegação principal">
        {navigation.map((item) => (
          <button
            className={`nav-item ${activeTab === item.label ? "active" : ""}`}
            key={item.label}
            onClick={() => setActiveTab(item.label)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;
