import { useNavigate } from "react-router-dom";
import { StoreHeader } from "@/components/StoreHeader";
import { IoMdStar } from "react-icons/io";
import "@/styles/pages/ClientPages.css";

export function ClientWishlist() {
  const navigate = useNavigate();

  return (
    <>
      <StoreHeader />

      <main className="client-page">
        <h1>Lista de desejos</h1>

        <p className="client-page-description">
          Produtos salvos para comprar futuramente.
        </p>

        <section className="wishlist-empty">
          <IoMdStar />

          <h2>Sua lista de desejos ainda está vazia</h2>

          <p>
            Quando a vitrine estiver disponível, você poderá salvar produtos aqui.
          </p>

          <button
            className="outline-button"
            onClick={() => navigate("/products")}
          >
            Ver produtos
          </button>
        </section>
      </main>
    </>
  );
}