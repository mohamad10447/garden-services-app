import React, { useEffect, useState } from "react";
import { db, doc, getDoc, collection, getDocs } from "../../Database/firebase";
import { Bar, Line, Pie } from "react-chartjs-2";
import "chart.js/auto";
import { FiCalendar, FiDollarSign, FiPieChart, FiTrendingUp, FiUsers } from "react-icons/fi";
import { ClipLoader } from "react-spinners";

const AdminDashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [productSales, setProductSales] = useState({});
  const [dailySales, setDailySales] = useState({});
  const [productRevenue, setProductRevenue] = useState({});
  const [topUsers, setTopUsers] = useState({});
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Chart color schemes
  const chartColors = {
    primary: "#4f46e5",
    secondary: "#10b981",
    accent: "#f59e0b",
    danger: "#ef4444",
    info: "#3b82f6"
  };

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const orderDetailsSnapshot = await getDocs(collection(db, "OrderDetails"));
        const orderDetails = orderDetailsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        
        const productCounts = {};
        const dailyCounts = {};
        const revenueByProduct = {};
        const userSpending = {};
        
        for (const { orderID, price, quantity, date_of_purchase, productID } of orderDetails) {
          const orderDate = new Date(date_of_purchase.seconds * 1000);
          const dateKey = orderDate.toLocaleDateString();

          if (startDate && endDate) {
            if (orderDate < new Date(startDate) || orderDate > new Date(endDate)) {
              continue;
            }
          }

          const productRef = doc(db, "products", productID);
          const productSnap = await getDoc(productRef);
          const productName = productSnap.exists() ? productSnap.data().name : "Unknown Product";

          const orderRef = doc(db, "Order", orderID);
          const orderSnap = await getDoc(orderRef);
          const orderData = orderSnap.exists() ? orderSnap.data() : null;

          if (orderData) {
            const userName = `${orderData.firstName} ${orderData.lastName}`;
            userSpending[userName] = (userSpending[userName] || 0) + parseFloat(price) * parseInt(quantity);
          }

          productCounts[productName] = (productCounts[productName] || 0) + parseInt(quantity);
          revenueByProduct[productName] = (revenueByProduct[productName] || 0) + parseFloat(price) * parseInt(quantity);
          dailyCounts[dateKey] = (dailyCounts[dateKey] || 0) + parseFloat(price) * parseInt(quantity);
        }

        const sortedUsers = Object.entries(userSpending)
          .sort(([, amountA], [, amountB]) => amountB - amountA)
          .slice(0, 5);
        
        const topUsersData = Object.fromEntries(sortedUsers);
        
        setSalesData(orderDetails);
        setProductSales(productCounts);
        setDailySales(dailyCounts);
        setProductRevenue(revenueByProduct);
        setTopUsers(topUsersData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [startDate, endDate]);

  // Responsive chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: windowWidth < 768 ? 'bottom' : 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `$${context.raw.toFixed(2)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return `$${value}`;
          }
        }
      }
    }
  };
  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: { callbacks: { label: (context) => `${context.label}: ${context.raw}` } }
    }
  };
  // Chart container styles based on screen size
  const chartContainerStyle = {
    height: windowWidth < 768 ? '250px' : '300px',
    width: '100%'
  };

  const lineChartContainerStyle = {
    height: windowWidth < 768 ? '250px' : '350px',
    width: '100%'
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
  <div className="max-w-7xl mx-auto">
    {/* Compact Header */}
    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
      <div className="flex-1 min-w-0">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 truncate">Admin Dashboard</h1>
        <p className="text-xs md:text-sm text-gray-500 truncate">Track sales performance</p>
      </div>
      
      {/* Compact Date Picker */}
      <div className="bg-white p-2 md:p-3 rounded-lg shadow-xs border border-gray-200">
  <div className="flex items-center space-x-2">
    <FiCalendar className="text-gray-500 text-sm" />
    <input 
      type="date"
      onChange={(e) => setStartDate(e.target.value)}
      className="border border-gray-300 rounded text-xs md:text-sm w-28 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 px-2 py-1"
    />
    <span className="text-gray-500 text-xs mx-1">to</span>
    <FiCalendar className="text-gray-500 text-sm" />
    <input 
      type="date"
      onChange={(e) => setEndDate(e.target.value)}
      className="border border-gray-300 rounded text-xs md:text-sm w-28 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 px-2 py-1"
    />
  </div>
</div>
    </div>

    {/* Loading State */}
    {loading && (
      <div className="flex justify-center items-center h-40">
        <ClipLoader color="#4f46e5" size={40} />
      </div>
    )}

    {/* Compact Dashboard Content */}
    {!loading && (
      <div className="space-y-4">
        {/* Summary Cards - Single Row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white p-2 rounded-lg shadow-xs border border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-full bg-indigo-50 text-indigo-600">
                <FiDollarSign size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Sales</p>
                <p className="text-sm font-bold">
                  ${Object.values(dailySales).reduce((a, b) => a + b, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-2 rounded-lg shadow-xs border border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-full bg-green-50 text-green-600">
                <FiPieChart size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Products</p>
                <p className="text-sm font-bold">
                  {Object.values(productSales).reduce((a, b) => a + b, 0)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-2 rounded-lg shadow-xs border border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-full bg-amber-50 text-amber-600">
                <FiUsers size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Top Buyers</p>
                <p className="text-sm font-bold">
                  {Object.keys(topUsers).length}
                </p>
              </div>
            </div>
          </div>
        </div>

            {/* Charts Section */}
            {Object.keys(dailySales).length === 0 ? (
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <p className="text-gray-500">No sales data found for the selected date range</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Sales Trend */}
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                  <div className="flex items-center mb-3">
                    <FiTrendingUp className="text-indigo-600 mr-2" size={18} />
                    <h3 className="text-base md:text-lg font-semibold text-gray-800">Sales Trend</h3>
                  </div>
                  <div style={lineChartContainerStyle}>
                    <Line 
                      data={{
                        labels: Object.keys(dailySales),
                        datasets: [{
                          label: "Total Sales ($)",
                          data: Object.values(dailySales),
                          borderColor: chartColors.primary,
                          backgroundColor: "rgba(79, 70, 229, 0.1)",
                          tension: 0.3,
                          fill: true
                        }]
                      }} 
                      options={chartOptions}
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                  {/* Product Sales Distribution */}
                  <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                    <div className="flex items-center mb-3">
                      <FiPieChart className="text-green-600 mr-2" size={18} />
                      <h3 className="text-base md:text-lg font-semibold text-gray-800">Product Sales</h3>
                    </div>
                    <div style={chartContainerStyle}>
                      <Pie 
                        data={{
                          labels: Object.keys(productSales),
                          datasets: [{
                            label: "Quantity Sold",
                            data: Object.values(productSales),
                            backgroundColor: [
                              chartColors.primary,
                              chartColors.secondary,
                              chartColors.accent,
                              chartColors.danger,
                              chartColors.info
                            ],
                            borderWidth: 1
                          }]
                        }} 
                        options={pieOptions}
                      />
                    </div>
                  </div>

                  {/* Revenue by Product */}
                  <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                    <div className="flex items-center mb-3">
                      <FiDollarSign className="text-amber-600 mr-2" size={18} />
                      <h3 className="text-base md:text-lg font-semibold text-gray-800">Revenue by Product</h3>
                    </div>
                    <div style={chartContainerStyle}>
                      <Bar 
                        data={{
                          labels: Object.keys(productRevenue),
                          datasets: [{
                            label: "Total Revenue ($)",
                            data: Object.values(productRevenue),
                            backgroundColor: "rgba(16, 185, 129, 0.6)",
                            borderColor: chartColors.secondary,
                            borderWidth: 1
                          }]
                        }} 
                        options={chartOptions}
                      />
                    </div>
                  </div>
                </div>

                {/* Top Customers */}
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                  <div className="flex items-center mb-3">
                    <FiUsers className="text-purple-600 mr-2" size={18} />
                    <h3 className="text-base md:text-lg font-semibold text-gray-800">Top Customers</h3>
                  </div>
                  <div style={chartContainerStyle}>
                    <Pie 
                      data={{
                        labels: Object.keys(topUsers),
                        datasets: [{
                          label: "Total Spending ($)",
                          data: Object.values(topUsers),
                          backgroundColor: [
                            "#8b5cf6",
                            "#a78bfa",
                            "#c4b5fd",
                            "#ddd6fe",
                            "#ede9fe"
                          ],
                          borderWidth: 1
                        }]
                      }} 
                      options={pieOptions}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;