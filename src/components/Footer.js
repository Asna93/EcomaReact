import { Link } from 'react-router-dom';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-light pt-5 pb-3 mt-5">
            <div className="container">
                <div className="row">
                    {/* About Section */}
                    <div className="col-md-3 mb-4">
                        <h5 className="mb-3">
                            <i className="bi bi-shop text-warning"></i> E-Shop
                        </h5>
                        <p className="text-muted">
                            Your one-stop destination for all your shopping needs. 
                            Quality products at great prices with fast delivery.
                        </p>
                        <div className="d-flex gap-2 mt-3">
                            <a href="#" className="btn btn-outline-light btn-sm">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm">
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm">
                                <i className="bi bi-youtube"></i>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-3 mb-4">
                        <h5 className="mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Home
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/products" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Products
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/about" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> About Us
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/contact" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Contact Us
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/cart" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Shopping Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="col-md-3 mb-4">
                        <h5 className="mb-3">Customer Service</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="#" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Track Order
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Return Policy
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Shipping Information
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> FAQs
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-muted text-decoration-none">
                                    <i className="bi bi-chevron-right"></i> Customer Support
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-3 mb-4">
                        <h5 className="mb-3">Get In Touch</h5>
                        <ul className="list-unstyled text-muted">
                            <li className="mb-3">
                                <i className="bi bi-geo-alt-fill text-warning"></i>
                                <span className="ms-2">
                                    123 E-Shop Street<br />
                                    <span className="ms-4">City, State 12345</span>
                                </span>
                            </li>
                            <li className="mb-3">
                                <i className="bi bi-envelope-fill text-warning"></i>
                                <span className="ms-2">support@eshop.com</span>
                            </li>
                            <li className="mb-3">
                                <i className="bi bi-telephone-fill text-warning"></i>
                                <span className="ms-2">+1 (555) 123-4567</span>
                            </li>
                            <li className="mb-3">
                                <i className="bi bi-clock-fill text-warning"></i>
                                <span className="ms-2">Mon-Fri: 9AM - 6PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="row mt-4 mb-4">
                    <div className="col-12">
                        <div className="card bg-secondary border-0">
                            <div className="card-body text-center py-4">
                                <h5 className="text-white mb-3">
                                    <i className="bi bi-envelope-heart"></i> Subscribe to Our Newsletter
                                </h5>
                                <p className="text-light mb-3">
                                    Get the latest updates on new products and upcoming sales
                                </p>
                                <div className="row justify-content-center">
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input 
                                                type="email" 
                                                className="form-control" 
                                                placeholder="Enter your email"
                                            />
                                            <button className="btn btn-warning" type="button">
                                                Subscribe
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="row mb-4">
                    <div className="col-12 text-center">
                        <p className="text-muted mb-2">We Accept</p>
                        <div className="d-flex justify-content-center gap-3 flex-wrap">
                            <span className="badge bg-light text-dark p-2">
                                <i className="bi bi-credit-card"></i> Visa
                            </span>
                            <span className="badge bg-light text-dark p-2">
                                <i className="bi bi-credit-card-2-front"></i> Mastercard
                            </span>
                            <span className="badge bg-light text-dark p-2">
                                <i className="bi bi-paypal"></i> PayPal
                            </span>
                            <span className="badge bg-light text-dark p-2">
                                <i className="bi bi-google"></i> Google Pay
                            </span>
                            <span className="badge bg-light text-dark p-2">
                                <i className="bi bi-apple"></i> Apple Pay
                            </span>
                        </div>
                    </div>
                </div>

                <hr className="bg-secondary" />

                {/* Bottom Footer */}
                <div className="row">
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        <p className="text-muted mb-0">
                            © {currentYear} E-Shop. All rights reserved.
                        </p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <a href="#" className="text-muted text-decoration-none me-3">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-muted text-decoration-none me-3">
                            Terms of Service
                        </a>
                        <a href="#" className="text-muted text-decoration-none">
                            Cookie Policy
                        </a>
                    </div>
                </div>

                {/* Back to Top Button */}
                <div className="text-center mt-4">
                    <button 
                        className="btn btn-outline-light btn-sm"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <i className="bi bi-arrow-up"></i> Back to Top
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;