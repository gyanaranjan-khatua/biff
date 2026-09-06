
import { motion } from "framer-motion";

export default function FloatingPaymentButton() {
  const handleRedirect = () => {
    window.open(
      "https://forms.gle/6LCVHLGLavowmqCt5",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="w-full flex justify-center items-center">
      <motion.button
        onClick={handleRedirect}
        whileHover={{ scale: 1.08, y: -4 }}
        whileTap={{ scale: 0.96 }}
        className="group relative overflow-hidden rounded-full px-7 py-4 font-semibold text-black shadow-2xl"
      >
        {/* Animated Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300 transition-all duration-500 group-hover:scale-110" />

        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-200 via-yellow-100 to-yellow-200 blur-xl opacity-40 transition duration-500 group-hover:opacity-70" />

        {/* Button Content */}
        <span className="relative flex items-center gap-3">
          🎬
          <span>Reserve your Competition</span>
        </span>
      </motion.button>
    </div>
  );
}

