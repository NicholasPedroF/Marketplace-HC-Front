import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { StoreHeader } from "@/components/StoreHeader";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/clientService";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/utils/format";
import "@/styles/pages/Cart.css";

export function Cart() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const [loading, setLoading] = useState(false);

  const {
    cart,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart
  } = useCart();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  async function handleCheckout() {
    if (!cart.length || loading || cartTotal <= 0) return;

    if (!user) {
      navigate("/auth/identify", {
        state: { from: "/cart", action: "checkout" }
      });
      return;
    }

    try {
      setLoading(true);

      const orderRequest = {
        items: cart.map((item) => ({
          productId: item.id,
          quantity: Math.max(1, Math.min(99, item.quantity || 1))
        }))
      };

      await createOrder(orderRequest);

      clearCart();

      showSuccess("Pedido realizado com sucesso 🎉", () => {
        navigate("/client/orders");
      });
    } catch (err) {
      showError(err.message || "Erro ao finalizar pedido.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <StoreHeader />

      <main className="cart-page">
        <h1>Carrinho</h1>

        {!cart.length ? (
          <section className="cart-empty">
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione produtos da vitrine para continuar sua compra.</p>

            <button onClick={() => navigate("/products")}>
              Ver produtos
            </button>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              {cart.map((item) => (
                <article className="cart-item-card" key={item.id}>
                  <div className="cart-product-image">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} />
                    ) : (
                      <span>HC</span>
                    )}
                  </div>

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>

                    <div className="cart-actions">
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.max(1, (item.quantity || 1) - 1)
                            )
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity || 1}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.min(99, (item.quantity || 1) + 1)
                            )
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remover
                      </button>
                    </div>
                  </div>

                  <strong className="cart-item-total">
                    {formatPrice(Number(item.price || 0) * (item.quantity || 1))}
                  </strong>
                </article>
              ))}

              <button
                type="button"
                className="clear-cart-button"
                onClick={clearCart}
              >
                Limpar carrinho
              </button>
            </section>

            <aside className="cart-summary">
              <h2>Resumo</h2>

              <div>
                <span>Itens</span>
                <strong>{cartCount}</strong>
              </div>

              <div>
                <span>Total</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={loading}
                className={loading ? "loading" : ""}
              >
                {loading ? "Processando..." : "Finalizar compra"}
              </button>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}