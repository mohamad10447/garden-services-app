import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../Database/firebase';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { FaArrowLeft, FaShoppingBag, FaCalendarAlt, FaMapMarkerAlt, FaUser, FaPhone, FaEnvelope, FaBox } from 'react-icons/fa';
import '../CSS/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      
      try {
        // 1. First fetch all orders for this user from Order collection
        const ordersQuery = query(
          collection(db, 'Order'),
          where('userID', '==', user.uid)
        );
        const ordersSnapshot = await getDocs(ordersQuery);
        
        // 2. Process each order to get its details
        const ordersData = await Promise.all(
          ordersSnapshot.docs.map(async (orderDoc) => {
            const order = {
              id: orderDoc.id,
              ...orderDoc.data(),
              placed_on: orderDoc.data().placed_on?.toDate()
            };

            // 3. Fetch all order details for this order from OrderDetails
            const detailsQuery = query(
              collection(db, 'OrderDetails'),
              where('orderID', '==', orderDoc.id)
            );
            const detailsSnapshot = await getDocs(detailsQuery);
            
            // 4. Get product info for each item in the order
            const items = await Promise.all(
              detailsSnapshot.docs.map(async (detailDoc) => {
                const detail = detailDoc.data();
                const productRef = doc(db, 'products', detail.productID);
                const productSnap = await getDoc(productRef);
                
                return {
                  ...detail,
                  id: detailDoc.id,
                  name: productSnap.exists() ? productSnap.data().name : 'Product not found',
                  image: productSnap.exists() ? productSnap.data().image : '',
                  price: parseFloat(detail.price) || 0, // Convert string price to number
                  quantity: detail.quantity || 1
                };
              })
            );

            return {
              ...order,
              items,
              totalItems: items.reduce((sum, item) => sum + item.quantity, 0)
            };
          })
        );

        // Sort by date (newest first)
        ordersData.sort((a, b) => b.placed_on - a.placed_on);
        setOrders(ordersData);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const formatDate = (date) => {
    if (!date) return 'Date not available';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="orders-container">
        <div className="orders-header">
          <button className="back-button" onClick={() => navigate(-1)}>
            <FaArrowLeft /> Back
          </button>
          <h1><FaShoppingBag /> Your Orders</h1>
        </div>
        <div className="loading-container">Loading your orders...</div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <div className="orders-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <h1><FaShoppingBag /> Your Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No orders yet</h2>
          <p>Your purchased items will appear here</p>
          <button 
            className="shop-now-btn" 
            onClick={() => navigate('/GardenShop')}
            aria-label="Start shopping"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-meta">
                  <h3>Order #{order.id.substring(0, 8)}</h3>
                 
                </div>
                <div className="order-date">
                  <FaCalendarAlt /> {formatDate(order.placed_on)}
                </div>
              </div>
              
              <div className="order-info">
                <div className="customer-info">
                  <div className="info-item">
                    <FaUser />
                    <span>{order.firstName} {order.lastName}</span>
                  </div>
                  <div className="info-item">
                    <FaPhone />
                    <span>{order.phone}</span>
                  </div>
                  <div className="info-item">
                    <FaEnvelope />
                    <span>{order.email}</span>
                  </div>
                  <div className="info-item">
                    <FaMapMarkerAlt />
                    <span>{order.address}</span>
                  </div>
                </div>
                
                <div className="order-items-section">
                  <h4>Purchased Items ({order.totalItems})</h4>
                  <div className="order-items-list">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item">
                        <div className="item-image-container">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="item-image" />
                          ) : (
                            <FaBox className="item-icon" />
                          )}
                        </div>
                        <div className="item-details">
                          <h5>{item.name}</h5>
                          <div className="item-meta">
                            <span>Price: ${item.price.toFixed(2)}</span>
                            <span>Qty: {item.quantity}</span>
                            <span>Total: ${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                          <div className="item-date">
                            <FaCalendarAlt /> {formatDate(item.date_of_purchase?.toDate())}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="order-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>${order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Order Total:</span>
                    <span>${order.total_price?.toFixed(2) || '0.00'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;