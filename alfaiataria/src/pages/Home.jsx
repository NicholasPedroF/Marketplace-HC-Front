import { Link } from "react-router-dom";
import "@/styles/Home.css";

export function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <h1>HazzyCury</h1>
        <p>Alfaiataria moderna para homens de presença</p>

        <div className="hero-buttons">
          <Link to="/login" className="btn-outline">Entrar</Link>
          <Link to="/register" className="btn-outline">Cadastrar</Link>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="social">
        <h2>Redes sociais</h2>

        <a 
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Instagram
        </a>
      </section>

      {/* DEVS */}
      <section className="devs">

        <div className="dev-card">
          <h3>Dev 1</h3>
          <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        <div className="dev-card">
          <h3>Dev 2</h3>
          <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        <div className="dev-card">
          <h3>Dev 3</h3>
          <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        <div className="dev-card">
          <h3>Dev 4</h3>
          <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2024 HazzeCury - Todos os direitos reservados</p>
      </footer>

    </div>
  );
}