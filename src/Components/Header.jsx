import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaList, FaShoppingCart, FaUser, FaBox } from "react-icons/fa";
import { auth, db } from "../Database/firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import "../CSS/Header.css";
import { useCart } from "../context/CartContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [ordersCount, setOrdersCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useCart();

  // Monitor authentication state and fetch user data
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch user data from Firestore
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        } else {
          setUserData({ profilePicture: null });
        }
        
        // Fetch orders count
        fetchOrdersCount(currentUser.uid);
      } else {
        setUserData(null);
        setOrdersCount(0);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchOrdersCount = async (userId) => {
    try {
      const ordersRef = collection(db, 'users', userId, 'orders');
      const q = query(ordersRef, where('status', '!=', 'cart'));
      const querySnapshot = await getDocs(q);
      setOrdersCount(querySnapshot.size);
    } catch (error) {
      console.error("Error fetching orders count:", error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/Login");
  };

  return (
    <header>
      <div className="Logo">
        <Link to="/Home">
          <h1 className="Logo">Garden Haven</h1>
        </Link>
      </div>

      <ul className={`menu ${isMenuOpen ? "open" : ""}`}>
        <li>
          <Link to="/Home" className={location.pathname === "/Home" || location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/About" className={location.pathname === "/About" ? "active" : ""}>
            About
          </Link>
        </li>
        <li>
          <Link to="/Services" className={location.pathname === "/Services" ? "active" : ""}>
            Services
          </Link>
        </li>
        <li>
          <Link to="/GardenShop" className={location.pathname === "/GardenShop" ? "active" : ""}>
            Our Garden
          </Link>
        </li>
        <li>
          <Link to="/Contact" className={location.pathname === "/Contact" ? "active" : ""}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="icons">
        <div className="menu-icon" onClick={toggleMenu}>
          <FaList className="icon" />
        </div>
        
        {/* Cart Icon with Dynamic Counter */}
        <div className="cart-icon-container" onClick={() => navigate("/cart")}>
          <FaShoppingCart className="cart-icon" />
          {cart.length > 0 && <span className="cart-counter">{cart.length}</span>}
        </div>

        <div className="UserOrSignUpUserContainer">
          {user ? (
            <div className="user-profile-container">
              {/* Orders Link */}
              <Link to="/orders" className="orders-link" title="My Orders">
                <FaBox className="orders-icon" />
                {ordersCount > 0 && (
                  <span className="orders-badge">{ordersCount}</span>
                )}
              </Link>

              {/* Profile Link */}
              <Link to="/edit-profile" className="profile-link" title="Edit Profile">
                {userData?.profilePicture ? (
                  <img 
                    src={userData.profilePicture} 
                    alt="Profile" 
                    className="profile-picture"
                  />
                ) : (
                  <FaUser className="user-icon" />
                )}
              </Link>

              <button className="logout-button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="loginRegisterContainer">
              <Link to="/Login" className={location.pathname === "/Login" ? "active" : ""}>Login</Link>
              <span className="line">|</span>
              <Link to="/Register" className={location.pathname === "/Register" ? "active" : ""}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;