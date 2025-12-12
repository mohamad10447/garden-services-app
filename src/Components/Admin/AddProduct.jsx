import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../Database/firebase";
import { uploadImageToSupabase } from "../../ApiServices/supabaseUpload";
import { useNavigate } from "react-router-dom";
import "../../CSS/AddProduct.css"
// Add Product
const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    weight: "",
    size: "",
    stock_quantity: "",
    description: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setProduct({ ...product, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = "";
      if (product.image) {
        const uploadResult = await uploadImageToSupabase(product.image);
        console.log("Upload Result:", uploadResult);
        if (uploadResult.success) {
          imageUrl = uploadResult.imageUrl;
        } else {
          alert("Image upload failed");
          setLoading(false);
          return;
        }
      }

      await addDoc(collection(db, "products"), { ...product, image: imageUrl });
      alert("Product added successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product");
    }
    setLoading(false);
  };


  return (
    <div className="add-product">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" onChange={handleChange} required min={1}/>
        <input type="text" name="category" placeholder="Category" onChange={handleChange} required />
        <input type="text" name="brand" placeholder="Brand" onChange={handleChange} required />
        <input type="text" name="weight" placeholder="Weight" onChange={handleChange} required />
        <input type="text" name="size" placeholder="Size" onChange={handleChange} required />
        <input type="number" name="stock_quantity" placeholder="Stock Quantity" onChange={handleChange} required min={1} />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />
        <input type="file" accept="image/*" onChange={handleImageChange} required />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;