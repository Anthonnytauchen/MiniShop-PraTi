import Button from '../Button/Button';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price);

  return (
    <div className={styles.productCard}>
      <div className={styles.cardImageContainer}>
        <img src={product.imageUrl} alt={product.title} loading="lazy" />
        {product.tag && <span className={styles.cardTag}>{product.tag}</span>}
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{product.title}</h3>
        <div className={styles.cardFooter}>
          <p className={styles.cardPrice}>{formattedPrice}</p>
          <div className={styles.cardRating}>
            <span>★</span> {product.rating.toFixed(1)}
          </div>
        </div>
        <Button onClick={onAddToCart}>Adicionar</Button>
      </div>
    </div>
  );
}