import Navbar from "../components/Navbar";

import { useCart } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

function Cart() {

  const {
    cart,
    removeFromCart,
    addToCart,
    total,
  } = useCart();

  const navigate = useNavigate();

  // GST
  const gst = total * 0.18;

  // DISCOUNT
  const discount =
    Number(localStorage.getItem("discount")) || 0;

  // FINAL TOTAL
  const finalAmount =
    total + gst - discount;

  // PLACE ORDER
  const handlePlaceOrder = () => {

    const token =
      "JOY" + Math.floor(Math.random() * 1000);

    // SAVE TOKEN
    localStorage.setItem("token", token);

    // START TIMER
    localStorage.setItem(
      "arcadeStart",
      Date.now()
    );

    // SAVE BILL DETAILS
    localStorage.setItem(
      "subtotal",
      total
    );

    localStorage.setItem(
      "gst",
      gst
    );

    localStorage.setItem(
      "finalAmount",
      finalAmount
    );

    navigate("/success");

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6 py-24">

      <Navbar />

      <h1 className="text-6xl font-bold text-center text-brown mb-16">

        Your Cart 🛒

      </h1>

      {cart.length === 0 ? (

        <div className="text-center text-2xl text-gray-600">

          Your cart is empty

        </div>

      ) : (

        <div className="max-w-5xl mx-auto">

          {/* CART ITEMS */}
          <div className="space-y-8">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white/30 backdrop-blur-lg rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between"
              >

                <div className="flex items-center gap-6">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-2xl"
                  />

                  <div>

                    <h2 className="text-3xl font-bold text-brown">
                      {item.name}
                    </h2>

                    <p className="text-gray-600 mt-2">
                      ₹{item.price}
                    </p>

                    <p className="mt-2 text-lg font-semibold text-accent">
                      Quantity: {item.quantity}
                    </p>

                  </div>

                </div>

                {/* QUANTITY */}
                <div className="flex items-center gap-4 mt-6 md:mt-0">

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-400 text-white w-10 h-10 rounded-full text-xl"
                  >
                    -
                  </button>

                  <span className="text-2xl font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="bg-green-400 text-white w-10 h-10 rounded-full text-xl"
                  >
                    +
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* BILL */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl mt-16">

            <h2 className="text-4xl font-bold text-brown mb-8">

              Bill Summary

            </h2>

            <div className="space-y-4 text-xl">

              <div className="flex justify-between">

                <span>Subtotal</span>

                <span>₹{total.toFixed(2)}</span>

              </div>

              <div className="flex justify-between">

                <span>GST (18%)</span>

                <span>₹{gst.toFixed(2)}</span>

              </div>

              {/* DISCOUNT */}
              <div className="flex justify-between text-green-600 font-bold">

                <span>JoyPoints Discount</span>

                <span>- ₹{discount}</span>

              </div>

              <hr />

              {/* FINAL */}
              <div className="flex justify-between text-3xl font-bold text-accent bg-orange-100 p-6 rounded-3xl">

                <span>Total</span>

                <span>₹{finalAmount.toFixed(2)}</span>

              </div>

            </div>

            {/* BUTTON */}
            <button
              onClick={handlePlaceOrder}
              className="w-full mt-10 bg-accent text-white py-4 rounded-2xl text-xl hover:scale-105 transition duration-300"
            >

              Place Order 🎟️

            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default Cart;