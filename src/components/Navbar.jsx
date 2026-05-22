import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { useRewards } from "../context/RewardContext";

function Navbar() {

  const { joyPoints } = useRewards();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-4"
    >

      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/20 backdrop-blur-lg border border-white/20 rounded-3xl px-8 py-4 shadow-lg">

        {/* LOGO */}
        <Link to="/">
          <h1 className="text-2xl md:text-3xl font-bold text-accent cursor-pointer">
            Bites of Joy 🍟
          </h1>
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-8 text-brown font-medium">

          <Link
            to="/"
            className="hover:text-accent transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/menu"
            className="hover:text-accent transition duration-300"
          >
            Menu
          </Link>

          <Link
            to="/cart"
            className="hover:text-accent transition duration-300"
          >
            Cart
          </Link>

          <Link
            to="/arcade"
            className="hover:text-accent transition duration-300"
          >
            Joy Arcade
          </Link>
          <Link
  to="/dashboard"
  className="hover:text-accent transition duration-300"
>
  Dashboard
</Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* JOYPOINTS */}
          <div className="hidden md:flex items-center gap-2 bg-yellow-200 px-4 py-2 rounded-2xl font-bold text-brown shadow-md">

            🏆 {joyPoints} JoyPoints

          </div>

          {/* ORDER BUTTON */}
          <Link to="/menu">

            <button className="bg-accent text-white px-6 py-3 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
              Order Now
            </button>

          </Link>

        </div>

      </div>

    </motion.nav>
  );
}

export default Navbar;