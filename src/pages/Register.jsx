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
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: ""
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

  async function fetchCep(cep) {
    const cleanCep = cep.replace(/\D/g, "");

    if (cleanCep.length !== 8) return;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      if (data.erro) {
        setError("CEP não encontrado.");

        setForm((prev) => ({
          ...prev,
          street: "",
          neighborhood: "",
          city: "",
          state: ""
        }));

        return;
      }

      const brasilApiResponse = await fetch(`https://brasilapi.com.br/api/cep/v1/${cleanCep}`);

    if (brasilApiResponse.ok) {
      const brasilData = await brasilApiResponse.json();

      setError(null);

      setForm((prev) => ({
        ...prev,
        street: brasilData.street || "",
        neighborhood: brasilData.neighborhood || "",
        city: brasilData.city || "",
        state: brasilData.state || ""
      }));

      return;
    }

    throw new Error("CEP não encontrado");

  } catch (error) {
    console.error("Erro ao buscar CEP:", error);

    setError("CEP não encontrado.");

    setForm((prev) => ({
      ...prev,
      street: "",
      neighborhood: "",
      city: "",
      state: ""
    }));
  }
}

  function handleChange(e) {
    let { name, value } = e.target;

    if (error) setError(null);

    if (name === "cpf") value = formatCPF(value);
    if (name === "phone") value = formatPhone(value);

    if (name === "cep") {
      value = formatCEP(value);

      const cleanCep = value.replace(/\D/g, "");

      if (cleanCep.length < 8) {
        setForm((prev) => ({
          ...prev,
          street: "",
          neighborhood: "",
          city: "",
          state: ""
        }));
      }

      if (cleanCep.length === 8) {
        fetchCep(cleanCep);
      }
    }

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function validateForm() {
    if (!form.name.trim()) return "Nome é obrigatório.";
    if (form.name.trim().length < 3) return "Nome deve ter pelo menos 3 caracteres.";

    if (!form.email.trim()) return "Email é obrigatório.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return "Email inválido.";

    if (!form.password.trim()) return "Senha é obrigatória.";
    if (form.password.length < 6) return "Senha deve ter pelo menos 6 caracteres.";

    const phoneNumbers = form.phone.replace(/\D/g, "");
    if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
      return "Telefone deve conter 10 ou 11 números.";
    }

    const cpfNumbers = form.cpf.replace(/\D/g, "");
    if (cpfNumbers.length !== 11) return "CPF deve conter 11 números.";

    const cepNumbers = form.cep.replace(/\D/g, "");
    if (cepNumbers.length !== 8) return "CEP deve conter 8 números.";

    if (!form.number.trim()) return "Número é obrigatório.";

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
        cep: "",
        street: "",
        number: "",
        complement: "",
        neighborhood: "",
        city: "",
        state: ""
      });

      navigate("/login");
    } catch (error) {
      setError(error?.message || "Erro ao cadastrar.");
      console.error(error);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Criar Conta</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Nome" value={form.name} onChange={handleChange} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Senha" value={form.password} onChange={handleChange} />
          <input name="phone" placeholder="Telefone" value={form.phone} onChange={handleChange} />
          <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} />

          <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} />

          <input name="street" placeholder="Rua" value={form.street} readOnly />
          <input name="number" placeholder="Número" value={form.number} onChange={handleChange} />
          <input name="complement" placeholder="Complemento (opcional)" value={form.complement} onChange={handleChange} />
          <input name="neighborhood" placeholder="Bairro" value={form.neighborhood} readOnly />
          <input name="city" placeholder="Cidade" value={form.city} readOnly />
          <input name="state" placeholder="Estado" value={form.state} readOnly />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
}