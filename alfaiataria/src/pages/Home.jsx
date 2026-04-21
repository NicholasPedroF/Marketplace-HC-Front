import { Link } from "react-router-dom";
import "@/styles/Home.css";


export function Home() {
  return (
    <div>
        <div className="header">
      <h1>Seja bem-vindo a HazzeCury</h1>
      <h3>"slogan"</h3>
      <p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
      </div>

      <main className="main">
        <div className="auth-container">
          <h2>Acesse sua conta</h2>
          <p>Entre ou crie uma conta para continuar</p>

          <div className="buttons">
            <Link to="/login">
              <button className="btn">Entrar</button>
            </Link>

            <Link to="/register">
              <button className="btn">Cadastrar</button>
            </Link>
          </div>
        </div>
      </main>
      
      <div className="footer">
       <div className="social-media">
        <h2>Redes sociais:</h2>
        <a href="https://www.instagram.com/harry_cury?igsh=b2p4NWYydzhsZ3Yx" target="_blank" rel="noopener noreferrer">
  Instagram
</a>
       </div> 
        <div className="devs">
            {devs.map((dev, index) => (
                <div className="card" key={index}>
                <h4>{dev.nome}</h4>

                <a href={dev.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                </a>

                <a href={dev.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                </a>

                <a href={dev.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                </a>
                </div>
            ))}
            </div>

        </div>
      <p>Copyright © 2024 HazzeCury. Todos os direitos reservados.</p>
      </div>
  );
}

const devs = [
  {
    nome: "Dev 1",
    github: "https://github.com/dev1",
    instagram: "https://instagram.com/dev1",
    linkedin: "https://linkedin.com/in/dev1",
  },
  {
    nome: "Dev 2",
    github: "https://github.com/dev2",
    instagram: "https://instagram.com/dev2",
    linkedin: "https://linkedin.com/in/dev2",
  },
  {
    nome: "Dev 3",
    github: "https://github.com/dev3",
    instagram: "https://instagram.com/dev3",
    linkedin: "https://linkedin.com/in/dev3",
  },
  {
    nome: "Dev 4",
    github: "https://github.com/dev4",
    instagram: "https://instagram.com/dev4",
    linkedin: "https://linkedin.com/in/dev4",
  },
];