// src/02-css-modules/components/Navbar/Navbar.jsx
import styles from './Navbar.module.css';

export default function Navbar({ onToggleTheme, currentTheme, cartItemCount }) {
  return (
    // Aplicamos as classes a partir do nosso objeto 'styles'
    <nav className={styles.navbar}>
      <div className={styles.navbarLogo}>
        <a href="/">MinhaLoja</a>
      </div>
      <div className={styles.navbarActions}>
        <button onClick={onToggleTheme} className={styles.themeToggle} aria-label="Mudar tema">
          {currentTheme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className={styles.cartBadge} aria-label={`${cartItemCount} itens no carrinho`}>
          🛒
          {cartItemCount > 0 && <span className={styles.cartCount}>{cartItemCount}</span>}
        </div>
      </div>
    </nav>
  );
}