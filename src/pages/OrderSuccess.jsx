import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function OrderSuccess() {

  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6">

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/30 backdrop-blur-lg rounded-3xl p-12 shadow-2xl max-w-2xl text-center"
      >

        <div className="text-7xl mb-6">
          🎉
        </div>

        <h1 className="text-5xl font-bold text-brown">
          Order Confirmed!
        </h1>

        <p className="mt-6 text-xl text-gray-700">
          Your token number is:
        </p>

        <div className="mt-6 text-6xl font-extrabold text-accent">
          {token}
        </div>

        <p className="mt-8 text-lg text-gray-600">
          Your food is being prepared.
          Enjoy games while waiting 🍔🎮
        </p>

        {/* ORDER STATUS */}
        <div className="mt-10 space-y-4">

          <div className="bg-orange-200 rounded-full h-4 overflow-hidden">
            <div className="bg-accent h-full w-2/3 animate-pulse"></div>
          </div>

          <p className="text-brown font-semibold">
            Preparing Your Order...
          </p>

        </div>

        {/* BUTTON */}
        <Link to="/arcade">

          <button className="mt-10 bg-accent text-white px-10 py-4 rounded-2xl hover:scale-105 transition duration-300 shadow-[0_0_25px_rgba(255,107,53,0.45)]">
            Enter Joy Arcade 🎮
          </button>

        </Link>

      </motion.div>

    </div>
  );
}

export default OrderSuccess;