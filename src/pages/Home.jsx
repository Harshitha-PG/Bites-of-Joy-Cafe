import { motion } from "framer-motion";

import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

function Home() {

  const token =
    localStorage.getItem("token");

  return (

    <div className="min-h-screen overflow-hidden relative bg-gradient-to-br from-cream via-orange-50 to-yellow-100">

      {/* NAVBAR */}
      <Navbar />

      {/* BACKGROUND BLOBS */}
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-orange-300 opacity-30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-yellow-300 opacity-30 blur-3xl rounded-full"></div>

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold text-brown"
        >

          Bites of Joy 🍟

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-2xl md:text-3xl text-gray-700"
        >

          Eat • Play • Enjoy

        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-gray-600"
        >

          Order delicious fast food,
          unlock arcade games,
          earn JoyPoints,
          and reduce your final bill while waiting 🍔🎮

        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap gap-6 mt-10"
        >

          <Link to="/menu">

            <button className="bg-accent text-white px-10 py-4 rounded-2xl text-xl hover:scale-105 transition duration-300 shadow-[0_0_25px_rgba(255,107,53,0.45)]">

              Order Now 🍔

            </button>

          </Link>

          {token ? (

            <Link to="/arcade">

              <button className="bg-white/30 backdrop-blur-lg border border-white/20 text-brown px-10 py-4 rounded-2xl text-xl hover:scale-105 transition duration-300">

                Continue Arcade 🎮

              </button>

            </Link>

          ) : (

            <button className="bg-gray-300 text-gray-600 px-10 py-4 rounded-2xl text-xl cursor-not-allowed">

              Arcade Locked 🔒

            </button>

          )}

        </motion.div>

      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6">

        <h2 className="text-5xl font-bold text-center text-brown mb-16">

          How It Works

        </h2>

        <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto">

          {/* STEP */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:scale-105 transition duration-300 text-center">

            <div className="text-7xl">
              🍔
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Order Food

            </h3>

            <p className="mt-4 text-gray-600">

              Choose your favorite fast food items.

            </p>

          </div>

          {/* STEP */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:scale-105 transition duration-300 text-center">

            <div className="text-7xl">
              🎟️
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Get Token

            </h3>

            <p className="mt-4 text-gray-600">

              Receive your order token and wait time.

            </p>

          </div>

          {/* STEP */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:scale-105 transition duration-300 text-center">

            <div className="text-7xl">
              🎮
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Play Games

            </h3>

            <p className="mt-4 text-gray-600">

              Unlock arcade games for 10 minutes.

            </p>

          </div>

          {/* STEP */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:scale-105 transition duration-300 text-center">

            <div className="text-7xl">
              💰
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Save Money

            </h3>

            <p className="mt-4 text-gray-600">

              Convert JoyPoints into real discounts.

            </p>

          </div>

        </div>

      </section>

      {/* GAMES SHOWCASE */}
      <section className="py-24 px-6">

        <h2 className="text-5xl font-bold text-center text-brown mb-16">

          Joy Arcade Games 🎮

        </h2>

        <div className="grid md:grid-cols-5 gap-8 max-w-7xl mx-auto">

          {/* GAME CARD */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300">

            <div className="text-6xl">
              🧠
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Trivia

            </h3>

          </div>

          {/* GAME CARD */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300">

            <div className="text-6xl">
              🃏
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Memory Match

            </h3>

          </div>

          {/* GAME CARD */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300">

            <div className="text-6xl">
              ✊
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              RPS AI

            </h3>

          </div>

          {/* GAME CARD */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300">

            <div className="text-6xl">
              🌍
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Name Place Animal

            </h3>

          </div>

          {/* GAME CARD */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300">

            <div className="text-6xl">
              🔤
            </div>

            <h3 className="text-2xl font-bold mt-6 text-brown">

              Word Scramble

            </h3>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">

        <h2 className="text-5xl font-bold text-center text-brown mb-16">

          Why Bites of Joy?

        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {/* FEATURE */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl text-center">

            <div className="text-7xl mb-6">
              ⚡
            </div>

            <h3 className="text-3xl font-bold text-brown">

              Fast Ordering

            </h3>

            <p className="mt-4 text-gray-600">

              Smooth ordering and billing experience.

            </p>

          </div>

          {/* FEATURE */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl text-center">

            <div className="text-7xl mb-6">
              🎮
            </div>

            <h3 className="text-3xl font-bold text-brown">

              Fun Waiting

            </h3>

            <p className="mt-4 text-gray-600">

              Never get bored while waiting for food.

            </p>

          </div>

          {/* FEATURE */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl text-center">

            <div className="text-7xl mb-6">
              💰
            </div>

            <h3 className="text-3xl font-bold text-brown">

              Earn Rewards

            </h3>

            <p className="mt-4 text-gray-600">

              Play games and reduce your bill instantly.

            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-brown text-white py-12 px-6 mt-20">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">

          <div>

            <h2 className="text-4xl font-bold">

              Bites of Joy 🍟

            </h2>

            <p className="mt-4 text-orange-100">

              Eat • Play • Enjoy

            </p>

          </div>

          <div>

            <h3 className="text-2xl font-semibold mb-4">

              Contact

            </h3>

            <p>hello@bitesofjoy.com</p>

            <p>+91 9876543210</p>

          </div>

          <div>

            <h3 className="text-2xl font-semibold mb-4">

              Follow Us

            </h3>

            <p>Instagram</p>

            <p>Twitter</p>

            <p>Facebook</p>

          </div>

        </div>

        <div className="text-center mt-12 text-orange-100">

          © 2026 Bites of Joy. All rights reserved.

        </div>

      </footer>

    </div>

  );

}

export default Home;