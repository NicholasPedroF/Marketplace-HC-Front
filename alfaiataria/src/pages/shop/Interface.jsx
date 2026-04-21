export function Interface() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <h1>Elegância Sob Medida</h1>
        <p>Alfaiataria moderna para homens de presença</p>
        <button>Ver Coleção</button>
      </section>

      {/* PRODUTOS */}
      <section className="products">
        <h2>Nossa Coleção</h2>

        <div className="grid">
          {/* aqui entra ProductCard */}
        </div>
      </section>

      {/* BANNER 2 */}
      <section className="highlight">
        <h2>Feito para você</h2>
        <button>Explorar</button>
      </section>

      {/* MAIS PRODUTOS */}
      <section className="products">
        <h2>Mais vendidos</h2>

        <div className="grid">
          {/* cards */}
        </div>
      </section>

    </div>
  );
}