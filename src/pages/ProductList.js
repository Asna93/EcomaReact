import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productsSlice';
import { fetchCategories } from '../redux/slices/categoriesSlice';
import { setFilter, selectFilteredProducts } from '../redux/slices/productsSlice';
import ProductCard from '../components/ProductCard';

function ProductList() {
    const dispatch = useDispatch();
    
    const products = useSelector(selectFilteredProducts);
    const { loading, error, filters } = useSelector((state) => state.products);
    const { items: categories } = useSelector((state) => state.categories);

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchCategories());
    }, [dispatch]);

    const handleCategoryChange = (category) => {
        dispatch(setFilter({ category }));
    };

    const handleSortChange = (e) => {
        dispatch(setFilter({ sortBy: e.target.value }));
    };

    const handleSearchChange = (e) => {
        dispatch(setFilter({ searchQuery: e.target.value }));
    };

    if (loading) {
        return (
            <div className="container text-center my-5" style={{ paddingTop: '80px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container text-center my-5" style={{ paddingTop: '80px' }}>
                <div className="alert alert-danger">
                    <h4>Error loading products</h4>
                    <p>{error}</p>
                    <button 
                        className="btn btn-primary" 
                        onClick={() => dispatch(fetchProducts())}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container my-5" style={{ paddingTop: '80px' }}>
            <h2 className="text-center mb-4">All Products</h2>

            {/* Filters Section */}
            <div className="row mb-4">
                <div className="col-md-4 mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search products..."
                        value={filters.searchQuery}
                        onChange={handleSearchChange}
                    />
                </div>
                <div className="col-md-4 mb-3">
                    <select
                        className="form-select"
                        value={filters.category}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category === 'all' ? 'All Categories' : category.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-md-4 mb-3">
                    <select
                        className="form-select"
                        value={filters.sortBy}
                        onChange={handleSortChange}
                    >
                        <option value="default">Sort By</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Rating</option>
                    </select>
                </div>
            </div>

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

            {products.length === 0 && (
                <div className="text-center py-5">
                    <i className="bi bi-search display-1 text-muted"></i>
                    <h3 className="mt-3">No products found</h3>
                    <p className="text-muted">Try adjusting your filters</p>
                </div>
            )}
        </div>
    );
}

export default ProductList;