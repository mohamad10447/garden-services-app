import React, { useState,useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { db, collection, addDoc, serverTimestamp, doc, updateDoc, getDoc } from '../Database/firebase.js';
import { getAuth } from '../Database/firebase.js';
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    email: "",
    phone: "",
  });
  const [loadingProfile, setLoadingProfile] = useState(true);
  const auth = getAuth();
  const user = auth.currentUser;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: 'checkout' } });
    }
  }, [user, navigate]);
  // Fetch user profile data on component mount
  useEffect(() => {
    
    const fetchUserProfile = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            
            // Parse address if stored in profile
            let addressParts = {
              street: "",
              city: "",
              state: "",
              zip: ""
            };
            
            if (userData.address) {
              const addressArray = userData.address.split(', ');
              if (addressArray.length >= 4) {
                addressParts = {
                  street: addressArray[0],
                  city: addressArray[1],
                  state: addressArray[2],
                  zip: addressArray[3]
                };
              }
            }

            setFormData({
              firstName: userData.firstName || userData.name?.split(' ')[0] || "",
              lastName: userData.lastName || userData.name?.split(' ').slice(1).join(' ') || "",
              email: userData.email || user.email || "",
              phone: userData.phone || "",
              address: addressParts.street,
              city: addressParts.city,
              state: addressParts.state,
              zipCode: addressParts.zip,
              companyName: userData.companyName || ""
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        } finally {
          setLoadingProfile(false);
        }
      } else {
        setLoadingProfile(false);
      }
    };

    fetchUserProfile();
  }, [user]);

  const totalPayment = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert("You must be logged in to place an order.");
      return;
    }
  
    try {
      const orderData = {
        userID: user.uid,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.state}, ${formData.zipCode}`,
        total_product: cart.length,
        total_price: totalPayment,
        placed_on: serverTimestamp(),
        payment_status: "Pending",
        delivery_status: "Processing",
        order_status: "Pending",
      };
  
      const orderRef = await addDoc(collection(db, "Order"), orderData);
      const orderID = orderRef.id;
  
      await Promise.all(
        cart.map(async (item) => {
          const orderDetailsData = {
            orderID,
            productID: item.id,
            price: item.price,
            quantity: item.quantity,
            date_of_purchase: serverTimestamp(),
          };
          await addDoc(collection(db, "OrderDetails"), orderDetailsData);

          const productRef = doc(db, "products", item.id);
          const productDoc = await getDoc(productRef);
          if (productDoc.exists()) {
            const currentStock = productDoc.data().stock_quantity;
            const newStock = currentStock - item.quantity;
            await updateDoc(productRef, { stock_quantity: newStock });
          }
        })
      );
  
      clearCart();
      navigate("/thank-you", { state: { orderDetails: orderData } });
      toast.success("Order placed successfully!");;
  
    } catch (error) {
      console.error("Error placing order: ", error);
      alert("Failed to place order. Please try again.");
    }
  };

  if (loadingProfile) {
    return (
      <div>
        <Header/>
        <div style={styles.checkoutPage}>
          <h2 style={styles.title}>Checkout</h2>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            Loading your profile information...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header/>
      <div style={styles.checkoutPage}>
        <h2 style={styles.title}>Checkout</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.section}>
            <h3>Delivery Address</h3>
            <input 
              type="text" 
              name="firstName" 
              placeholder="First Name" 
              value={formData.firstName}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="lastName" 
              placeholder="Last Name" 
              value={formData.lastName}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="companyName" 
              placeholder="Company Name (Optional)" 
              value={formData.companyName}
              onChange={handleChange} 
              style={styles.input} 
            />
            <input 
              type="text" 
              name="address" 
              placeholder="Street Address" 
              value={formData.address}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="city" 
              placeholder="City" 
              value={formData.city}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="state" 
              placeholder="State" 
              value={formData.state}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="zipCode" 
              placeholder="Zip Code" 
              value={formData.zipCode}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Email" 
              value={formData.email}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
            <input 
              type="text" 
              name="phone" 
              placeholder="Phone" 
              value={formData.phone}
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
          </div>

          <div style={styles.orderSummary}>
            <h3>Order Summary</h3>
            {cart.map((item) => (
              <div key={item.id} style={styles.summaryItem}>
                {item.name} x {item.quantity} - ${item.price * item.quantity}
              </div>
            ))}
            <h4>Total Payment: ${totalPayment.toFixed(2)}</h4>
          </div>
          
          <button type="submit" style={styles.submitButton}>Place Order</button>
        </form>
      </div>
      <Footer/>
    </div>
  );
};

const styles = {
  checkoutPage: { maxWidth: "600px", margin: "20px auto", padding: "20px", backgroundColor: "#f9f9f9", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)", textAlign: "center" },
  title: { fontSize: "24px", marginBottom: "20px", color: "#333" },
  form: { display: "flex", flexDirection: "column" },
  section: { marginBottom: "20px" },
  input: { padding: "10px", margin: "5px 0", border: "1px solid #ddd", borderRadius: "5px", width: "100%" },
  orderSummary: { margin: "20px 0", padding: "15px", backgroundColor: "#fff", borderRadius: "5px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" },
  summaryItem: { margin: "5px 0" },
  submitButton: { padding: "12px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "10px", fontSize: "16px" },
};

export default Checkout;