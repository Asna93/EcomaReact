import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import OffersSection from '../components/OffersSection';

function Home() {
    return (
        <div className="home-page">
            <Carousel />
            
            <OffersSection />
            
            <div className="container text-center my-5 py-5">
                <h2 className="display-4 mb-3">Welcome to E-Shop</h2>
                <p className="lead text-muted mb-4">
                    Your one-stop destination for all your shopping needs
                </p>
                <Link to="/products" className="btn btn-primary btn-lg px-5">
                    Shop Now <i className="bi bi-arrow-right"></i>
                </Link>
            </div>

            <div className="container my-5">
                <div className="row text-center g-4">
                    <div className="col-md-4">
                        <div className="p-4">
                            <i className="bi bi-truck fs-1 text-primary mb-3"></i>
                            <h4>Free Shipping</h4>
                            <p className="text-muted">On orders above $50</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="p-4">
                            <i className="bi bi-arrow-clockwise fs-1 text-success mb-3"></i>
                            <h4>Easy Returns</h4>
                            <p className="text-muted">30-day return policy</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="p-4">
                            <i className="bi bi-shield-check fs-1 text-warning mb-3"></i>
                            <h4>Secure Payment</h4>
                            <p className="text-muted">100% secure transactions</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;