import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

function Navbar() {
    const { getCartCount } = useCart();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <i className="bi bi-shop"></i> E-Shop
                </Link>
                
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => 
                                    isActive ? "nav-link active" : "nav-link"
                                } 
                                to="/"
                            >
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => 
                                    isActive ? "nav-link active" : "nav-link"
                                } 
                                to="/products"
                            >
                                Products
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => 
                                    isActive ? "nav-link active" : "nav-link"
                                } 
                                to="/about"
                            >
                                About Us
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => 
                                    isActive ? "nav-link active" : "nav-link"
                                } 
                                to="/contact"
                            >
                                Contact Us
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => 
                                    isActive ? "nav-link active cart-link" : "nav-link cart-link"
                                } 
                                to="/cart"
                            >
                                <i className="bi bi-cart3"></i> Cart
                                {getCartCount() > 0 && (
                                    <span className="badge bg-danger ms-1">
                                        {getCartCount()}
                                    </span>
                                )}
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;