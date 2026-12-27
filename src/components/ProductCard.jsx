import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <h2>{product.title}</h2>
      </Link>
      <p>★ {product.rating?.rate} ({product.rating?.count})</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}
