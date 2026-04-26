import { useEffect, useState } from "react";
import { StoreHeader } from "@/components/StoreHeader";
import { getMyProfile } from "@/services/clientService";
import "@/styles/pages/ClientPages.css";

export function ClientAddress() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  function formatCEP(value) {
    return String(value || "")
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  async function loadProfile() {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      setError(err.message || "Erro ao carregar endereço.");
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <>
      <StoreHeader />

      <main className="client-page">
        <h1>Seu endereço</h1>
        <p className="client-page-description">
          Endereço cadastrado para entrega dos seus pedidos.
        </p>

        {error && <div className="alert error">{error}</div>}

        <section className="profile-card">
          <div>
            <span>CEP</span>
            <strong>{profile?.cep ? formatCEP(profile.cep) : "Não informado"}</strong>
          </div>

          <div>
            <span>Rua</span>
            <strong>{profile?.street || "Não informado"}</strong>
          </div>

          <div>
            <span>Número</span>
            <strong>{profile?.number || "Não informado"}</strong>
          </div>

          <div>
            <span>Complemento</span>
            <strong>{profile?.complement || "Não informado"}</strong>
          </div>

          <div>
            <span>Bairro</span>
            <strong>{profile?.neighborhood || "Não informado"}</strong>
          </div>

          <div>
            <span>Cidade/Estado</span>
            <strong>
              {profile?.city || profile?.state
                ? `${profile?.city || ""}/${profile?.state || ""}`
                : "Não informado"}
            </strong>
          </div>
        </section>
      </main>
    </>
  );
}