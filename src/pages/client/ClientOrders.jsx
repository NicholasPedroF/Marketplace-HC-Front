import { useEffect, useState } from "react";
import { StoreHeader } from "@/components/StoreHeader";
import { cancelMyOrder, getMyOrders } from "@/services/clientService";
import "@/styles/pages/ClientPages.css";

export function ClientOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  function formatPrice(value) {
    return Number(value || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function formatStatus(status) {
    const map = {
      PENDING: "Pendente",
      CONFIRMED: "Confirmado",
      SHIPPED: "Enviado",
      DELIVERED: "Entregue",
      CANCELED: "Cancelado",
      CANCELLED: "Cancelado"
    };

    return map[status] || status || "Pendente";
  }

  async function loadOrders() {
    try {
      setLoading(true);
      setError("");

      const data = await getMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Erro ao carregar pedidos.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCancelOrder(orderId) {
    try {
      setError("");
      setMessage("");

      await cancelMyOrder(orderId);
      await loadOrders();

      setMessage("Pedido cancelado com sucesso.");
    } catch (err) {
      setError(err.message || "Erro ao cancelar pedido.");
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return (
      <>
        <StoreHeader />

        <main className="client-page">
          <p className="loading-text">Carregando pedidos...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <StoreHeader />

      <main className="client-page">
        <h1>Seus pedidos</h1>

        <p className="client-page-description">
          Consulte, acompanhe e gerencie seus pedidos realizados na HazzeCury.
        </p>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <h3>Pedido #{order.id}</h3>

                  <p className={`order-status status-${order.status?.toLowerCase()}`}>
                    {formatStatus(order.status)}
                  </p>
                </div>

                <strong>{formatPrice(order.total)}</strong>
              </div>

              <div className="order-items">
                {(order.items || []).map((item, index) => (
                  <div key={index}>
                    <span>
                      {item.productName || `Produto #${item.productId}`}
                    </span>

                    <small>
                      {item.quantity}x — {formatPrice(item.unitPrice)}
                    </small>
                  </div>
                ))}
              </div>

              {["PENDING", "CONFIRMED"].includes(order.status) && (
                <button
                  className="outline-button"
                  onClick={() => handleCancelOrder(order.id)}
                >
                  Cancelar pedido
                </button>
              )}
            </article>
          ))}

          {!orders.length && (
            <div className="empty-box">
              <h3>Nenhum pedido encontrado</h3>
              <p>Você ainda não realizou nenhuma compra.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}