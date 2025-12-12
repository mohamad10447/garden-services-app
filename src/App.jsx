import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Components/Home";
import ProductDetails from "./Components/ProductDetails";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Checkout from "./Components/Checkout";
import About from "./Components/About";
import Garden from "./Components/Garden";
import Services from "./Components/Services";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ForgotPassword from "./Components/ForgotPassword";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import ProtectedRoute from "./Components/Admin/ProtectedRoute";
import AdminProducts from "./Components/Admin/AdminProducts";
import AddProduct from "./Components/Admin/AddProduct";
import EditProduct from "./Components/Admin/EditProduct";
import AdminMessages from "./Components/Admin/AdminMessages";
import ManageUsers from "./Components/Admin/AdminManageUsers";
import AdminHeader from "./Components/Admin/AdminHeader";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { CartProvider } from "./context/CartContext"; 
import ThankYou from "./Components/Thankyou";
import Cart from "./Components/Cart";
import "./App.css";
import SalesDashboard from "./Components/Admin/SalesDashboard";
import EditProfile from "./Components/EditProfile";
import Orders from "./Components/Order";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div id="AppContainer">
          <Routes>

            {/* PUBLIC ROUTES */}
            <Route path="/" element={
              <>
                <Header />
                <Home />
                <Footer />
              </>
            } />

            <Route path="/Home" element={
              <>
                <Header />
                <Home />
                <Footer />
              </>
            } />

            <Route path="/Contact" element={
              <>
                <Header />
                <Contact />
                <Footer />
              </>
            } />

            <Route path="/About" element={
              <>
                <Header />
                <About />
                <Footer />
              </>
            } />

            <Route path="/GardenShop" element={
              <>
                <Header />
                <Garden />
                <Footer />
              </>
            } />

            <Route path="/Services" element={
              <>
                <Header />
                <Services />
                <Footer />
              </>
            } />

            <Route path="/Login" element={
              <>
                <Header />
                <Login />
                <Footer />
              </>
            } />

            <Route path="/Register" element={
              <>
                <Header />
                <Register />
                <Footer />
              </>
            } />

            <Route path="/ForgotPassword" element={
              <>
                <Header />
                <ForgotPassword />
                <Footer />
              </>
            } />

            <Route path="/cart" element={
              <>
                <Header />
                <Cart />
                <Footer />
              </>
            } />

            <Route path="/checkout" element={<Checkout />} />

            <Route path="/thank-you" element={<ThankYou />} />

            <Route path="/orders" element={
              <>
                <Header />
                <Orders />
                <Footer />
              </>
            } />

            <Route path="/edit-profile" element={
              <>
                <Header />
                <EditProfile />
                <Footer />
              </>
            } />

            {/* PRODUCT DETAILS PAGE */}
            <Route path="/product/:id" element={
              <>
                <Header />
                <ProductDetails />
                <Footer />
              </>
            } />

            {/* ADMIN ROUTES */}
            <Route path="/AdminDashboard" element={
              <ProtectedRoute>
                <AdminHeader />
                <AdminDashboard />
              </ProtectedRoute>
            } />

            <Route path="/admin/products" element={
              <ProtectedRoute>
                <AdminHeader />
                <AdminProducts />
              </ProtectedRoute>
            } />

            <Route path="/admin/add-product" element={
              <ProtectedRoute>
                <AdminHeader />
                <AddProduct />
              </ProtectedRoute>
            } />

            <Route path="/admin/edit-product/:id" element={
              <ProtectedRoute>
                <AdminHeader />
                <EditProduct />
              </ProtectedRoute>
            } />

            <Route path="/admin/messages" element={
              <ProtectedRoute>
                <AdminHeader />
                <AdminMessages />
              </ProtectedRoute>
            } />

            <Route path="/admin/view-users" element={
              <ProtectedRoute>
                <AdminHeader />
                <ManageUsers />
              </ProtectedRoute>
            } />

            <Route path="/admin/sales" element={
              <ProtectedRoute>
                <AdminHeader />
                <SalesDashboard />
              </ProtectedRoute>
            } />


          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </BrowserRouter>
      
    </CartProvider>
  );
}

export default App;
