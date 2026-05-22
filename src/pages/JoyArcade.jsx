import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import FoodTrivia from "../games/FoodTrivia";
import MemoryMatch from "../games/MemoryMatch";
import RockPaperScissors from "../games/RockPaperScissors";
import NamePlaceAnimal from "../games/NamePlaceAnimal";
import WordScramble from "../games/WordScramble";

import { useRewards } from "../context/RewardContext";

import { Link, useNavigate } from "react-router-dom";

function JoyArcade() {

  const token =
    localStorage.getItem("token");

  const navigate = useNavigate();

  const { joyPoints } = useRewards();

  // =========================
  // TIMER SYSTEM
  // =========================

  const [timeLeft, setTimeLeft] =
    useState(0);

  useEffect(() => {

    if (!token) return;

    let arcadeStart =
      localStorage.getItem("arcadeStart");

    // FIRST TIME
    if (!arcadeStart) {

      arcadeStart = Date.now();

      localStorage.setItem(
        "arcadeStart",
        arcadeStart
      );

    }

    const updateTimer = () => {

      const now = Date.now();

      const elapsed =
        Math.floor(
          (now - arcadeStart) / 1000
        );

      // 10 MINUTES
      const remaining = 600 - elapsed;

      // TIMER END
      if (remaining <= 0) {

        localStorage.removeItem("token");

        localStorage.removeItem("arcadeStart");

        alert(
          "10 Minute Arcade Session Ended ⏳"
        );

        navigate("/dashboard");

        return;

      }

      setTimeLeft(remaining);

    };

    updateTimer();

    const interval =
      setInterval(updateTimer, 1000);

    return () => clearInterval(interval);

  }, []);

  // =========================
  // GAME SELECTOR
  // =========================

  const [selectedGame, setSelectedGame] =
    useState("trivia");

  // =========================
  // APPLY POINTS TO BILL
  // =========================

  const handleAddToBill = () => {

    const discount =
      Math.floor(joyPoints / 10) * 5;

    localStorage.setItem(
      "discount",
      discount
    );

    // UPDATE FINAL BILL
    const subtotal =
      Number(
        localStorage.getItem("subtotal")
      ) || 0;

    const gst =
      Number(
        localStorage.getItem("gst")
      ) || 0;

    const finalAmount =
      subtotal + gst - discount;

    localStorage.setItem(
      "finalAmount",
      finalAmount
    );

    alert(
      `₹${discount} discount added to bill 🎉`
    );

    navigate("/dashboard");

  };

  // =========================
  // LOCKED STATE
  // =========================

  if (!token) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6">

        <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-12 shadow-2xl text-center max-w-2xl">

          <div className="text-8xl mb-8">
            🔒
          </div>

          <h1 className="text-5xl font-bold text-brown">

            Joy Arcade Locked

          </h1>

          <p className="mt-8 text-xl text-gray-600">

            First place a food order to unlock
            arcade games.

          </p>

          <Link to="/menu">

            <button className="mt-10 bg-accent text-white px-10 py-4 rounded-2xl text-xl hover:scale-105 transition duration-300">

              Order Food 🍔

            </button>

          </Link>

        </div>

      </div>

    );

  }

  // =========================
  // MAIN PAGE
  // =========================

  return (

    <div className="min-h-screen bg-gradient-to-br from-cream via-orange-50 to-yellow-100 px-6 py-24">

      <Navbar />

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <h1 className="text-6xl font-bold text-center text-brown mb-6">

          Joy Arcade 🎮

        </h1>

        <p className="text-center text-xl text-gray-600">

          Play games while your food is being prepared 🍟

        </p>

        {/* STATUS GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {/* TIMER */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-6 text-center shadow-xl">

            <div className="text-5xl mb-4">
              ⏳
            </div>

            <h2 className="text-2xl font-bold text-brown">

              Time Left

            </h2>

            <p className="text-4xl font-extrabold text-accent mt-4">

              {Math.floor(timeLeft / 60)}:
              {String(timeLeft % 60).padStart(2, "0")}

            </p>

          </div>

          {/* JOYPOINTS */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-6 text-center shadow-xl">

            <div className="text-5xl mb-4">
              🏆
            </div>

            <h2 className="text-2xl font-bold text-brown">

              JoyPoints

            </h2>

            <p className="text-4xl font-extrabold text-yellow-600 mt-4">

              {joyPoints}

            </p>

          </div>

          {/* TOKEN */}
          <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-6 text-center shadow-xl">

            <div className="text-5xl mb-4">
              🎟️
            </div>

            <h2 className="text-2xl font-bold text-brown">

              Order Token

            </h2>

            <p className="text-4xl font-extrabold text-accent mt-4">

              {token}

            </p>

          </div>

        </div>

        {/* GAME BUTTONS */}
        <div className="grid md:grid-cols-5 gap-6 mt-16">

          <button
            onClick={() => setSelectedGame("trivia")}
            className={`p-6 rounded-3xl shadow-xl transition duration-300 hover:scale-105 ${
              selectedGame === "trivia"
                ? "bg-accent text-white"
                : "bg-white/30"
            }`}
          >

            🧠
            <p className="mt-3 font-bold">
              Trivia
            </p>

          </button>

          <button
            onClick={() => setSelectedGame("memory")}
            className={`p-6 rounded-3xl shadow-xl transition duration-300 hover:scale-105 ${
              selectedGame === "memory"
                ? "bg-accent text-white"
                : "bg-white/30"
            }`}
          >

            🃏
            <p className="mt-3 font-bold">
              Memory Match
            </p>

          </button>

          <button
            onClick={() => setSelectedGame("rps")}
            className={`p-6 rounded-3xl shadow-xl transition duration-300 hover:scale-105 ${
              selectedGame === "rps"
                ? "bg-accent text-white"
                : "bg-white/30"
            }`}
          >

            ✊
            <p className="mt-3 font-bold">
              RPS AI
            </p>

          </button>

          <button
            onClick={() => setSelectedGame("npa")}
            className={`p-6 rounded-3xl shadow-xl transition duration-300 hover:scale-105 ${
              selectedGame === "npa"
                ? "bg-accent text-white"
                : "bg-white/30"
            }`}
          >

            🌍
            <p className="mt-3 font-bold">
              Name Place Animal
            </p>

          </button>

          <button
            onClick={() => setSelectedGame("scramble")}
            className={`p-6 rounded-3xl shadow-xl transition duration-300 hover:scale-105 ${
              selectedGame === "scramble"
                ? "bg-accent text-white"
                : "bg-white/30"
            }`}
          >

            🔤
            <p className="mt-3 font-bold">
              Word Scramble
            </p>

          </button>

        </div>

        {/* GAME DISPLAY */}
        <div className="mt-20">

          {selectedGame === "trivia" &&
            <FoodTrivia />
          }

          {selectedGame === "memory" &&
            <MemoryMatch />
          }

          {selectedGame === "rps" &&
            <RockPaperScissors />
          }

          {selectedGame === "npa" &&
            <NamePlaceAnimal />
          }

          {selectedGame === "scramble" &&
            <WordScramble />
          }

        </div>

        {/* APPLY POINTS */}
        <div className="flex justify-center mt-20">

          <button
            onClick={handleAddToBill}
            className="bg-accent text-white px-12 py-5 rounded-3xl text-2xl hover:scale-105 transition duration-300 shadow-[0_0_25px_rgba(255,107,53,0.45)]"
          >

            Add JoyPoints To Bill 💰

          </button>

        </div>

      </div>

    </div>

  );

}

export default JoyArcade;