import { Link } from 'react-router-dom';
import StarRating from './StarRating';

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <img 
        src={product.imageUrl || 'https://via.placeholder.com/250'} 
        alt={product.name} 
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-title" title={product.name}>{product.name}</h3>
        <StarRating rating={product.rating} />
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button className="btn btn-primary" style={{ width: '100%' }}>View Details</button>
      </div>
    </Link>
  );
}
