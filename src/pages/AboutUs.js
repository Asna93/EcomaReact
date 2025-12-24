function AboutUs() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <div className="bg-primary text-white py-5">
                <div className="container text-center">
                    <h1 className="display-4 fw-bold mb-3" style={{ marginTop: "20px" }}>About E-Shop</h1>
                    <p className="lead">Your Trusted Shopping Partner Since 2024</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container my-5">
                <div className="row align-items-center mb-5">
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img 
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop" 
                            alt="Shopping"
                            className="img-fluid rounded shadow"
                        />
                    </div>
                    <div className="col-md-6">
                        <h2 className="mb-4">Our Story</h2>
                        <p className="lead mb-3">
                            Welcome to E-Shop, your number one source for all things shopping. 
                            We're dedicated to providing you the very best of products, with an 
                            emphasis on quality, customer service, and uniqueness.
                        </p>
                        <p>
                            Founded in 2024, E-Shop has come a long way from its beginnings. 
                            When we first started out, our passion for providing the best shopping 
                            experience drove us to create this platform, and gave us the impetus to 
                            turn hard work and inspiration into a booming online store.
                        </p>
                        <p>
                            We now serve customers all over the world and are thrilled to be a part 
                            of the fair trade wing of the e-commerce industry.
                        </p>
                    </div>
                </div>

                {/* Values Section */}
                <div className="row text-center my-5 py-5 bg-light rounded">
                    <div className="col-12 mb-4">
                        <h2 className="fw-bold">Why Choose Us?</h2>
                        <p className="text-muted">We believe in delivering excellence</p>
                    </div>
                    
                    <div className="col-md-4 mb-4">
                        <div className="p-4">
                            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                                 style={{ width: '80px', height: '80px' }}>
                                <i className="bi bi-award display-5"></i>
                            </div>
                            <h4 className="mb-3">Quality Products</h4>
                            <p className="text-muted">
                                We ensure all products meet our high quality standards before they reach you
                            </p>
                        </div>
                    </div>
                    
                    <div className="col-md-4 mb-4">
                        <div className="p-4">
                            <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                                 style={{ width: '80px', height: '80px' }}>
                                <i className="bi bi-people display-5"></i>
                            </div>
                            <h4 className="mb-3">Customer First</h4>
                            <p className="text-muted">
                                Your satisfaction is our top priority. We're here to help 24/7
                            </p>
                        </div>
                    </div>
                    
                    <div className="col-md-4 mb-4">
                        <div className="p-4">
                            <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                                 style={{ width: '80px', height: '80px' }}>
                                <i className="bi bi-globe display-5"></i>
                            </div>
                            <h4 className="mb-3">Worldwide Shipping</h4>
                            <p className="text-muted">
                                We deliver to customers around the globe with fast and reliable shipping
                            </p>
                        </div>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="row my-5">
                    <div className="col-md-6 mb-4">
                        <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body p-4">
                                <div className="text-primary mb-3">
                                    <i className="bi bi-bullseye display-4"></i>
                                </div>
                                <h3 className="mb-3">Our Mission</h3>
                                <p>
                                    To provide an exceptional online shopping experience by offering 
                                    high-quality products, outstanding customer service, and competitive prices. 
                                    We strive to make online shopping easy, enjoyable, and accessible to everyone.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-md-6 mb-4">
                        <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body p-4">
                                <div className="text-success mb-3">
                                    <i className="bi bi-eye display-4"></i>
                                </div>
                                <h3 className="mb-3">Our Vision</h3>
                                <p>
                                    To become the most trusted and preferred online shopping destination 
                                    globally, known for our commitment to quality, innovation, and customer 
                                    satisfaction. We aim to revolutionize the e-commerce experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="row text-center py-5 bg-dark text-white rounded">
                    <div className="col-md-3 col-6 mb-3">
                        <h2 className="display-4 fw-bold">10K+</h2>
                        <p>Happy Customers</p>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                        <h2 className="display-4 fw-bold">500+</h2>
                        <p>Products</p>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                        <h2 className="display-4 fw-bold">50+</h2>
                        <p>Countries</p>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                        <h2 className="display-4 fw-bold">4.8★</h2>
                        <p>Average Rating</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;