import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { AlertTriangle, ShieldCheck, Send } from "lucide-react";
import { Button } from "./ui/button";

export function AccidentDetectionAlert() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Auto send help after countdown
      handleSendHelp();
    }
  }, [countdown]);

  const handleImSafe = () => {
    navigate("/home");
  };

  const handleSendHelp = () => {
    navigate("/nearby-hospitals");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-700 to-red-800 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Animated warning background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: [
            "rgba(220, 38, 38, 0.9)",
            "rgba(239, 68, 68, 0.9)",
            "rgba(220, 38, 38, 0.9)",
          ],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Warning rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 border-4 border-white/30 rounded-full"
            initial={{ scale: 0, opacity: 1 }}
            animate={{
              scale: [1, 2.5],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Alert Icon */}
      <motion.div
        className="relative z-10 mb-8"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatDelay: 0.5,
        }}
      >
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
          <AlertTriangle className="w-20 h-20 text-red-600" strokeWidth={2.5} />
        </div>
      </motion.div>

      {/* Alert Message */}
      <motion.div
        className="relative z-10 text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          Accident Detected!
        </h1>
        <p className="text-white/90 text-lg mb-2">
          SafeAI has detected a severe impact
        </p>
        <p className="text-white/80 text-sm">
          Emergency services will be notified automatically
        </p>
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        className="relative z-10 mb-12"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="relative">
          {/* Circular progress */}
          <svg className="w-40 h-40 -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="white"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 1 }}
              animate={{ pathLength: countdown / 10 }}
              transition={{ duration: 0.5 }}
              strokeDasharray="440"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              key={countdown}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl font-bold text-white"
            >
              {countdown}
            </motion.div>
            <div className="text-white/80 text-sm mt-1">seconds</div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="relative z-10 w-full max-w-sm space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* I'm Safe Button */}
        <Button
          onClick={handleImSafe}
          className="w-full h-16 bg-white text-red-600 hover:bg-white/90 rounded-2xl shadow-xl text-lg font-bold"
        >
          <ShieldCheck className="w-6 h-6 mr-2" />
          I'm Safe - Cancel Alert
        </Button>

        {/* Send Help Button */}
        <Button
          onClick={handleSendHelp}
          className="w-full h-16 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl shadow-xl text-lg font-bold border-2 border-white/30"
        >
          <Send className="w-6 h-6 mr-2" />
          Send Help Now
        </Button>
      </motion.div>

      {/* Bottom Info */}
      <motion.div
        className="relative z-10 mt-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-white/90 text-sm">
          If you don't respond, help will be sent automatically
        </p>
      </motion.div>
    </div>
  );
}