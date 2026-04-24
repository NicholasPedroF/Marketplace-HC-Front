import { useNavigate } from "react-router-dom";
import { getUser, logout } from "@/utils/auth";

export function ClientPages() {
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate("/home", { replace: true });
  }

  return (
    <div className="client-area">
      <header className="client-header">
        <h1>Bem-vindo, {user?.name || "Cliente"}!</h1>
        <button onClick={handleLogout} className="logout-button">
          Sair
        </button>
      </header>

      <main className="client-content">
        <section className="quick-links">
          <h2>Menu Rápido</h2>
          <nav className="nav-links">
            <button onClick={() => navigate("/cart")}>
              🛒 Ver Carrinho
            </button>
            <button onClick={() => navigate("/orders")}>
              📋 Meus Pedidos
            </button>
          </nav>
        </section>

        <section className="client-info">
          <h2>Informações da Conta</h2>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Tipo:</strong> {user?.role}</p>
        </section>
      </main>
    </div>
  );
}
