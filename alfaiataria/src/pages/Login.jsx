import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "@/services/authService";
import "@/styles/Register.css";

export function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const data = await login(form.email, form.password);

      // salva o token retornado pela API
      localStorage.setItem("token", data.token);

      navigate("/home");
    } catch (err) {
      setError("Email ou senha inválidos.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Entrar</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Senha"
            onChange={handleChange}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">Entrar</button>
        </form>

        <Link to="/register">Não tem conta? Criar agora</Link>
      </div>
    </div>
  );
}