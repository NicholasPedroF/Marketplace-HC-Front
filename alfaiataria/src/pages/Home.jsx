import { Link, Navigate } from "react-router-dom";
import "@/styles/Home.css";

export function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.role === "CLIENT") {
    return <Navigate to="/client" replace />;
  }

  if (user?.role === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="home">
      <section className="hero">
        <h1>HazzeCury</h1>
        <p>Alfaiataria moderna para homens de presença</p>

        <div className="hero-buttons">
          <Link to="/login" className="btn-outline">Entrar</Link>
          <Link to="/register" className="btn-outline">Cadastrar</Link>
        </div>
      </section>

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

      <section className="devs">
        <h2 className="devs-title">Equipe</h2>
        
        <div className="dev-card">
          <h3>Dev 1</h3>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="dev-card">
          <h3>Dev 2</h3>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="dev-card">
          <h3>Dev 3</h3>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="dev-card">
          <h3>Dev 4</h3>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 HazzeCury - Todos os direitos reservados</p>
      </footer>
    </div>
  );
}