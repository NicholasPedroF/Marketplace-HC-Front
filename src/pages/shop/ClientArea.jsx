import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addCartItem,
  clearCart,
  createCart,
  createOrder,
  getCartItems,
  getCategories,
  getMyCart,
  getMyOrders,
  getProducts,
  removeCartItem,
  updateCartItem
} from "@/services/clientService";
import "@/styles/ClientArea.css";

export function ClientArea() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    name: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
    sort: "id,asc"
  });

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  }, []);

  const cartTotal = cartItems.reduce((total, item) => {
    const subtotal = Number(item.subTotal ?? item.subtotal ?? item.price * item.quantity ?? 0);
    return total + subtotal;
  }, 0);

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

  function getProductImage(product) {
    return product.imageUrl || product.image || "/logo.png";
  }

  async function loadProducts() {
    try {
      setLoading(true);
      const data = await getProducts(filters);
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      const data = await getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      showError(err.message);
    }
  }

  async function loadCart() {
    try {
      let currentCart;

      try {
        currentCart = await getMyCart();
      } catch {
        currentCart = await createCart();
      }

      setCart(currentCart);

      if (currentCart?.id) {
        const items = await getCartItems(currentCart.id);
        setCartItems(Array.isArray(items) ? items : []);
      }
    } catch (err) {
      showError(err.message);
    }
  }

  async function loadOrders() {
    try {
      const data = await getMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleAddToCart(productId) {
    try {
      let currentCart = cart;

      if (!currentCart?.id) {
        currentCart = await createCart();
        setCart(currentCart);
      }

      await addCartItem(currentCart.id, productId, 1);
      await loadCart();

      showMessage("Produto adicionado ao carrinho.");
      setActiveTab("cart");
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleUpdateQuantity(item, newQuantity) {
    if (newQuantity < 1) return;

    try {
      await updateCartItem(item.id, item.productId, newQuantity);
      await loadCart();
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleRemoveItem(itemId) {
    try {
      await removeCartItem(itemId);
      await loadCart();
      showMessage("Item removido do carrinho.");
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleClearCart() {
    if (!cart?.id) return;

    try {
      await clearCart(cart.id);
      await loadCart();
      showMessage("Carrinho limpo.");
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleCheckout() {
    if (!cartItems.length) {
      showError("Seu carrinho está vazio.");
      return;
    }

    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity
      }));

      await createOrder(orderItems);

      if (cart?.id) {
        await clearCart(cart.id);
      }

      await loadCart();
      await loadOrders();

      showMessage("Pedido realizado com sucesso.");
      setActiveTab("orders");
    } catch (err) {
      showError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  useEffect(() => {
    loadCategories();
    loadCart();
    loadOrders();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [filters]);

  return (
    <div className="client-area">
      <aside className="client-sidebar">
        <div className="client-brand">
          <img
            src="/" // TROCA AQUI
            alt="HazzeCury"
            className="client-logo-img"
          />
          <div>
            <h2>HAZZECURY</h2>
            <p>Área do cliente</p>
          </div>
        </div>
        <nav className="client-menu">
          <button className={activeTab === "products" ? "active" : ""} onClick={() => setActiveTab("products")}>
            Vitrine
          </button>
          <button className={activeTab === "cart" ? "active" : ""} onClick={() => setActiveTab("cart")}>
            Carrinho
            {cartItems.length > 0 && <span>{cartItems.length}</span>}
          </button>
          <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
            Meus pedidos
          </button>
          <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
            Perfil
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          Sair
        </button>
      </aside>

      <main className="client-content">
        <header className="client-header">
          <div>
            <p className="eyebrow">Marketplace de alfaiataria</p>
            <h1>Olá, {user?.name || "cliente"}</h1>
            <p>Escolha seus produtos, acompanhe seu carrinho e visualize seus pedidos.</p>
          </div>

          <div className="header-summary">
            <strong>{formatPrice(cartTotal)}</strong>
            <span>Total no carrinho</span>
          </div>
        </header>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        {activeTab === "products" && (
          <section className="client-section">
            <div className="section-title">
              <div>
                <h2>Vitrine</h2>
                <p>Produtos ativos disponíveis para compra.</p>
              </div>
            </div>

            <div className="filters-card">
              <input
                type="text"
                placeholder="Buscar produto..."
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              />

              <select
                value={filters.categoryId}
                onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
              >
                <option value="">Todas as categorias</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Preço mínimo"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              />

              <input
                type="number"
                placeholder="Preço máximo"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              />

              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
              >
                <option value="id,asc">Mais recentes</option>
                <option value="price,asc">Menor preço</option>
                <option value="price,desc">Maior preço</option>
                <option value="name,asc">Nome A-Z</option>
              </select>
            </div>

            {loading ? (
              <p className="empty-text">Carregando produtos...</p>
            ) : (
              <div className="products-grid">
                {products.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      <img src={getProductImage(product)} alt={product.name} />
                    </div>

                    <div className="product-info">
                      <span>{product.categoryName || "Alfaiataria"}</span>
                      <h3>{product.name}</h3>
                      <p>{product.description || "Produto exclusivo HAZZECURY."}</p>

                      <div className="product-footer">
                        <strong>{formatPrice(product.price)}</strong>

                        <button
                          disabled={product.stock <= 0}
                          onClick={() => handleAddToCart(product.id)}
                        >
                          {product.stock <= 0 ? "Indisponível" : "Adicionar"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}

                {!products.length && <p className="empty-text">Nenhum produto encontrado.</p>}
              </div>
            )}
          </section>
        )}

        {activeTab === "cart" && (
          <section className="client-section">
            <div className="section-title">
              <div>
                <h2>Meu carrinho</h2>
                <p>Revise seus produtos antes de finalizar o pedido.</p>
              </div>

              {cartItems.length > 0 && (
                <button className="outline-button" onClick={handleClearCart}>
                  Limpar carrinho
                </button>
              )}
            </div>

            <div className="cart-layout">
              <div className="cart-list">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <div>
                      <h3>{item.productName}</h3>
                      <p>Produto #{item.productId}</p>
                      <strong>{formatPrice(item.unitPrice || item.price)}</strong>
                    </div>

                    <div className="quantity-control">
                      <button onClick={() => handleUpdateQuantity(item, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleUpdateQuantity(item, item.quantity + 1)}>+</button>
                    </div>

                    <div className="cart-item-total">
                      <strong>{formatPrice(item.subTotal ?? item.subtotal)}</strong>
                      <button onClick={() => handleRemoveItem(item.id)}>Remover</button>
                    </div>
                  </article>
                ))}

                {!cartItems.length && <p className="empty-text">Seu carrinho está vazio.</p>}
              </div>

              <aside className="checkout-card">
                <h3>Resumo</h3>
                <div>
                  <span>Itens</span>
                  <strong>{cartItems.length}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>

                <button disabled={!cartItems.length} onClick={handleCheckout}>
                  Finalizar pedido
                </button>
              </aside>
            </div>
          </section>
        )}

        {activeTab === "orders" && (
          <section className="client-section">
            <div className="section-title">
              <div>
                <h2>Meus pedidos</h2>
                <p>Acompanhe o histórico dos seus pedidos.</p>
              </div>
            </div>

            <div className="orders-list">
              {orders.map((order) => (
                <article className="order-card" key={order.id}>
                  <div className="order-header">
                    <div>
                      <h3>Pedido #{order.id}</h3>
                      <p>Status: {order.status || "PENDING"}</p>
                    </div>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>

                  <div className="order-items">
                    {(order.items || []).map((item, index) => (
                      <div key={index}>
                        <span>{item.productName || `Produto #${item.productId}`}</span>
                        <small>
                          {item.quantity}x — {formatPrice(item.unitPrice)}
                        </small>
                      </div>
                    ))}
                  </div>
                </article>
              ))}

              {!orders.length && <p className="empty-text">Você ainda não possui pedidos.</p>}
            </div>
          </section>
        )}

        {activeTab === "profile" && (
          <section className="client-section">
            <div className="section-title">
              <div>
                <h2>Meu perfil</h2>
                <p>Visualize seus dados cadastrados.</p>
              </div>
            </div>

            <div className="profile-card">
              <div className="profile-avatar">
                {(user?.name || "C").charAt(0).toUpperCase()}
              </div>

              <div className="profile-data">
                <div>
                  <span>Nome</span>
                  <strong>{user?.name || "Não informado"}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{user?.email || "Não informado"}</strong>
                </div>

                <div>
                  <span>Tipo de conta</span>
                  <strong>{user?.role || "CLIENT"}</strong>
                </div>

                <p className="profile-note">
                  Para editar perfil no futuro, adicione no backend as rotas GET /users/me e PUT /users/me.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}