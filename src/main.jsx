import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { CartProvider } from "./context/CartContext";
import { RewardProvider } from "./context/RewardContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <RewardProvider>

        <CartProvider>

          <App />

        </CartProvider>

      </RewardProvider>

    </BrowserRouter>

  </React.StrictMode>
);