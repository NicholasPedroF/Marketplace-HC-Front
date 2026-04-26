import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { login } from "@/services/authService";
import "@/styles/pages/Login.css";

export function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");

    if (savedEmail) {
      setForm((prev) => ({
        ...prev,
        email: savedEmail
      }));
      setRememberMe(true);
    }
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setGeneralError("");
  }

  function validateForm() {
    const errors = {};

    if (!form.email.trim()) {
      errors.email = "Email é obrigatório.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        errors.email = "Email inválido.";
      }
    }

    if (!form.password.trim()) {
      errors.password = "Senha é obrigatória.";
    }

    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGeneralError("");

    const errors = validateForm();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) return;

    setLoading(true);

    try {
      await login(form);

      // Salvar email apenas se "Lembrar de mim" estiver marcado
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", form.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (savedUser?.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (savedUser?.role === "CLIENT") {
        navigate("/client/pages", { replace: true });
      } else {
        navigate("/home", { replace: true });
      }
    } catch {
      setGeneralError("Email ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-box login-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <div className={`input-wrapper ${fieldErrors.email ? "input-error" : ""}`}>
              <span className="input-icon">
                <MdEmail />
              </span>

              <div className="floating-field">
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder=" "
                />
                <label htmlFor="login-email">Email</label>
              </div>
            </div>

            {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
          </div>

          <div className="auth-field">
            <div className={`input-wrapper ${fieldErrors.password ? "input-error" : ""}`}>
              <span className="input-icon">
                <MdLock />
              </span>

              <div className="floating-field">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder=" "
                />
                <label htmlFor="login-password">Senha</label>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {fieldErrors.password && <p className="field-error">{fieldErrors.password}</p>}
          </div>

          <div className="login-options">
            <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe((prev) => !prev)}
                />

                <span className="custom-checkbox"></span>

                <span className="remember-text">Lembrar de mim</span>
              </label>

            <Link to="/forgot-password">Esqueceu a senha?</Link>
          </div>

          {generalError && <p className="auth-error">{generalError}</p>}

          <button type="submit" disabled={loading} className="auth-submit">
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <div className="auth-link-text">
            Não tem uma conta? <Link to="/register">Cadastre-se</Link>
          </div>
        </form>
      </div>
    </div>
  );
}