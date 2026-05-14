import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function AdminProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id !== 'new';

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
          setName(data.name);
          setPrice(data.price);
          setImageUrl(data.imageUrl);
          setCategory(data.category);
          setStock(data.stock);
          setDescription(data.description);
          setRating(data.rating);
        } catch (err) {
          setError('Failed to fetch product');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const productData = { name, price, imageUrl, category, stock, description, rating };
      
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/products/${id}`, productData);
      } else {
        await axios.post('http://localhost:5000/api/products', productData);
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving product');
      setLoading(false);
    }
  };

  if (loading && isEdit) return <LoadingSpinner />;

  return (
    <div className="container py-8" style={{ maxWidth: '600px' }}>
      <h2>{isEdit ? 'Edit Product' : 'Create Product'}</h2>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleSubmit} style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '1rem', marginTop: '2rem', border: '1px solid var(--border-color)' }}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Price ($)</label>
            <input type="number" step="0.01" className="form-control" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Stock</label>
            <input type="number" className="form-control" value={stock} onChange={(e) => setStock(Number(e.target.value))} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Image URL</label>
          <input type="text" className="form-control" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Category</label>
            <input type="text" className="form-control" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Rating (0-5)</label>
            <input type="number" step="0.1" min="0" max="5" className="form-control" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-control" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
        </button>
      </form>
    </div>
  );
}
