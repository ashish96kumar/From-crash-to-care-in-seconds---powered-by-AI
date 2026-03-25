import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  CheckCircle,
  MapPin,
  Clock,
  Phone,
  Navigation,
  Ambulance,
  Building2,
} from "lucide-react";
import { Button } from "./ui/button";

export function EmergencyConfirmation() {
  const navigate = useNavigate();

  const handleViewContacts = () => {
    navigate("/contacts-alert");
  };

  const handleBackHome = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
      {/* Success Header */}
      <motion.div
        className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-12 text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="inline-block mb-4"
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-white/50 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl">
              <CheckCircle className="w-14 h-14 text-green-500" strokeWidth={2.5} />
            </div>
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Help is on the way! 🚑
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-green-100"
        >
          Emergency services have been notified
        </motion.p>
      </motion.div>

      {/* Hospital Assignment */}
      <motion.div
        className="mx-6 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-green-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Assigned Hospital</p>
              <h3 className="font-bold text-slate-900">Lilavati Hospital & Research Centre</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
            <MapPin className="w-4 h-4" />
            <span>1.2 km away • Bandra West, Mumbai</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Phone className="w-4 h-4" />
            <span>Emergency: +91 22 2640 4040</span>
          </div>
        </div>
      </motion.div>

      {/* Ambulance ETA */}
      <motion.div
        className="mx-6 mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Ambulance className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-red-100">Ambulance Status</p>
                <h3 className="text-xl font-bold">En Route</h3>
              </div>
            </div>
            <motion.div
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Clock className="w-5 h-5" />
              <span className="text-2xl font-bold">8 min</span>
            </motion.div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
            <p className="text-sm text-red-100">Unit ID: AMB-4523</p>
          </div>
        </div>
      </motion.div>

      {/* Live Map */}
      <motion.div
        className="mx-6 mt-4 flex-1"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200 h-64">
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center relative">
            {/* Map placeholder */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-600 rounded-full" />
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-600 rounded-full" />
              <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-600 rounded-full" />
            </div>
            
            {/* Your location */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <div className="relative">
                <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg" />
                <motion.div
                  className="absolute inset-0 bg-blue-600 rounded-full"
                  animate={{
                    scale: [1, 3],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </div>
            </motion.div>

            {/* Ambulance location */}
            <motion.div
              className="absolute top-1/4 left-1/4"
              animate={{
                x: [0, 100, 150],
                y: [0, 80, 120],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="bg-red-600 p-2 rounded-lg shadow-lg">
                <Ambulance className="w-5 h-5 text-white" />
              </div>
            </motion.div>

            <div className="relative z-10 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-slate-900">Live Tracking Active</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="p-6 space-y-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Button
          onClick={handleViewContacts}
          className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl shadow-lg"
        >
          <Phone className="w-5 h-5 mr-2" />
          View Emergency Contacts
        </Button>
        <Button
          onClick={handleBackHome}
          variant="outline"
          className="w-full h-14 border-2 border-slate-300 rounded-xl"
        >
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
}