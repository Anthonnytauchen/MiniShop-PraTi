export default function Navbar({ onToggleTheme, currentTheme, cartItemCount }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm z-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-slate-800 dark:text-white">MinhaLoja</a>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onToggleTheme} className="text-2xl" aria-label="Mudar tema">
              {currentTheme === 'light' ? '🌙' : '☀️'}
            </button>
            <div className="relative text-2xl" aria-label={`${cartItemCount} itens no carrinho`}>
              🛒
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 dark:bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {cartItemCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}