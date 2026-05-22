import { useState } from "react";
import { useRewards } from "../context/RewardContext";

const questions = [

  {
    question: "Which country invented French Fries?",
    options: ["Belgium", "India", "USA", "Japan"],
    answer: "Belgium",
  },

  {
    question: "What ingredient is used to make chocolate?",
    options: ["Coffee Beans", "Cocoa Beans", "Corn", "Milk"],
    answer: "Cocoa Beans",
  },

  {
    question: "Which drink is carbonated?",
    options: ["Coke", "Tea", "Milk", "Juice"],
    answer: "Coke",
  },

  {
    question: "Which food is made using potatoes?",
    options: ["Fries", "Cake", "Pizza", "Coffee"],
    answer: "Fries",
  },

  {
    question: "Which fast food item usually has buns?",
    options: ["Burger", "Fries", "Cake", "Chips"],
    answer: "Burger",
  },

  {
    question: "Which dessert is chocolate-based?",
    options: ["Cake", "Fries", "Burger", "Sandwich"],
    answer: "Cake",
  },

  {
    question: "Which country is famous for sushi?",
    options: ["Japan", "India", "Brazil", "USA"],
    answer: "Japan",
  },

  {
    question: "Which food is usually triangular?",
    options: ["Sandwich", "Coke", "Cake", "Fries"],
    answer: "Sandwich",
  },

  {
    question: "What color is Coke branding mostly known for?",
    options: ["Red", "Blue", "Green", "Purple"],
    answer: "Red",
  },

  {
    question: "Which ingredient is used to make fries crispy?",
    options: ["Oil", "Milk", "Chocolate", "Juice"],
    answer: "Oil",
  },

  {
    question: "Which meal is commonly eaten for breakfast?",
    options: ["Sandwich", "Cake", "Fries", "Burger"],
    answer: "Sandwich",
  },

  {
    question: "Which food item is frozen before serving sometimes?",
    options: ["Ice Cream", "Burger", "Fries", "Coke"],
    answer: "Ice Cream",
  },

  {
    question: "Which food is considered junk food?",
    options: ["Burger", "Apple", "Salad", "Rice"],
    answer: "Burger",
  },

  {
    question: "What is the main ingredient in chips?",
    options: ["Potato", "Rice", "Chocolate", "Bread"],
    answer: "Potato",
  },

  {
    question: "Which food item is sweet?",
    options: ["Chocolate Cake", "Burger", "Fries", "Sandwich"],
    answer: "Chocolate Cake",
  },

];

function FoodTrivia() {

  const [current, setCurrent] = useState(0);

  const [score, setScore] = useState(0);

  const [finished, setFinished] = useState(false);

  const { addPoints } = useRewards();

  const handleAnswer = (option) => {

    if (
      option === questions[current].answer
    ) {

      setScore(score + 1);

      addPoints(10);

    }

    // NEXT QUESTION
    if (current < questions.length - 1) {

      setCurrent(current + 1);

    }

    else {

      setFinished(true);

    }

  };

  const restartGame = () => {

    setCurrent(0);

    setScore(0);

    setFinished(false);

  };

  // =========================
  // FINISHED SCREEN
  // =========================

  if (finished) {

    return (

      <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl max-w-2xl mx-auto text-center">

        <div className="text-7xl mb-6">
          🎉
        </div>

        <h1 className="text-5xl font-bold text-brown">
          Trivia Complete!
        </h1>

        <p className="text-3xl text-accent font-bold mt-8">
          Score: {score} / 15
        </p>

        <p className="mt-6 text-xl text-gray-600">
          You earned {score * 10} JoyPoints 🏆
        </p>

        <div className="mt-10 text-2xl font-semibold text-brown">
  Thanks for playing 🎮
</div>
      </div>

    );

  }

  // =========================
  // GAME SCREEN
  // =========================

  return (

    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl max-w-3xl mx-auto">

      <h1 className="text-5xl font-bold text-brown text-center mb-10">
        Food Trivia 🧠
      </h1>

      {/* QUESTION NUMBER */}
      <div className="text-center text-lg text-gray-600 mb-6">

        Question {current + 1} / 15

      </div>

      {/* QUESTION */}
      <p className="text-3xl text-center font-semibold mb-10 text-brown">

        {questions[current].question}

      </p>

      {/* OPTIONS */}
      <div className="grid gap-5">

        {questions[current].options.map((option) => (

          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="w-full bg-orange-100 py-5 rounded-2xl hover:bg-orange-200 transition duration-300 text-lg font-medium"
          >

            {option}

          </button>

        ))}

      </div>

      {/* SCORE */}
      <div className="text-center mt-10 text-2xl font-bold text-accent">

        Current Score: {score}

      </div>

    </div>

  );

}

export default FoodTrivia;