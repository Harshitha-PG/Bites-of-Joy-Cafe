import { motion } from "framer-motion";

function FoodCard({ item, addToCart }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/30 backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl"
    >

      {/* FOOD IMAGE */}
      <img
        src={item.image}
        alt={item.name}
        className="h-64 w-full object-cover"
      />

      <div className="p-6">

        <h2 className="text-2xl font-bold text-brown text-center">
          {item.name}
        </h2>

        <p className="text-center text-gray-600 mt-2">
          {item.category}
        </p>

        <p className="text-center text-accent font-bold text-2xl mt-4">
          ₹{item.price}
        </p>

        <button
          onClick={() => addToCart(item)}
          className="w-full mt-6 bg-accent text-white py-3 rounded-2xl hover:scale-105 transition duration-300"
        >
          Add to Cart
        </button>

      </div>

    </motion.div>
  );
}

export default FoodCard;