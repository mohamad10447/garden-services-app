import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../../Database/firebase";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../../CSS/AdminProducts.css";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const productsCollection = collection(db, "products");
      const productsSnapshot = await getDocs(productsCollection);
      const productList = productsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(productList);
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const productRef = doc(db, "products", id);
    await deleteDoc(productRef);
    setProducts(products.filter((product) => product.id !== id));
  };

  // Filter products based on search input
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-products-container">
      <h2>Manage Products</h2>
      <div className="div">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
       <button
               
                onClick={() => navigate("/admin/add-product")}
              >
                 Add Product
        </button>
      </div>
      
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-details">
              <h3>{product.name}</h3>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Price:</strong> ${product.price}</p>
              <p><strong>Size:</strong> {product.size}</p>
              <p><strong>Stock:</strong> {product.stock_quantity}</p>
              <p><strong>Weight:</strong> {product.weight}</p>
            </div>
            <div className="product-actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/admin/edit-product/${product.id}`)}
              >
                <FaEdit /> Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(product.id)}
              >
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
