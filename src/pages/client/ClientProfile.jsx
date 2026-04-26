import { useEffect, useState } from "react";
import { StoreHeader } from "@/components/StoreHeader";
import { getMyProfile } from "@/services/clientService";
import "@/styles/pages/ClientPages.css";

export function ClientProfile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  function formatCPF(value) {
    return String(value || "")
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  function formatPhone(value) {
    return String(value || "")
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function formatRole(role) {
    if (role === "CLIENT") return "CLIENTE";
    if (role === "ADMIN") return "ADMINISTRADOR";
    return role || "CLIENTE";
  }

  async function loadProfile() {
    try {
      setError("");
      setLoading(true);

      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      setError(err.message || "Erro ao carregar perfil.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <>
        <StoreHeader />

        <main className="client-page">
          <p className="loading-text">Carregando perfil...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <StoreHeader />

      <main className="client-page">
        <h1>Seu perfil</h1>
        <p className="client-page-description">
          Visualize os dados principais da sua conta.
        </p>

        {error && <div className="alert error">{error}</div>}

        <section className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              {(profile?.name || "C").charAt(0).toUpperCase()}
            </div>

            <div>
              <h2>{profile?.name || "Cliente"}</h2>
              <p>{profile?.email || "Email não informado"}</p>
            </div>
          </div>

          <div>
            <span>Nome</span>
            <strong>{profile?.name || "Não informado"}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong>{profile?.email || "Não informado"}</strong>
          </div>

          <div>
            <span>Telefone</span>
            <strong>
              {profile?.phone ? formatPhone(profile.phone) : "Não informado"}
            </strong>
          </div>

          <div>
            <span>CPF</span>
            <strong>{profile?.cpf ? formatCPF(profile.cpf) : "Não informado"}</strong>
          </div>

          <div>
            <span>Tipo de conta</span>
            <strong>{formatRole(profile?.role)}</strong>
          </div>
        </section>
      </main>
    </>
  );
}