function OffersSection() {
    const offers = [
        {
            id: 1,
            title: 'Electronics',
            discount: 'Up to 40% OFF',
            image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
            bgColor: '#667eea'
        },
        {
            id: 2,
            title: 'Fashion',
            discount: 'Min 50% OFF',
            image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
            bgColor: '#f093fb'
        },
        {
            id: 3,
            title: 'Jewelry',
            discount: 'Up to 60% OFF',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop',
            bgColor: '#4facfe'
        },
        {
            id: 4,
            title: 'Accessories',
            discount: 'Up to 30% OFF',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
            bgColor: '#43e97b'
        }
    ];

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4 fw-bold">Today's Best Offers</h2>
            <div className="row g-4">
                {offers.map(offer => (
                    <div key={offer.id} className="col-12 col-sm-6 col-md-3">
                        <div className="card h-100 shadow-sm offer-card" style={{ cursor: 'pointer' }}>
                            <img 
                                src={offer.image} 
                                className="card-img-top" 
                                alt={offer.title}
                                style={{ height: '200px', objectFit: 'cover' }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{offer.title}</h5>
                                <p className="card-text text-success fw-bold fs-5">
                                    {offer.discount}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default OffersSection;