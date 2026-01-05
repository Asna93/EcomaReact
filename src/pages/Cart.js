import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
    removeFromCart, 
    updateQuantity, 
    clearCart,
    selectCartItems,
    selectCartTotal 
} from '../redux/slices/cartSlice';
import '../styles/Cart.css';

function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const cartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);
    const { isAuthenticated } = useSelector((state) => state.auth);

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        if (!isAuthenticated) {
            alert('Please login to proceed to checkout');
            navigate('/login');
            return;
        }

        alert('✓ Order placed successfully! Total: $' + cartTotal);
        dispatch(clearCart());
        navigate('/');
    };

    if (cartItems.length === 0) {
        return (
            <div className="container text-center my-5 py-5" style={{ paddingTop: '80px' }}>
                <i className="bi bi-cart-x display-1 text-muted"></i>
                <h2 className="mt-4">Your Cart is Empty</h2>
                <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet</p>
                <Link to="/products" className="btn btn-primary btn-lg">
                    <i className="bi bi-bag"></i> Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container my-5" style={{ paddingTop: '80px' }}>
            <h2 className="mb-4">
                <i className="bi bi-cart3"></i> Shopping Cart 
                <span className="text-muted fs-5"> ({cartItems.length} items)</span>
            </h2>

            <div className="row">
                {/* Cart Items Section */}
                <div className="col-lg-8">
                    {cartItems.map(item => (
                        <div key={item.id} className="card mb-3 cart-item shadow-sm">
                            <div className="row g-0">
                                <div className="col-md-3">
                                    <img 
                                        src={item.image} 
                                        alt={item.title}
                                        className="img-fluid p-3"
                                        style={{ 
                                            height: '200px', 
                                            objectFit: 'contain',
                                            width: '100%'
                                        }}
                                    />
                                </div>
                                <div className="col-md-9">
                                    <div className="card-body">
                                        <h5 className="card-title">{item.title}</h5>
                                        <p className="text-muted text-capitalize">
                                            <small>Category: {item.category}</small>
                                        </p>
                                        
                                        <div className="d-flex justify-content-between align-items-center flex-wrap">
                                            <div className="mb-2">
                                                <span className="h5 text-danger fw-bold">
                                                    ${item.price}
                                                </span>
                                                <span className="text-muted ms-2">
                                                    x {item.quantity}
                                                </span>
                                            </div>
                                            
                                            <div className="d-flex align-items-center gap-3">
                                                {/* Quantity Controls */}
                                                <div className="input-group" style={{ width: '130px' }}>
                                                    <button 
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => dispatch(updateQuantity({ 
                                                            productId: item.id, 
                                                            quantity: item.quantity - 1 
                                                        }))}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                    <input 
                                                        type="text" 
                                                        className="form-control form-control-sm text-center" 
                                                        value={item.quantity}
                                                        readOnly
                                                    />
                                                    <button 
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => dispatch(updateQuantity({ 
                                                            productId: item.id, 
                                                            quantity: item.quantity + 1 
                                                        }))}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                
                                                {/* Remove Button */}
                                                <button 
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => {
                                                        if (window.confirm('Remove this item from cart?')) {
                                                            dispatch(removeFromCart(item.id));
                                                        }
                                                    }}
                                                    title="Remove item"
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-3">
                                            <strong className="text-primary">
                                                Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Action Buttons */}
                    <div className="d-flex justify-content-between align-items-center">
                        <button 
                            className="btn btn-outline-danger"
                            onClick={() => {
                                if (window.confirm('Are you sure you want to clear the entire cart?')) {
                                    dispatch(clearCart());
                                }
                            }}
                        >
                            <i className="bi bi-trash"></i> Clear Cart
                        </button>
                        
                        <Link to="/products" className="btn btn-outline-primary">
                            <i className="bi bi-arrow-left"></i> Continue Shopping
                        </Link>
                    </div>
                </div>

                {/* Order Summary Section */}
                <div className="col-lg-4">
                    <div className="card shadow-sm sticky-top" style={{ top: '100px' }}>
                        <div className="card-body">
                            <h5 className="card-title mb-4">
                                <i className="bi bi-receipt"></i> Order Summary
                            </h5>
                            
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal:</span>
                                <span className="fw-bold">${cartTotal}</span>
                            </div>
                            
                            <div className="d-flex justify-content-between mb-2">
                                <span>Shipping:</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            
                            <div className="d-flex justify-content-between mb-2">
                                <span>Tax (0%):</span>
                                <span>$0.00</span>
                            </div>
                            
                            <hr />
                            
                            <div className="d-flex justify-content-between mb-4">
                                <strong className="fs-5">Total:</strong>
                                <strong className="text-danger fs-4">${cartTotal}</strong>
                            </div>

                            <button 
                                className="btn btn-primary w-100 btn-lg fw-bold mb-3"
                                onClick={handleCheckout}
                            >
                                <i className="bi bi-credit-card"></i> Proceed to Checkout
                            </button>

                            {!isAuthenticated && (
                                <div className="alert alert-warning py-2">
                                    <small>
                                        <i className="bi bi-info-circle"></i> Please login to checkout
                                    </small>
                                </div>
                            )}

                            <Link 
                                to="/products" 
                                className="btn btn-outline-secondary w-100"
                            >
                                <i className="bi bi-arrow-left"></i> Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Security Badge */}
                    <div className="card mt-3 bg-light border-0">
                        <div className="card-body text-center">
                            <i className="bi bi-shield-check text-success fs-3"></i>
                            <h6 className="card-title mt-2 mb-1">Safe & Secure Payment</h6>
                            <small className="text-muted">
                                Your payment information is processed securely. We do not store credit card details.
                            </small>
                        </div>
                    </div>

                    {/* Shipping Info */}
                    <div className="card mt-3 bg-light border-0">
                        <div className="card-body">
                            <h6 className="card-title">
                                <i className="bi bi-truck"></i> Shipping Information
                            </h6>
                            <ul className="list-unstyled small mb-0">
                                <li className="mb-2">
                                    <i className="bi bi-check-circle text-success"></i> Free shipping on orders over $50
                                </li>
                                <li className="mb-2">
                                    <i className="bi bi-check-circle text-success"></i> Express delivery available
                                </li>
                                <li>
                                    <i className="bi bi-check-circle text-success"></i> Track your order anytime
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;