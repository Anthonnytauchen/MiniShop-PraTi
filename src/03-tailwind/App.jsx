import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import ProductCard from './components/ProductCard/ProductCard';
import Skeleton from './components/Skeleton/Skeleton';
import './index.css'; // Importa toda a nossa folha de estilos

// Dados dos produtos
const products = [
  { id: 1, title: 'Produto Super Legal 1 que tem um título bem grande para testar o ellipsis', price: 129.99, rating: 4.5, tag: 'Novo', imageUrl: 'https://via.placeholder.com/300' },
  { id: 2, title: 'Produto Incrível 2', price: 89.90, rating: 4.8, tag: 'Promo', imageUrl: 'https://via.placeholder.com/300' },
  { id: 3, title: 'Produto 3', price: 205.00, rating: 4.2, tag: null, imageUrl: 'https://via.placeholder.com/300' },
  { id: 4, title: 'Produto Fantástico 4', price: 150.00, rating: 5.0, tag: 'Novo', imageUrl: 'https://via.placeholder.com/300' },
  { id: 5, title: 'Produto 5 de Teste', price: 75.50, rating: 3.9, tag: null, imageUrl: 'https://via.placeholder.com/300' },
  { id: 6, title: 'Produto 6', price: 300.00, rating: 4.6, tag: 'Promo', imageUrl: 'https://via.placeholder.com/300' },
];

export default function App() {
  // Estado para o tema, com persistência no localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  // Estado para simular o carregamento
  const [loading, setLoading] = useState(true);
  // Estado para o carrinho
  const [cart, setCart] = useState([]);

  // Efeito para aplicar o tema na tag <html> e persistir a escolha
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Efeito para simular o delay de carregamento dos dados
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleAddToCart = (product) => {
    // Adiciona o produto ao array do carrinho
    setCart(prevCart => [...prevCart, product]);
    console.log(`${product.title} adicionado ao carrinho!`);
  };

  return (
    <div className="app-container">
      <Navbar onToggleTheme={toggleTheme} currentTheme={theme} cartItemCount={cart.length} />
      <main>
        <div className="product-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} />)
            : products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => handleAddToCart(product)} // Passa a função para o card
                />
              ))}
        </div>
      </main>
    </div>
  );
}