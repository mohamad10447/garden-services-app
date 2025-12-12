import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProducts } from "../Database/firebase";
import { useCart } from "../context/CartContext";
import "../CSS/ProductDetails.css";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const getProduct = async () => {
            const allProducts = await fetchProducts();
            const foundProduct = allProducts.find(p => p.id === id);
            setProduct(foundProduct);
        };
        getProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product);
        navigate("/GardenShop", { state: { successMessage: `${product.name} added to cart!` } });
    };

    if (!product) return <p>Loading product details...</p>;

    return (
        <div className="product-details">
            <img src={product.image} alt={product.name} className="details-image" />
            <h1>{product.name}</h1>
            <p><strong>Price:</strong> USD {product.price}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Stock:</strong> {product.stock_quantity}</p>

            <button onClick={handleAddToCart} className="add-to-cart-btn">
                Add to Cart
            </button>
        </div>
    );
}
