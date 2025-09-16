import Button from '../Button/Button';

export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm flex flex-col transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      <div className="relative aspect-square w-full bg-slate-100">
        <img src={product.imageUrl} alt={product.title} loading="lazy" className="w-full h-full object-cover" />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-blue-600 dark:bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.tag}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 h-14 line-clamp-2">{product.title}</h3>
        <div className="flex justify-between items-center mt-auto pt-4">
          <p className="text-xl font-bold text-blue-600 dark:text-blue-500">{formattedPrice}</p>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span>★</span> {product.rating.toFixed(1)}
          </div>
        </div>
        <Button onClick={onAddToCart} className="mt-4 w-full">Adicionar</Button>
      </div>
    </div>
  );
}