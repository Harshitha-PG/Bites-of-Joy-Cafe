import { useState } from "react";
import { useRewards } from "../context/RewardContext";

const words = [
  "BURGER",
  "FRIES",
  "SANDWICH",
  "COKE",
  "POTATO",
];

function WordScramble() {

  const randomWord =
    words[Math.floor(Math.random() * words.length)];

  const scrambled =
    randomWord
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

  const [answer, setAnswer] = useState("");

  const [word, setWord] = useState(randomWord);

  const [scramble, setScramble] =
    useState(scrambled);

  const { addPoints } = useRewards();

  const handleSubmit = () => {

    if (
      answer.toUpperCase() === word
    ) {

      addPoints(15);

      alert("Correct! +15 JoyPoints 🎉");

    }

    else {

      alert("Wrong Answer 😢");

    }

    const nextWord =
      words[Math.floor(Math.random() * words.length)];

    setWord(nextWord);

    setScramble(
      nextWord
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("")
    );

    setAnswer("");

  };

  return (

    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl max-w-xl mx-auto">

      <h1 className="text-4xl font-bold text-center text-brown mb-8">
        Food Word Scramble 🔤
      </h1>

      <div className="text-center text-5xl font-bold text-accent mb-10 tracking-widest">

        {scramble}

      </div>

      <input
        value={answer}
        onChange={(e) =>
          setAnswer(e.target.value)
        }
        placeholder="Unscramble the word"
        className="w-full p-4 rounded-2xl"
      />

      <button
        onClick={handleSubmit}
        className="w-full mt-8 bg-accent text-white py-4 rounded-2xl"
      >
        Submit
      </button>

    </div>

  );

}

export default WordScramble;