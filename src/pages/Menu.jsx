import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

import { menuItems } from "../data/menu";
import { useCart } from "../context/CartContext";

function Menu() {

  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6 py-24">

      <Navbar />

      <h1 className="text-6xl font-bold text-center text-brown mb-16">
        Our Menu 🍔
      </h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {menuItems.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            addToCart={addToCart}
          />
        ))}

      </div>

    </div>
  );
}

export default Menu;