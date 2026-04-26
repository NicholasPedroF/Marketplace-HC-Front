import { useEffect, useMemo, useState } from "react";
import { StoreHeader } from "@/components/StoreHeader";
import { useNavigate } from "react-router-dom";
import {
  MdReceiptLong,
  MdPerson,
  MdLogout
} from "react-icons/md";
import {
  cancelMyOrder,
  getMyOrders,
  getMyProfile
} from "@/services/clientService";
import { FaHouseChimney } from "react-icons/fa6";
import "@/styles/pages/ClientArea.css";

export function ClientArea() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("orders");

  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  }, []);

  function showMessage(text) {
    setMessage(text);
    setError("");
    setTimeout(() => setMessage(""), 3000);
  }

  function showError(text) {
    setError(text);
    setMessage("");
    setTimeout(() => setError(""), 4000);
  }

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
      CANCELED: "Cancelado"
    };
    return map[status] || status;
  }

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

  function formatCEP(value) {
    return String(value || "")
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function formatRole(role) {
    if (role === "CLIENT") return "CLIENTE";
    if (role === "ADMIN") return "ADMINISTRADOR";
    return role;
  }

  async function loadProfile() {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      showError(err.message);
    }
  }

  async function loadOrders() {
    try {
      const data = await getMyOrders();
      setOrders(data || []);
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleCancelOrder(id) {
    try {
      await cancelMyOrder(id);
      await loadOrders();
      showMessage("Pedido cancelado");
    } catch (err) {
      showError(err.message);
    }
  }

  function handleLogout() {
    localStorage.clear();
    navigate("/login");
  }

  useEffect(() => {
    loadProfile();
    loadOrders();
  }, []);

  return (
    <>
      <StoreHeader />

      <div className="client-container">
        <h1>Sua Conta</h1>

                  <div className="account-cards">
            {/* PEDIDOS */}
            <button
              className={`account-card ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              <div className="account-card-icon">
                <MdReceiptLong />
              </div>

              <div>
                <h3>Seus pedidos</h3>
                <p>Rastrear, consultar ou cancelar pedidos realizados.</p>
              </div>
            </button>

            {/* PERFIL */}
            <button
              className={`account-card ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <div className="account-card-icon">
                <MdPerson />
              </div>

              <div>
                <h3>Seu perfil</h3>
                <p>Visualizar seus dados pessoais e informações da conta.</p>
              </div>
            </button>

            {/* ENDEREÇOS */}
            <button
              className={`account-card ${activeTab === "address" ? "active" : ""}`}
              onClick={() => setActiveTab("address")}
            >
              <div className="account-card-icon">
                <FaHouseChimney />
              </div>

              <div>
                <h3>Seu endereço</h3>
                <p>Gerenciar endereços de entrega para seus pedidos.</p>
              </div>
            </button>
          </div>
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        {/* PEDIDOS */}
        {activeTab === "orders" && (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order.id}>
                <div className="order-header">
                  <div>
                    <h3>Pedido #{order.id}</h3>
                    <p>{formatStatus(order.status)}</p>
                  </div>

                  <strong>{formatPrice(order.total)}</strong>
                </div>

                <div className="order-items">
                  {order.items?.map((item, i) => (
                    <div key={i}>
                      <span>{item.productName}</span>
                      <small>{item.quantity}x</small>
                    </div>
                  ))}
                </div>

                {["PENDING", "CONFIRMED"].includes(order.status) && (
                  <button onClick={() => handleCancelOrder(order.id)}>
                    Cancelar pedido
                  </button>
                )}
              </div>
            ))}

            {!orders.length && <p>Sem pedidos ainda</p>}
          </div>
        )}
      </div>
    </>
  );
}