import { useState } from "react";
import "@/styles/Register.css";

export function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    cpf: "",
    cep: ""
  });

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

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const dataToSend = {
      ...form,
      cpf: form.cpf.replace(/\D/g, ""),
      cep: form.cep.replace(/\D/g, "")
    };

    console.log(dataToSend);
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
            onChange={handleChange}
            required
          />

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

          <button type="submit">Cadastrar</button>

        </form>
      </div>
    </div>
  );
}