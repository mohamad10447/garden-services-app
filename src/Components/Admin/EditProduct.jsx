import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../Database/firebase";
import { uploadImageToSupabase } from "../../ApiServices/supabaseUpload";
import "../../CSS/EditProduct.css";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    weight: "",
    size: "",
    stock_quantity: "",
    description: "",
    image: "",
  });
  const [newImage, setNewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const productRef = doc(db, "products", id);
      const productSnap = await getDoc(productRef);

      if (productSnap.exists()) {
        setProduct({ id: productSnap.id, ...productSnap.data() });
      } else {
        alert("Product not found!");
        navigate("/admin/products");
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setNewImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = product.image;

      if (newImage) {
        const uploadResult = await uploadImageToSupabase(newImage);
        if (uploadResult.success) {
          imageUrl = uploadResult.imageUrl;
        } else {
          alert("Image upload failed");
          setLoading(false);
          return;
        }
      }

      const productRef = doc(db, "products", id);
      await updateDoc(productRef, { ...product, image: imageUrl });

      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product");
    }

    setLoading(false);
  };

  return (
    <div className="edit-product-container">
      <h2>Edit Product</h2>
      <form className="edit-product-form" onSubmit={handleSubmit}>
        <input type="text" name="name" value={product.name} placeholder="Name" onChange={handleChange} required />
        <input type="number" name="price" value={product.price} placeholder="Price" onChange={handleChange} required />
        <input type="text" name="category" value={product.category} placeholder="Category" onChange={handleChange} required />
        <input type="text" name="brand" value={product.brand} placeholder="Brand" onChange={handleChange} required />
        <input type="text" name="weight" value={product.weight} placeholder="Weight" onChange={handleChange} required />
        <input type="text" name="size" value={product.size} placeholder="Size" onChange={handleChange} required />
        <input type="number" name="stock_quantity" value={product.stock_quantity} placeholder="Stock Quantity" onChange={handleChange} required />
        <textarea name="description" value={product.description} placeholder="Description" onChange={handleChange} required />

        {product.image && (
          <div className="image-preview">
            <img src={product.image} alt="Current Product" />
          </div>
        )}

        <div className="file-input">
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;