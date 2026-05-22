import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import JoyArcade from "./pages/JoyArcade";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/menu" element={<Menu />} />

      <Route path="/cart" element={<Cart />} />

      <Route path="/arcade" element={<JoyArcade />} />

      <Route path="/success" element={<OrderSuccess />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>

  );
}

export default App;