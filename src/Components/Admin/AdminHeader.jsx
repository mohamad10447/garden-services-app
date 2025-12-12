import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth"; // Import Firebase Auth functions

const AdminHeader = () => {
  const navigate = useNavigate();
  const auth = getAuth(); // Get the Firebase Auth instance

  // Handle sign out
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful
        console.log("User signed out");
        navigate("/login"); // Redirect to login page after sign out
      })
      .catch((error) => {
        // An error occurred
        console.error("Error signing out:", error);
      });
  };

  return (
    <header className="AdminHeader">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          {/* Brand/Logo */}
          <Link to="/AdminDashboard" className="navbar-brand text-white">
            Admin Dashboard
          </Link>

          {/* Hamburger Button for Mobile */}
          <button
            className="navbar-toggler ms-auto" // Align to the right
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/admin/products" className="nav-link text-white">
                  Manage Products
                </Link>
              </li>
             
              <li className="nav-item">
                <Link to="/admin/messages" className="nav-link text-white">
                  Messages
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/view-users" className="nav-link text-white">
                  View Users
                </Link>
              </li>
              
              {/* Sign Out Button */}
              <li className="nav-item">
                <button
                  onClick={handleSignOut}
                  className="nav-link text-white"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                >
                  Sign Out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default AdminHeader;