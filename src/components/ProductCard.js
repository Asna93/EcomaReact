import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(addToCart(product));
        alert('✓ Product added to cart!');
    };

    return (
        <Link 
            to={`/products/${product.id}`} 
            className="text-decoration-none"
        >
            <div className="card product-card h-100 shadow-sm">
                <div className="product-image-container">
                    <img 
                        src={product.image} 
                        className="card-img-top product-image" 
                        alt={product.title}
                    />
                </div>
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title product-title text-truncate-2">
                        {product.title}
                    </h5>
                    <div className="mt-auto">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="h5 mb-0 text-danger fw-bold">
                                ${product.price}
                            </span>
                            <span className="text-warning">
                                <i className="bi bi-star-fill"></i> {product.rating?.rate || 'N/A'}
                                <small className="text-muted"> ({product.rating?.count || 0})</small>
                            </span>
                        </div>
                        <button 
                            className="btn btn-warning w-100 fw-bold"
                            onClick={handleAddToCart}
                        >
                            <i className="bi bi-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;