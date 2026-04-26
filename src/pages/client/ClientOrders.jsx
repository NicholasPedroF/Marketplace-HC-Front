import { useEffect, useState } from "react";
import { StoreHeader } from "@/components/StoreHeader";
import { cancelMyOrder, getMyOrders } from "@/services/clientService";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/utils/format";
import "@/styles/pages/ClientPages.css";

export function ClientOrders() {
  const { showSuccess, showError } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingOrderId, setCancelingOrderId] = useState(null);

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

      const data = await getMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      showError(err.message || "Erro ao carregar pedidos.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCancelOrder(orderId) {
    try {
      setCancelingOrderId(orderId);

      await cancelMyOrder(orderId);
      await loadOrders();

      showSuccess("Pedido cancelado com sucesso.");
    } catch (err) {
      showError(err.message || "Erro ao cancelar pedido.");
    } finally {
      setCancelingOrderId(null);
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
                  disabled={cancelingOrderId === order.id}
                  onClick={() => handleCancelOrder(order.id)}
                >
                  {cancelingOrderId === order.id
                    ? "Cancelando..."
                    : "Cancelar pedido"}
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