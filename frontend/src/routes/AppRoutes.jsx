import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Cart from "../pages/Cart";
import Products from "../pages/Products";
import Checkout from "../pages/Checkout";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/cart" element={<Cart />} />
      <Route  path="/checkout/:id" element={<Checkout />}/>

    </Routes>
  );
}

export default AppRoutes;