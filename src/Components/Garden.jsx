import { useState, useEffect } from "react";
import "../CSS/Garden.css";
import Product from "./Product";
import Chatbot from "./Chatbot";
import { useLocation } from 'react-router-dom';

export default function Garden() {
    const [category, setCategory] = useState("all");
    const [searchValue, setSearchValue] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const location = useLocation();
    const successMessage = location.state?.successMessage;

    useEffect(() => {
        window.scrollTo(0, 0);

        if (successMessage) {
            setShowPopup(true);

            setTimeout(() => {
                setShowPopup(false);
            }, 3000);
        }
    }, [successMessage]);

    return (
        <div className="shop-container">
            <h3>Our Products</h3>

            {showPopup && successMessage && (
                <div className="popup-message">
                    {successMessage}
                </div>
            )}

            <div className="filter-section">
                <label>Filter by:</label>
                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setSearchValue("");
                        setMinPrice("");
                        setMaxPrice("");
                    }}
                >
                    <option value="all">All</option>
                    <option value="name">Name</option>
                    <option value="description">Description</option>
                    <option value="price">Price Range</option>
                </select>

                {category === "name" || category === "description" ? (
                    <input
                        type="text"
                        placeholder={`Search by ${category}`}
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                ) : null}

                {category === "price" && (
                    <div className="price-inputs">
                        <input
                            type="number"
                            placeholder="Min Price"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />
                        <span className="to-label">to</span>
                        <input
                            type="number"
                            placeholder="Max Price"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                )}
            </div>

            <Chatbot />

            <Product
                category={category}
                searchValue={searchValue}
                minPrice={minPrice}
                maxPrice={maxPrice}
            />
        </div>
    );
}
