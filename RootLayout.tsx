import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Camera, MapPin, Mic, CheckCircle2, Shield } from "lucide-react";
import { Button } from "./ui/button";

interface Permission {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  granted: boolean;
}

export function PermissionScreen() {
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: "camera",
      icon: <Camera className="w-8 h-8" />,
      title: "Camera Access",
      description: "Record video evidence during accidents for emergency services",
      granted: false,
    },
    {
      id: "location",
      icon: <MapPin className="w-8 h-8" />,
      title: "Location Services",
      description: "Share your precise location with emergency responders",
      granted: false,
    },
    {
      id: "microphone",
      icon: <Mic className="w-8 h-8" />,
      title: "Microphone Access",
      description: "Record your voice messages to send to emergency contacts",
      granted: false,
    },
  ]);

  const grantPermission = (id: string) => {
    setPermissions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, granted: true } : p))
    );
  };

  const allGranted = permissions.every((p) => p.granted);

  const handleContinue = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center mb-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-center text-slate-900"
        >
          Enable Essential Permissions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-slate-600 mt-2"
        >
          SafeAI needs these permissions to protect you in emergencies
        </motion.p>
      </div>

      {/* Permissions List */}
      <div className="flex-1 px-6 py-8 space-y-4 overflow-auto">
        {permissions.map((permission, index) => (
          <motion.div
            key={permission.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <div
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition-all ${
                permission.granted
                  ? "border-green-500 bg-green-50/50"
                  : "border-slate-200"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                    permission.granted
                      ? "bg-green-500 text-white"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {permission.granted ? (
                    <CheckCircle2 className="w-8 h-8" />
                  ) : (
                    permission.icon
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {permission.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {permission.description}
                  </p>
                  {!permission.granted && (
                    <button
                      onClick={() => grantPermission(permission.id)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Grant Permission →
                    </button>
                  )}
                  {permission.granted && (
                    <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Granted</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-blue-600 rounded-2xl p-6 text-white"
        >
          <h3 className="font-semibold mb-2">Your Privacy Matters</h3>
          <p className="text-sm text-blue-100">
            We only access these features during emergencies. Your data is encrypted and never shared without your consent.
          </p>
        </motion.div>
      </div>

      {/* Continue Button */}
      <div className="p-6 bg-white border-t border-slate-200">
        <Button
          onClick={handleContinue}
          disabled={!allGranted}
          className={`w-full h-14 text-lg font-semibold rounded-xl transition-all ${
            allGranted
              ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-600/30"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          {allGranted ? "Continue to SafeAI" : "Grant All Permissions to Continue"}
        </Button>
      </div>
    </div>
  );
}