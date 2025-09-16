export default function Navbar({ onToggleTheme, currentTheme, cartItemCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">MinhaLoja</a>
      </div>
      <div className="navbar-actions">
        <button onClick={onToggleTheme} className="theme-toggle" aria-label="Mudar tema">
          {currentTheme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="cart-badge" aria-label={`${cartItemCount} itens no carrinho`}>
          🛒
          {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
        </div>
      </div>
    </nav>
  );
}