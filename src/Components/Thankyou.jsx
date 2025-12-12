import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const ThankYou = () => {
 const location = useLocation();
  const navigate = useNavigate();
  const orderDetails = location.state?.orderDetails;

  // Debugging: Log orderDetails
  console.log("Order Details:", orderDetails);

  if (!orderDetails) {
    return (
      <div style={styles.errorContainer}>
        <p>No order details found. Please place an order first.</p>
        <button style={styles.backButton} onClick={() => navigate("/")}>
          Back to Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <Header/>
    <div style={styles.invoiceContainer}>
      {/* Invoice Header */}
      <div style={styles.invoiceHeader}>
        <h2 style={styles.title}>Order Invoice</h2>
        
      </div>

      {/* Customer Details */}
      <div style={styles.section}>
        <h3>Billing Information</h3>
        <p><strong>Name:</strong> {orderDetails.firstName} {orderDetails.lastName}</p>
        <p><strong>Company:</strong> {orderDetails.companyName || "N/A"}</p>
        <p><strong>Address:</strong> {orderDetails.address}</p>
        <p><strong>Email:</strong> {orderDetails.email}</p>
        <p><strong>Phone:</strong> {orderDetails.phone}</p>
      </div>

     
      <div style={styles.section}>
       
        

        {/* Order Total */}
        <div style={styles.totalSection}>
          <h3>Total Payment: ${orderDetails.total_price.toFixed(2)}</h3>
        </div>
      </div>

      {/* Footer Buttons */}
      <div style={styles.buttonContainer}>
        <button style={styles.backButton} onClick={() => navigate("/")}>
          Back to Shopping
        </button>
        <button style={styles.printButton} onClick={() => window.print()}>
          Print Invoice
        </button>
      </div>
    </div>
    <Footer/>
    </div>
  );
};

// Styles
const styles = {
  invoiceContainer: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "left",
  },
  invoiceHeader: {
    textAlign: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
    color: "#007bff",
  },
  orderDate: {
    fontSize: "14px",
    color: "#666",
  },
  section: {
    marginBottom: "20px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    borderRadius: "5px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  th: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px",
    textAlign: "left",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  totalSection: {
    textAlign: "right",
    marginTop: "20px",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#007bff",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },
  backButton: {
    padding: "10px 15px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  printButton: {
    padding: "10px 15px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  errorContainer: {
    textAlign: "center",
    padding: "20px",
    color: "#d9534f",
  },
};

export default ThankYou;
