import Button from '../Button/Button';

export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price);

  return (
    <div className="product-card">
      <div className="card-image-container">
        <img src={product.imageUrl} alt={product.title} loading="lazy" />
        {product.tag && <span className="card-tag">{product.tag}</span>}
      </div>
      <div className="card-content">
        <h3 className="card-title">{product.title}</h3>
        <div className="card-footer">
          <p className="card-price">{formattedPrice}</p>
          <div className="card-rating">
            <span>★</span> {product.rating.toFixed(1)}
          </div>
        </div>
        <Button onClick={onAddToCart}>Adicionar</Button>
      </div>
    </div>
  );
}