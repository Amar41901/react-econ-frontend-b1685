import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import './Dashboard.css';
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { toggleWishlist } from "../features/wishlistSlice";
import Pagination, { PAGE_SIZE } from "../components/Pagination";

function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const usersArr = useSelector((state=>state.usersdata))
    const products = useSelector((state) => state.products);
    const wishlist = useSelector((state) => state.wishlist);
    const cart = useSelector((state) => state.cart);
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('currentUserRole');
    const currentUser = usersArr.find((user) => user.email === email);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [currentPage, setCurrentPage] = useState(1);

    const categories = useMemo(
        () => [...new Set(products.map((product) => product.category).filter(Boolean))],
        [products]
    );

    const visibleProducts = useMemo(() => {
        const term = search.trim().toLowerCase();
        const priceLimit = Number(maxPrice);
        const filtered = products.filter((product) => {
            const matchesSearch = !term ||
                product.name?.toLowerCase().includes(term) ||
                product.description?.toLowerCase().includes(term);
            const matchesCategory = category === 'all' || product.category === category;
            const matchesPrice = !priceLimit || Number(product.price) <= priceLimit;
            return matchesSearch && matchesCategory && matchesPrice;
        });

        return [...filtered].sort((first, second) => {
            if (sortBy === 'price-low') return Number(first.price) - Number(second.price);
            if (sortBy === 'price-high') return Number(second.price) - Number(first.price);
            if (sortBy === 'oldest') {
                return new Date(first.createdAt || 0) - new Date(second.createdAt || 0);
            }
            return new Date(second.createdAt || 0) - new Date(first.createdAt || 0);
        });
    }, [products, search, category, maxPrice, sortBy]);

    const visibleTotalPages = Math.ceil(visibleProducts.length / PAGE_SIZE);
    const safeCurrentPage = Math.min(
        currentPage,
        Math.max(visibleTotalPages, 1)
    );
    const paginatedProducts = visibleProducts.slice(
        (safeCurrentPage - 1) * PAGE_SIZE,
        safeCurrentPage * PAGE_SIZE
    );

    const resetPage = (setter) => (event) => {
        setter(event.target.value);
        setCurrentPage(1);
    };

    const customerWishlist = email ? wishlist[email] ?? [] : [];
    const customerCart = email ? cart[email] ?? [] : [];
    
    const handleLogout = () =>{
        localStorage.removeItem('email');
        localStorage.removeItem('currentUserRole');
        navigate('/login');
    }

    if (!currentUser) {
        return (
            <div>
                <h2>No logged-in user found.</h2>
                <button onClick={() => navigate('/login')}>Go to login</button>
            </div>
        );
    }

    if (role === 'admin' || currentUser.role === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return (
        <div>
            <div className="dashboard-header">
                <h1>Welcome {currentUser.username} 🖐 !!!</h1>
                <button id='logout-button' onClick={handleLogout}>Log out</button>
            </div>

            <section className="customer-catalog">
                <div className="catalog-heading">
                    <div>
                        <p>Browse store</p>
                        <h2>Products</h2>
                    </div>
                    <span>{visibleProducts.length} product(s)</span>
                </div>

                <div className="catalog-controls">
                    <label>Search
                        <input type="search" value={search} onChange={resetPage(setSearch)} placeholder="Search products" />
                    </label>
                    <label>Category
                        <select value={category} onChange={resetPage(setCategory)}>
                            <option value="all">All categories</option>
                            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                    <label>Maximum price
                        <input type="number" min="0" value={maxPrice} onChange={resetPage(setMaxPrice)} />
                    </label>
                    <label>Sort by
                        <select value={sortBy} onChange={resetPage(setSortBy)}>
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                        </select>
                    </label>
                </div>

                {visibleProducts.length === 0 ? (
                    <p className="catalog-empty">No products match your filters.</p>
                ) : (
                    <div className="catalog-grid">
                        {paginatedProducts.map((product) => {
                            const inWishlist = customerWishlist.some((item) => item.id === product.id);
                            const cartItem = customerCart.find((item) => item.id === product.id);
                            const selectedQuantity = cartItem?.quantity ?? 0;
                            const outOfStock = Number(product.stock) <= 0;
                            return (
                                <article className="catalog-card" key={product.id}>
                                    {product.imageUrl
                                        ? <img src={product.imageUrl} alt={product.name} />
                                        : <div className="catalog-placeholder">No image</div>}
                                    <div className="catalog-card-body">
                                        <p className="catalog-category">{product.category}</p>
                                        <h3>{product.name}</h3>
                                        <p>{product.description || 'No description'}</p>
                                        <strong>₹{Number(product.price).toFixed(2)}</strong>
                                        <span>{outOfStock ? 'Out of stock' : `In stock: ${product.stock}`}</span>
                                        <div className="catalog-actions">
                                            <button
                                                type="button"
                                                disabled={outOfStock}
                                                onClick={() => dispatch(addToCart({ owner: email, product }))}
                                            >
                                                {selectedQuantity > 0
                                                    ? `Add to cart (${selectedQuantity} selected)`
                                                    : 'Add to cart'}
                                            </button>
                                            <button
                                                type="button"
                                                className={inWishlist ? 'wishlist-active' : ''}
                                                onClick={() => dispatch(toggleWishlist({ owner: email, product }))}
                                            >
                                                {inWishlist ? 'Remove wishlist' : 'Add to wishlist'}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
                <Pagination
                    currentPage={safeCurrentPage}
                    totalItems={visibleProducts.length}
                    onPageChange={(page) => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                />
            </section>
        </div>
    );
}

export default Dashboard;