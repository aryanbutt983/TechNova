import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const url = search 
          ? `http://localhost:5000/api/products?search=${search}`
          : 'http://localhost:5000/api/products';
        const { data } = await axios.get(url);
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-4"><ErrorMessage>{error}</ErrorMessage></div>;

  return (
    <div className="container py-8">
      <h2>{search ? `Search Results for "${search}"` : 'Featured Products'}</h2>
      {products.length === 0 ? (
        <p className="mt-4">No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
