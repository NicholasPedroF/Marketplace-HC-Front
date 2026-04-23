import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "@/services/authService";
import "@/styles/Register.css";

export function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    cpf: "",
    cep: ""
  });

  const [error, setError] = useState(null);

  function formatPhone(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function formatCPF(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  function formatCEP(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function handleChange(e) {
    let { name, value } = e.target;

    if (name === "cpf") value = formatCPF(value);
    if (name === "cep") value = formatCEP(value);
    if (name === "phone") value = formatPhone(value);

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  }

  function validateForm() {
    if (!form.name.trim()) {
      return "Nome é obrigatório.";
    }

    if (form.name.trim().length < 3) {
      return "Nome deve ter pelo menos 3 caracteres.";
    }

    if (!form.email.trim()) {
      return "Email é obrigatório.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return "Email inválido.";
    }

    if (!form.password.trim()) {
      return "Senha é obrigatória.";
    }

    if (form.password.length < 6) {
      return "A senha deve ter pelo menos 6 caracteres.";
    }

    const phoneNumbers = form.phone.replace(/\D/g, "");
    if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
      return "Telefone deve conter 10 ou 11 números.";
    }

    const cpfNumbers = form.cpf.replace(/\D/g, "");
    if (cpfNumbers.length !== 11) {
      return "CPF deve conter 11 números.";
    }

    const cepNumbers = form.cep.replace(/\D/g, "");
    if (cepNumbers.length !== 8) {
      return "CEP deve conter 8 números.";
    }

    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    const dataToSend = {
      ...form,
      cpf: form.cpf.replace(/\D/g, ""),
      phone: form.phone.replace(/\D/g, ""),
      cep: form.cep.replace(/\D/g, "")
    };

    try {
      await register(dataToSend);

      setForm({
        name: "",
        email: "",
        password: "",
        phone: "",
        cpf: "",
        cep: ""
      });

      navigate("/login");
    } catch (error) {
      setError(error?.message || "Erro ao cadastrar.");
      console.error("Erro ao cadastrar:", error);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Criar Conta</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nome"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Telefone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="cpf"
            placeholder="CPF"
            value={form.cpf}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="cep"
            placeholder="CEP"
            value={form.cep}
            onChange={handleChange}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
}