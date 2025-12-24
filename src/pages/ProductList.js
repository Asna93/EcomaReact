import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch('https://fakestoreapi.com/products');
            
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            
            const data = await response.json();
            setProducts(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container text-center my-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container text-center my-5">
                <div className="alert alert-danger">
                    <h4>Error loading products</h4>
                    <p>{error}</p>
                    <button className="btn btn-primary" onClick={fetchProducts}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container my-5" style={{ paddingTop: '30px' }}>
            <h2 className="text-center mb-4">All Products</h2>
            <p className="text-center text-muted mb-5">
                Showing {products.length} products
            </p>
            
            <div className="row g-4">
                {products.map(product => (
                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;