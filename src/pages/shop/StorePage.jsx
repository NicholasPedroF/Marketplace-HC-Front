import { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { IoCartOutline } from 'react-icons/io5';

export function StorePage() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    // Aqui sua conexão com o backend (db.json)
    fetch('http://localhost:3001/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Erro ao carregar vitrine:", err));
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", color: "#0F2A4A" }}>
        Nossa Vitrine
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        {products.map((product) => (
          <div key={product.id} style={{ 
            border: '1px solid #eee', 
            padding: '1rem', 
            textAlign: 'center',
            borderRadius: '8px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} 
            />
            <h3 style={{ fontSize: '1.1rem', margin: '1rem 0' }}>{product.name}</h3>
            <p style={{ fontWeight: 'bold', color: '#621B27' }}>
              R$ {product.price.toFixed(2)}
            </p>
            <button 
              onClick={() => addToCart(product)}
              style={{ 
                backgroundColor: '#621B27', 
                color: 'white', 
                padding: '0.6rem 1rem', 
                border: 'none', 
                cursor: 'pointer',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                marginTop: '1rem'
              }}
            >
              <IoCartOutline /> ADICIONAR AO CARRINHO
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}