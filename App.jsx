import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartContext } from  "../context/CartContext";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { useContext } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";

function AppWrapper() {
  return (
    <ThemeProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ThemeProvider>
  );
}

function App() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Router>
      <div className={`flex min-h-screen ${darkMode?"bg-gray-900 text-white":"bg-gray-100 text-black"}`}>
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default AppWrapper;