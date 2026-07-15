import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, ArrowRight } from "lucide-react";

export default function FloatingPaymentButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
     <div className="fixed bottom-8 right-8 z-[9999]">
  <motion.button
    onClick={() => setOpen(true)}
    whileHover={{ scale: 1.08, y: -4 }}
    whileTap={{ scale: 0.96 }}
    className="group relative overflow-hidden rounded-full px-7 py-4 font-semibold text-white shadow-2xl"
  >
    {/* Animated Gradient */}
    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700"></div>

    {/* Glow */}
    <div className="absolute -inset-1 bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500 blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>

    <span className="relative flex items-center gap-3">
      💳
      <span>Make Payment</span>
    </span>
  </motion.button>
</div>

      {/* Popup */}
    <AnimatePresence>
  {open && (
    <motion.div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#18122B] via-[#312E81] to-[#4C1D95] text-white shadow-[0_20px_60px_rgba(99,102,241,.45)]"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl"></div>

        <div className="relative z-10 p-6">

          {/* Close */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:rotate-90"
          >
            <X size={18} />
          </button>

          {/* Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-3xl backdrop-blur">
            💳
          </div>

          <h2 className="mt-4 text-center text-2xl font-bold">
            Payment Details
          </h2>

          <p className="mt-1 text-center text-sm text-violet-200">
            Bhubaneswar International Film Festival
          </p>

          <div className="mt-6 space-y-3">

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-violet-300">
                Account Name
              </p>

              <p className="mt-1 text-sm font-semibold leading-6">
                Bhubaneswar International Film Festival
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-violet-300">
                Account Number
              </p>

              <p className="mt-1 text-xl font-bold tracking-widest">
                6554971003
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-widest text-violet-300">
                  IFSC
                </p>

                <p className="mt-1 font-semibold">
                  IDIB000P170
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-widest text-violet-300">
                  CIF
                </p>

                <p className="mt-1 font-semibold">
                  3258097881
                </p>
              </div>

            </div>

          </div>

          <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-500/10 p-3 text-center text-xs leading-5 text-violet-100">
            Kindly complete your payment using the above bank details and keep
            the transaction receipt for verification.
          </div>

          <button
            onClick={() => setOpen(false)}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02]"
          >
            Close
          </button>

        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </>
  );
}