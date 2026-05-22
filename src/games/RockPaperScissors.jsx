import { useState } from "react";
import { useRewards } from "../context/RewardContext";

const choices = ["Rock", "Paper", "Scissors"];

function RockPaperScissors() {

  const [result, setResult] = useState("");

  const { addPoints } = useRewards();

  const play = (userChoice) => {

    const aiChoice =
      choices[Math.floor(Math.random() * 3)];

    if (userChoice === aiChoice) {

      setResult("Draw 🤝");

    }

    else if (
      (userChoice === "Rock" && aiChoice === "Scissors") ||
      (userChoice === "Paper" && aiChoice === "Rock") ||
      (userChoice === "Scissors" && aiChoice === "Paper")
    ) {

      setResult(`You Win 🎉 AI chose ${aiChoice}`);

      addPoints(5);

    }

    else {

      setResult(`You Lost 😢 AI chose ${aiChoice}`);

    }

  };

  return (
    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl text-center">

      <h1 className="text-4xl font-bold text-brown mb-8">
        Rock Paper Scissors ✊
      </h1>

      <div className="flex gap-6 justify-center">

        {choices.map((choice) => (

          <button
            key={choice}
            onClick={() => play(choice)}
            className="bg-orange-100 px-8 py-4 rounded-2xl"
          >
            {choice}
          </button>

        ))}

      </div>

      <div className="mt-10 text-2xl font-bold text-accent">
        {result}
      </div>

    </div>
  );
}

export default RockPaperScissors;