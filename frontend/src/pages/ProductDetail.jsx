import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import StarRating from '../components/StarRating';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-4"><ErrorMessage>{error}</ErrorMessage></div>;

  return (
    <div className="container">
      <div className="detail-grid">
        <div className="detail-image">
          <img 
            src={product.imageUrl || 'https://via.placeholder.com/500'} 
            alt={product.name} 
            style={{ width: '100%', height: 'auto', borderRadius: '0.5rem' }}
          />
        </div>
        <div className="detail-info">
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{product.name}</h1>
          <StarRating rating={product.rating} />
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', margin: '1.5rem 0' }}>
            ${product.price.toFixed(2)}
          </p>
          <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>{product.description}</p>
          
          <div style={{ padding: '1.5rem', background: 'var(--card-bg)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Status:</span>
              <span style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {product.stock > 0 && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <span>Quantity:</span>
                  <select 
                    value={qty} 
                    onChange={(e) => setQty(Number(e.target.value))}
                    style={{ padding: '0.5rem', borderRadius: '0.5rem', background: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}
                  >
                    {[...Array(product.stock).keys()].map(x => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </select>
                </div>
                <button onClick={handleAddToCart} className="btn btn-primary" style={{ width: '100%' }}>
                  Add to Cart
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
