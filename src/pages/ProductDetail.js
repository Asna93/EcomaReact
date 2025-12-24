import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await fetch(`https://fakestoreapi.com/products/${id}`);
            
            if (!response.ok) {
                throw new Error('Product not found');
            }
            
            const data = await response.json();
            setProduct(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        alert(`✓ ${quantity} item(s) added to cart!`);
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/cart');
    };

    if (loading) {
        return (
            <div className="container text-center my-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading product details...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="container text-center my-5">
                <div className="alert alert-danger">
                    <h4>Product not found</h4>
                    <p>{error}</p>
                    <button 
                        className="btn btn-primary mt-3" 
                        onClick={() => navigate('/products')}
                    >
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container my-5" style={{ paddingTop: '30px' }}>
            <button 
                className="btn btn-outline-secondary mb-4" 
                onClick={() => navigate(-1)}
            >
                <i className="bi bi-arrow-left"></i> Back
            </button>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="text-center p-5 bg-white rounded shadow-sm">
                        <img 
                            src={product.image} 
                            alt={product.title}
                            style={{ 
                                maxWidth: '100%', 
                                maxHeight: '500px', 
                                objectFit: 'contain' 
                            }}
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <h1 className="mb-3">{product.title}</h1>
                    
                    <div className="d-flex align-items-center mb-3">
                        <span className="text-warning me-2">
                            <i className="bi bi-star-fill"></i> {product.rating?.rate || 'N/A'}
                        </span>
                        <span className="text-muted">
                            ({product.rating?.count || 0} reviews)
                        </span>
                    </div>

                    <h2 className="text-danger mb-4">${product.price}</h2>

                    <div className="mb-4">
                        <span className="badge bg-secondary text-uppercase">
                            {product.category}
                        </span>
                    </div>

                    <h5 className="mb-3">Description:</h5>
                    <p className="text-muted mb-4">{product.description}</p>

                    <div className="mb-4">
                        <label className="form-label fw-bold">Quantity:</label>
                        <div className="input-group" style={{ maxWidth: '150px' }}>
                            <button 
                                className="btn btn-outline-secondary" 
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            >
                                -
                            </button>
                            <input 
                                type="number" 
                                className="form-control text-center" 
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                min="1"
                            />
                            <button 
                                className="btn btn-outline-secondary" 
                                onClick={() => setQuantity(quantity + 1)}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="d-grid gap-3">
                        <button 
                            className="btn btn-warning btn-lg fw-bold"
                            onClick={handleAddToCart}
                        >
                            <i className="bi bi-cart-plus"></i> Add to Cart
                        </button>
                        <button 
                            className="btn btn-primary btn-lg fw-bold"
                            onClick={handleBuyNow}
                        >
                            <i className="bi bi-lightning-fill"></i> Buy Now
                        </button>
                    </div>

                    <div className="mt-4 p-3 bg-light rounded">
                        <ul className="list-unstyled mb-0">
                            <li className="mb-2">
                                <i className="bi bi-truck text-success"></i> 
                                <span className="ms-2">Free delivery on orders above $50</span>
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-arrow-clockwise text-primary"></i> 
                                <span className="ms-2">30-day return policy</span>
                            </li>
                            <li>
                                <i className="bi bi-shield-check text-warning"></i> 
                                <span className="ms-2">1 year warranty</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Related Products Section (Optional) */}
            <div className="mt-5">
                <h3 className="mb-4">Product Details</h3>
                <div className="card">
                    <div className="card-body">
                        <table className="table table-borderless">
                            <tbody>
                                <tr>
                                    <td className="fw-bold" style={{ width: '150px' }}>Category:</td>
                                    <td className="text-capitalize">{product.category}</td>
                                </tr>
                                <tr>
                                    <td className="fw-bold">Rating:</td>
                                    <td>
                                        <span className="text-warning">
                                            <i className="bi bi-star-fill"></i> 
                                            {product.rating?.rate || 'N/A'}
                                        </span> 
                                        <span className="text-muted ms-2">
                                            (Based on {product.rating?.count || 0} reviews)
                                        </span>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="fw-bold">Availability:</td>
                                    <td>
                                        <span className="badge bg-success">In Stock</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="fw-bold">Shipping:</td>
                                    <td>Free shipping on orders over $50</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;