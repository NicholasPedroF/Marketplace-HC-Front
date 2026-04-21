import { useState } from "react";
import { register } from "@/services/authService";
import "@/styles/Register.css";

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const data = await register(name, email, password);
      console.log("Usuário cadastrado:", data);
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Criar conta</h1>
        <p>Preencha os dados para começar</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nome"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="E-mail"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Cadastrar</button>
        </form>

        <a href="/login">Já tem conta? Entrar</a>
      </div>
    </div>
  );
}