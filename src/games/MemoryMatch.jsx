import { useState } from "react";
import { useRewards } from "../context/RewardContext";

const cardsData = ["🍔", "🍟", "🥤", "🍰", "🍔", "🍟", "🥤", "🍰"];

function MemoryMatch() {

  const shuffled = [...cardsData].sort(() => Math.random() - 0.5);

  const [cards] = useState(shuffled);

  const [flipped, setFlipped] = useState([]);

  const [matched, setMatched] = useState([]);

  const { addPoints } = useRewards();

  const handleFlip = (index) => {

    if (flipped.length === 2) return;

    const newFlipped = [...flipped, index];

    setFlipped(newFlipped);

    if (newFlipped.length === 2) {

      const [a, b] = newFlipped;

      if (cards[a] === cards[b]) {

        setMatched([...matched, cards[a]]);

        addPoints(10);

      }

      setTimeout(() => setFlipped([]), 800);

    }

  };

  return (
    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-10 shadow-xl">

      <h1 className="text-4xl font-bold text-center text-brown mb-8">
        Memory Match 🃏
      </h1>

      <div className="grid grid-cols-4 gap-4">

        {cards.map((card, index) => (

          <button
            key={index}
            onClick={() => handleFlip(index)}
            className="h-24 bg-orange-100 rounded-2xl text-4xl"
          >

            {flipped.includes(index) ||
            matched.includes(card)
              ? card
              : "❓"}

          </button>

        ))}

      </div>

    </div>
  );
}

export default MemoryMatch;