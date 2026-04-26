import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { checkEmail } from "@/services/authService";
import "@/styles/pages/IdentifyAccount.css";

export function IdentifyAccount() {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/client";

  const [email, setEmail] = useState(location.state?.email || "");
  const [step, setStep] = useState("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Informe seu email para continuar.");
      return;
    }

    setLoading(true);

    try {
      const data = await checkEmail(email);

      if (data.exists) {
        navigate("/login", {
          state: { email, from },
          replace: true
        });
      } else {
        setStep("new-user");
      }
    } catch (err) {
      setError(err.message || "Não foi possível verificar o email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="identify-page">
      <div className="identify-card">
        <h1>Entrar ou criar conta</h1>
        <p>
          Informe seu email para continuar comprando na HazzeCury.
        </p>

        {step === "email" && (
          <form onSubmit={handleSubmit}>
            <div className="identify-input">
              <MdEmail />
              <input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {error && <span className="identify-error">{error}</span>}

            <button disabled={loading}>
              {loading ? "Verificando..." : "Continuar"}
            </button>
          </form>
        )}

        {step === "new-user" && (
          <div className="new-user-box">
            <h2>Pelo visto você é novo por aqui</h2>
            <p>
              Crie sua conta para finalizar compras, acompanhar pedidos e salvar seus dados.
            </p>

            <button
              onClick={() =>
                navigate("/register", {
                  state: { email, from },
                  replace: true
                })
              }
            >
              Prosseguir para criação de conta
            </button>

            <button
              className="secondary"
              onClick={() => setStep("email")}
            >
              Usar outro email
            </button>
          </div>
        )}
      </div>
    </div>
  );
}