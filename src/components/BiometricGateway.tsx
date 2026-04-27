/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "framer-motion";
import { Fingerprint, ShieldCheck, Cpu } from "lucide-react";
import { useState, useEffect } from "react";

export default function BiometricGateway() {
  const [status, setStatus] = useState<"idle" | "authenticating" | "success">("idle");

  const handleAuth = () => {
    if (status !== "idle") return;
    setStatus("authenticating");

    // Simulate biometric processing
    setTimeout(() => {
      setStatus("success");
    }, 2400);
  };

  // Reset to idle after success for demo purposes
  useEffect(() => {
    if (status === "success") {
      const timer = setTimeout(() => setStatus("idle"), 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className="relative min-h-screen flex items-center justify-center font-sans tracking-tight overflow-hidden select-none">
      {/* Gevanim Protocol Background */}
      <div className="gevanim-bg" aria-hidden="true">
        <div className="gevanim-orb gevanim-orb-1" />
        <div className="gevanim-orb gevanim-orb-2" />
        <div className="gevanim-orb gevanim-orb-3" />

        {/* Subtle noise texture for grain */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <main className="w-full max-w-[420px] px-[20pt] flex flex-col items-center">
        {/* Glass Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.2, 0.8, 0.2, 1]
          }}
          className="glass-sheet w-full rounded-[48px] pt-12 pb-10 px-8 flex flex-col items-center gap-10 relative"
        >
          {/* Internal gradient depth */}
          <div className="absolute inset-0 rounded-[48px] bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />

          {/* Header Section */}
          <header className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2 mb-2">
              <Cpu size={16} className="text-white/40" strokeWidth={1.5} />
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/30">
                Encrypted Node
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              className="text-3xl font-semibold text-white tracking-tight leading-tight"
            >
              22MONOLITH
            </motion.h1>

            <p className="text-sm font-medium text-white/40 tracking-normal max-w-[80%]">
              Verify your identity to cross the biometric gateway
            </p>
          </header>

          {/* Biometric Interaction Area */}
          <div className="relative flex items-center justify-center py-4">
            {/* Pulsing rings during authentication */}
            <AnimatePresence>
              {status === "authenticating" && (
                <>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.4, opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    className="absolute w-32 h-32 rounded-full border border-blue-500/40"
                  />
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 0.2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, ease: "easeOut" }}
                    className="absolute w-32 h-32 rounded-full border border-blue-400/30"
                  />
                </>
              )}
            </AnimatePresence>

            {/* The Button */}
            <button
              onClick={handleAuth}
              disabled={status !== "idle"}
              className="group relative z-10 w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 tap-highlight"
              aria-label="Authenticate with fingerprint"
            >
              {/* Button inner glass */}
              <div className="absolute inset-0 rounded-full bg-white/[0.03] border border-white/10 group-hover:border-white/20 transition-all shadow-[0_0_20px_rgba(0,0,0,0.2)]" />

              {/* Glowing core */}
              <div className={`absolute inset-4 rounded-full blur-2xl transition-all duration-1000 ${
                status === 'success' ? 'bg-blue-500/30 opacity-100' :
                status === 'authenticating' ? 'bg-blue-400/20 opacity-60' : 'bg-transparent opacity-0'
              }`} />

              <div className="relative">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success-icon"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-blue-400"
                    >
                      <ShieldCheck size={52} strokeWidth={1} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle-icon"
                      initial={{ opacity: 0.5 }}
                      animate={{
                        opacity: status === "authenticating" ? [0.4, 1, 0.4] : 0.8,
                        scale: status === "authenticating" ? [1, 1.05, 1] : 1
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: status === "authenticating" ? Infinity : 0
                      }}
                      className="text-white/90"
                    >
                      <Fingerprint size={52} strokeWidth={1} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>
          </div>

          {/* Status Indicators */}
          <footer className="w-full flex flex-col items-center gap-6">
            <div className="h-4 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {status === "idle" && (
                  <motion.span
                    key="idle-txt"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 0.4, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                  >
                    Holding for Input
                  </motion.span>
                )}
                {status === "authenticating" && (
                  <motion.span
                    key="auth-txt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[11px] font-semibold uppercase tracking-[0.1em] text-blue-300"
                  >
                    Processing Protocol...
                  </motion.span>
                )}
                {status === "success" && (
                  <motion.span
                    key="success-txt"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] text-blue-400"
                  >
                    Gateway Unlocked
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Meta Data Dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    status === 'success' ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' :
                    (status === 'authenticating' && i === 1) ? 'bg-blue-400 scale-125' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </footer>
        </motion.div>

        {/* External Device Meta */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.2 }}
          className="mt-10 w-full flex justify-between items-center text-[10px] text-white/40 font-medium uppercase tracking-[0.2em]"
        >
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
            <span>Zero-Knowledge Mode</span>
          </div>
          <span>ID: 0x22F4</span>
        </motion.div>
      </main>

      {/* Decorative Scan Lines (very subtle) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
    </div>
  );
}
