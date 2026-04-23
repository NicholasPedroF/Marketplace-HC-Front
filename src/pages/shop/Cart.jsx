import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

export function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((acc, item) => acc + (item.price || 0), 0);

  return (
    <div style={{ maxWidth: "800px", margin: "4rem auto", padding: "0 2rem" }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", color: "#0F2A4A", marginBottom: "2rem" }}>
        Carrinho
      </h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>Seu carrinho está vazio</p>
          <Link
            to="/interface"
            style={{
              background: "#6B1A2A",
              color: "#fff",
              padding: "0.75rem 2rem",
              textDecoration: "none",
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase"
            }}
          >
            Ver Produtos
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem 0",
                borderBottom: "1px solid #eee"
              }}
            >
              <div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", margin: 0 }}>
                  {item.name}
                </p>
                {item.price && (
                  <p style={{ color: "#6B1A2A", fontSize: "0.9rem", margin: "0.25rem 0 0" }}>
                    R$ {item.price.toFixed(2)}
                  </p>
                )}
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: "none",
                  border: "1px solid #6B1A2A",
                  color: "#6B1A2A",
                  padding: "0.4rem 1rem",
                  cursor: "pointer",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase"
                }}
              >
                Remover
              </button>
            </div>
          ))}

          <div style={{ marginTop: "2rem", textAlign: "right" }}>
            <p style={{ fontSize: "1.1rem", fontFamily: "'Cormorant Garamond', serif" }}>
              Total: <strong>R$ {total.toFixed(2)}</strong>
            </p>
            <button
              style={{
                background: "#6B1A2A",
                color: "#fff",
                border: "none",
                padding: "0.75rem 2rem",
                cursor: "pointer",
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginTop: "1rem"
              }}
            >
              Finalizar Pedido
            </button>
          </div>
        </>
      )}
    </div>
  );
}