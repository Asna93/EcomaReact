import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { selectCartCount } from '../redux/slices/cartSlice';
import '../styles/Navbar.css';

function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const cartCount = useSelector(selectCartCount);
    const { isAuthenticated, user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            dispatch(logout());
            navigate('/');
        }
    };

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
                                {cartCount > 0 && (
                                    <span className="badge bg-danger ms-1">
                                        {cartCount}
                                    </span>
                                )}
                            </NavLink>
                        </li>
                        
                        {/* Auth Links */}
                        {isAuthenticated ? (
                            <li className="nav-item dropdown">
                                <a 
                                    className="nav-link dropdown-toggle" 
                                    href="/profile" 
                                    id="navbarDropdown" 
                                    role="button" 
                                    data-bs-toggle="dropdown"
                                >
                                    <i className="bi bi-person-circle"></i> {user?.name}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link className="dropdown-item" to="/profile">
                                            <i className="bi bi-person"></i> Profile
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/orders">
                                            <i className="bi bi-box"></i> My Orders
                                        </Link>
                                    </li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li>
                                        <button 
                                            className="dropdown-item text-danger" 
                                            onClick={handleLogout}
                                        >
                                            <i className="bi bi-box-arrow-right"></i> Logout
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        ) : (
                            <li className="nav-item">
                                <Link to="/login" className="nav-link">
                                    <i className="bi bi-box-arrow-in-right"></i> Login
                                </Link>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;