import { useNavigate } from "react-router-dom";
import { StoreHeader } from "@/components/StoreHeader";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/clientService";
import "@/styles/pages/Cart.css";

export function Cart() {
  const navigate = useNavigate();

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

  function formatPrice(value) {
    return Number(value || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  async function handleCheckout() {
    if (!cart.length) return;

    // 👉 Usuário não logado
    if (!user) {
      navigate("/auth/identify", {
        state: {
          from: "/cart",
          action: "checkout"
        }
      });
      return;
    }

    try {
      // 👉 monta request pro backend
      const orderRequest = {
        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity || 1
        }))
      };

      await createOrder(orderRequest);

      // 👉 limpa carrinho
      clearCart();

      // 👉 vai para pedidos
      navigate("/client/orders");

    } catch (err) {
      alert(err.message || "Erro ao finalizar pedido.");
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
                          onClick={() =>
                            updateQuantity(item.id, (item.quantity || 1) - 1)
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity || 1}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, (item.quantity || 1) + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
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

              <button className="clear-cart-button" onClick={clearCart}>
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

              <button onClick={handleCheckout}>
                Finalizar compra
              </button>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}