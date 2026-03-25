import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Shield,
  Video,
  MapPin,
  Activity,
  Settings,
  Phone,
  AlertCircle,
  Zap,
} from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";

export function HomeScreen() {
  const navigate = useNavigate();
  const [isMonitoring, setIsMonitoring] = useState(true);

  const handleEmergency = () => {
    navigate("/accident-alert");
  };

  const handleSettings = () => {
    navigate("/settings");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-lg">
              <img src="/logo.svg" alt="SafeAI Logo" className="w-full h-full" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                Safe<span className="text-red-400">AI</span>
              </h1>
              <p className="text-xs text-blue-300">AI Protection Active</p>
            </div>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleSettings}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <Settings className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Status Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-6 mb-6"
      >
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-6 shadow-2xl border border-blue-400/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 bg-green-400 rounded-full" />
                {isMonitoring && (
                  <motion.div
                    className="absolute inset-0 bg-green-400 rounded-full"
                    animate={{
                      scale: [1, 2, 2],
                      opacity: [0.7, 0, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
              </div>
              <span className="text-white font-semibold">
                {isMonitoring ? "Monitoring Active" : "Monitoring Paused"}
              </span>
            </div>
            <Switch
              checked={isMonitoring}
              onCheckedChange={setIsMonitoring}
              className="data-[state=checked]:bg-green-500"
            />
          </div>
          <p className="text-blue-100 text-sm">
            {isMonitoring
              ? "AI is actively monitoring for accidents and unusual activity"
              : "Turn on monitoring to enable accident detection"}
          </p>
        </div>
      </motion.div>

      {/* Camera Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="mx-6 mb-6"
      >
        <div className="bg-slate-800 rounded-2xl overflow-hidden border-2 border-slate-700 shadow-xl">
          <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative">
            <Video className="w-12 h-12 text-slate-600" />
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/90 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-white text-xs font-semibold">LIVE</span>
            </div>
            {isMonitoring && (
              <div className="absolute top-4 right-4 bg-blue-600/90 px-3 py-1.5 rounded-full">
                <div className="flex items-center gap-2">
                  <Zap className="w-3 h-3 text-white" />
                  <span className="text-white text-xs font-semibold">AI Active</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mx-6 mb-6 grid grid-cols-3 gap-3"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <MapPin className="w-5 h-5 text-green-400 mx-auto mb-2" />
          <p className="text-xs text-blue-200">GPS</p>
          <p className="text-sm font-semibold text-white">Active</p>
        
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <Activity className="w-5 h-5 text-blue-400 mx-auto mb-2" />
          <p className="text-xs text-blue-200">Sensors</p>
          <p className="text-sm font-semibold text-white">Normal</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <Phone className="w-5 h-5 text-purple-400 mx-auto mb-2" />
          <p className="text-xs text-blue-200">Contacts</p>
          <p className="text-sm font-semibold text-white">3</p>
        </div>
      </motion.div>

      {/* Emergency Button */}
      <div className="flex-1 flex items-center justify-center px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="relative"
        >
          {/* Pulse rings */}
          <motion.div
            className="absolute inset-0 bg-red-500 rounded-full opacity-20"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          <motion.div
            className="absolute inset-0 bg-red-500 rounded-full opacity-20"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.5,
            }}
          />

          {/* Main button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleEmergency}
            className="relative w-48 h-48 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-2xl shadow-red-500/50 flex flex-col items-center justify-center border-4 border-white/20 hover:from-red-600 hover:to-red-700 transition-all"
          >
            <AlertCircle className="w-16 h-16 text-white mb-2" strokeWidth={2.5} />
            <span className="text-white font-bold text-xl">EMERGENCY</span>
            <span className="text-white/90 text-xs mt-1">Tap for Help</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="px-6 pb-8 text-center"
      >
        <p className="text-blue-300 text-sm">
          Your safety is our priority. We're here 24/7.
        </p>
      </motion.div>
    </div>
  );
}