import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./SignupPage";
import ProductsPage from "./pages/ProductsPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSummaryPage from "./pages/OrderSummaryPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import Chatbot from "./chatbot";
import WishlistPage from "./pages/WishlistPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/signup" element={<SignupPage />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/products" element={<ProductsPage />} />
  <Route path="/product/:id" element={<ProductPage />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="/checkout" element={<CheckoutPage />} />
  <Route path="/order-summary/:id" element={<OrderSummaryPage />} />
  <Route path="/dashboard" element={<UserDashboardPage />} />
  <Route path="/wishlist" element={<WishlistPage />} />
</Routes>

<Chatbot>
  
</Chatbot>
    </>
  );
}

export default App;