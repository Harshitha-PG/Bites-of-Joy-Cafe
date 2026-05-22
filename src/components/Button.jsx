import { motion } from "framer-motion";

function Button({ text, primary }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300
        ${
          primary
            ? "bg-accent text-white shadow-[0_0_25px_rgba(255,107,53,0.45)]"
            : "bg-white/30 backdrop-blur-lg border border-white/20 text-brown"
        }
      `}
    >
      {text}
    </motion.button>
  );
}

export default Button;