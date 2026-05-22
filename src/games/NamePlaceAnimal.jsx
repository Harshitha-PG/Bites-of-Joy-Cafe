import { useState } from "react";
import { useRewards } from "../context/RewardContext";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function NamePlaceAnimal() {

  const getRandomLetter = () => {

    return letters[
      Math.floor(Math.random() * letters.length)
    ];

  };

  const [letter, setLetter] =
    useState(getRandomLetter());

  const [submitted, setSubmitted] =
    useState(false);

  const { addPoints } = useRewards();

  const handleSubmit = () => {

    setSubmitted(true);

    addPoints(15);

    setTimeout(() => {

      setLetter(getRandomLetter());

      setSubmitted(false);

    }, 1500);

  };

  return (

    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl">

      <h1 className="text-4xl font-bold text-center text-brown mb-8">
        Name Place Animal 🌍
      </h1>

      <div className="text-center text-3xl mb-8">

        Letter:
        <span className="font-bold text-accent ml-3">
          {letter}
        </span>

      </div>

      <div className="space-y-4">

        <input
          placeholder="Food"
          className="w-full p-4 rounded-2xl"
        />

        <input
          placeholder="Place"
          className="w-full p-4 rounded-2xl"
        />

        <input
          placeholder="Animal"
          className="w-full p-4 rounded-2xl"
        />

      </div>

      <button
        onClick={handleSubmit}
        className="w-full mt-8 bg-accent text-white py-4 rounded-2xl"
      >
        Submit
      </button>

      {submitted && (

        <div className="text-center mt-6 text-green-600 font-bold">
          +15 JoyPoints Earned 🎉
        </div>

      )}

    </div>

  );

}

export default NamePlaceAnimal;