import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { MapPin, Video, Wifi, CheckCircle2, Loader2 } from "lucide-react";

export function ProcessingScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/confirmation");
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  const steps = [
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Sending GPS Location",
      delay: 0,
    },
    {
      icon: <Video className="w-6 h-6" />,
      label: "Uploading Video Evidence",
      delay: 1,
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      label: "Notifying Emergency Services",
      delay: 2,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Main spinner */}
      <motion.div
        className="relative z-10 mb-12"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="relative">
          {/* Outer ring */}
          <motion.div
            className="w-40 h-40 border-4 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
              <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        className="relative z-10 text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Sending Emergency Data
        </h1>
        <p className="text-blue-100">
          Please wait while we alert emergency services
        </p>
      </motion.div>

      {/* Progress Steps */}
      <motion.div
        className="relative z-10 w-full max-w-md space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5"
          >
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: step.delay + 0.2, type: "spring" }}
                className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600"
              >
                {step.icon}
              </motion.div>
              <div className="flex-1">
                <p className="text-white font-medium mb-2">{step.label}</p>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-green-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      delay: step.delay + 0.3,
                      duration: 1.5,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: step.delay + 1.8 }}
              >
                <CheckCircle2 className="w-6 h-6 text-green-400" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Upload Stats */}
      <motion.div
        className="relative z-10 mt-12 grid grid-cols-3 gap-4 w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
          <motion.p
            className="text-2xl font-bold text-white mb-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <CountUp end={2.4} duration={2} />MB
          </motion.p>
          <p className="text-xs text-blue-200">Data Sent</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
          <motion.p
            className="text-2xl font-bold text-white mb-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <CountUp end={98} duration={2} />%
          </motion.p>
          <p className="text-xs text-blue-200">Uploaded</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
          <motion.p
            className="text-2xl font-bold text-white mb-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            3s
          </motion.p>
          <p className="text-xs text-blue-200">Remaining</p>
        </div>
      </motion.div>

      {/* Security notice */}
      <motion.div
        className="relative z-10 mt-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <p className="text-blue-100 text-sm">
          🔒 All data is encrypted and transmitted securely
        </p>
      </motion.div>
    </div>
  );
}

function CountUp({ end, duration }: { end: number; duration: number }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {end}
    </motion.span>
  );
}