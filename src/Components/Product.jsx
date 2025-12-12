import { useState, useEffect } from "react";
import { fetchProducts } from "../Database/firebase";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../CSS/Product.css";


export default function Product({
    category = "all",
    searchValue = "",
    minPrice = "",
    maxPrice = "",
    limit = null, // NEW: Optional limit for how many products to show
}) {
    const [products, setProducts] = useState([]);
    const [notification, setNotification] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const loadProducts = async () => {
            const fetchedProducts = await fetchProducts();
            setProducts(fetchedProducts);
        };
        loadProducts();
    }, []);

    const filteredProducts = products.filter((product) => {
        if (category === "all") return true;

        if (category === "name") {
            return product.name?.toLowerCase().includes(searchValue.toLowerCase());
        }

        if (category === "description") {
            return product.description?.toLowerCase().includes(searchValue.toLowerCase());
        }

        if (category === "price") {
            const price = parseFloat(product.price);
            const min = parseFloat(minPrice) || 0;
            const max = parseFloat(maxPrice) || Infinity;
            return price >= min && price <= max;
        }

        return true;
    });

    const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

    const handleAddToCart = (product) => {
        addToCart(product);
        setNotification(`${product.name} added to cart!`);
        setTimeout(() => setNotification(null), 3000);
    };

    return (
        <div className="product">
            {notification && <div className="notification">{notification}</div>}

            {displayedProducts.map((product) => (
                <div key={product.id} className="product-item">
                    <Link to={`/product/${product.id}`} className="product-link">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="product-image"
                            loading="lazy"
                        />
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-price">
                            <span>USD</span> <span>{product.price}</span>
                        </p>
                        <p className="product-description">{product.description}</p>
                        <p className="product-stock">Stock: {product.stock_quantity}</p>
                    </Link>

                    <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}