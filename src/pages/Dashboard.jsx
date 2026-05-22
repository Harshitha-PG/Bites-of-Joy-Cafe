
import Navbar from "../components/Navbar";

import { useRewards } from "../context/RewardContext";

function Dashboard() {

  const { joyPoints } = useRewards();

  // ORDER DATA
  const token =
    localStorage.getItem("token");

  const discount =
    Number(localStorage.getItem("discount")) || 0;

  const subtotal =
    Number(localStorage.getItem("subtotal")) || 0;

  const gst =
    Number(localStorage.getItem("gst")) || 0;

  const finalAmount =
    Number(localStorage.getItem("finalAmount")) || 0;

  return (

    <div className="min-h-screen bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6 py-24">

      <Navbar />

      {/* TITLE */}
      <h1 className="text-6xl font-bold text-center text-brown mb-16">

        Order Dashboard 👤

      </h1>

      {/* TOP GRID */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {/* TOKEN */}
        <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl text-center">

          <div className="text-6xl">
            🎟️
          </div>

          <h2 className="text-3xl font-bold text-brown mt-6">

            Order Token

          </h2>

          <p className="text-4xl font-extrabold text-accent mt-6">

            {token || "No Order"}

          </p>

        </div>

        {/* JOYPOINTS */}
        <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl text-center">

          <div className="text-6xl">
            🏆
          </div>

          <h2 className="text-3xl font-bold text-brown mt-6">

            JoyPoints

          </h2>

          <p className="text-5xl font-extrabold text-yellow-600 mt-6">

            {joyPoints}

          </p>

        </div>

        {/* DISCOUNT */}
        <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl text-center">

          <div className="text-6xl">
            💰
          </div>

          <h2 className="text-3xl font-bold text-brown mt-6">

            Discount Earned

          </h2>

          <p className="text-5xl font-extrabold text-green-600 mt-6">

            ₹{discount}

          </p>

        </div>

      </div>

      {/* BILL SUMMARY */}
      <div className="max-w-5xl mx-auto mt-20 bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-2xl">

        <h2 className="text-5xl font-bold text-center text-brown mb-12">

          Final Bill Summary 🧾

        </h2>

        <div className="space-y-6 text-2xl">

          <div className="flex justify-between">

            <span>Subtotal</span>

            <span>₹{subtotal.toFixed(2)}</span>

          </div>

          <div className="flex justify-between">

            <span>GST (18%)</span>

            <span>₹{gst.toFixed(2)}</span>

          </div>

          <div className="flex justify-between text-green-600 font-bold">

            <span>JoyPoints Discount</span>

            <span>- ₹{discount}</span>

          </div>

          <hr className="border-gray-300" />

          {/* FINAL */}
          <div className="flex justify-between text-4xl font-extrabold text-accent bg-orange-100 p-6 rounded-3xl shadow-lg">

            <span>Final Amount</span>

            <span>₹{finalAmount.toFixed(2)}</span>

          </div>

        </div>

      </div>

      {/* ORDER STATUS */}
      <div className="max-w-5xl mx-auto mt-20 bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-2xl text-center">

        <div className="text-7xl mb-6">
          🍔
        </div>

        <h2 className="text-5xl font-bold text-brown">

          Order Preparing

        </h2>

        <p className="text-xl text-gray-600 mt-6">

          Your delicious food is being prepared.
          Thanks for playing at Joy Arcade 🎮

        </p>

        {/* PROGRESS */}
        <div className="mt-10 bg-orange-200 rounded-full h-5 overflow-hidden">

          <div className="bg-accent h-full w-2/3 animate-pulse"></div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;