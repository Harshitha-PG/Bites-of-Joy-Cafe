import { createContext, useContext, useState } from "react";

const RewardContext = createContext();

export const RewardProvider = ({ children }) => {

  const [joyPoints, setJoyPoints] = useState(0);

  // ADD POINTS
  const addPoints = (points) => {

    setJoyPoints((prev) => prev + points);

  };

  // RESET
  const resetPoints = () => {

    setJoyPoints(0);

  };

  return (

    <RewardContext.Provider
      value={{
        joyPoints,
        addPoints,
        resetPoints,
      }}
    >

      {children}

    </RewardContext.Provider>

  );

};

export const useRewards = () => useContext(RewardContext);