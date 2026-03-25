import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { CheckCircle2, Phone, MessageSquare, User, Clock, Video, MapPin } from "lucide-react";
import { Button } from "./ui/button";

interface Contact {
  id: number;
  name: string;
  relationship: string;
  phone: string;
  notified: boolean;
  notifiedAt?: string;
}

export function EmergencyContactsAlert() {
  const navigate = useNavigate();

  const contacts: Contact[] = [
    {
      id: 1,
      name: "City General Hospital",
      relationship: "Emergency Hospital",
      phone: "+91 9646456225",
      notified: true,
      notifiedAt: "few secounds ago"
    },
    {
      id: 2,
      name: "Ambulance Unit 247",
      relationship: "Emergency Ambulance Driver",
      phone: "+91 7964231558",
      notified: true,
      notifiedAt: "few secounds ago",
    },
    {
      id: 3,
      name: "Central Police Station",
      relationship: "Nearby Police Station",
      phone: "+91 9885624782",
      notified: true,
      notifiedAt: "few secounds ago",
    },
  ];

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleMessage = (phone: string) => {
    window.location.href = `sms:${phone}`;
  };

  const handleSendVideo = (name: string) => {
    // Mock video sending functionality
    alert(`Sending accident video to ${name}...`);
  };

  const handleSendLocation = (name: string) => {
    // Mock location sending functionality
    alert(`Sending live location to ${name}...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      {/* Header */}
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-12 text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="inline-block mb-4"
        >
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl">
            <CheckCircle2 className="w-12 h-12 text-green-500" strokeWidth={2.5} />
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Contacts Notified
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-blue-100"
        >
          Your emergency contacts have been alerted
        </motion.p>
      </motion.div>

      {/* Info Card */}
      <motion.div
        className="mx-6 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg">
          <h3 className="font-semibold mb-2">What they received:</h3>
          <ul className="space-y-2 text-sm text-blue-100">
            <li>• Your current GPS location</li>
            <li>• Emergency alert notification</li>
            <li>• Link to track your status</li>
            <li>• Hospital and ambulance details</li>
            <li>• Option to receive accident video</li>
          </ul>
        </div>
      </motion.div>

      {/* Contacts List */}
      <div className="flex-1 px-6 py-6 space-y-4 overflow-auto">
        {contacts.map((contact, index) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
          >
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              {/* Contact Info */}
              <div className="p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg">
                      {contact.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-1">
                      {contact.relationship}
                    </p>
                    <p className="text-sm text-slate-500">{contact.phone}</p>
                  </div>
                  {contact.notified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 + index * 0.1, type: "spring" }}
                    >
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </motion.div>
                  )}
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-4">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">
                    Notified {contact.notifiedAt}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <Button
                    onClick={() => handleCall(contact.phone)}
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-12 rounded-xl shadow-md"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                  <Button
                    onClick={() => handleMessage(contact.phone)}
                    variant="outline"
                    className="border-2 border-blue-300 text-blue-600 hover:bg-blue-50 h-12 rounded-xl"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </div>

                {/* Video and Location Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleSendVideo(contact.name)}
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white h-12 rounded-xl shadow-md"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Send Video
                  </Button>
                  <Button
                    onClick={() => handleSendLocation(contact.name)}
                    variant="outline"
                    className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 h-12 rounded-xl"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Send Location
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Actions */}
      <motion.div
        className="p-6 bg-white border-t border-slate-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <Button
          onClick={() => navigate("/home")}
          className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl shadow-lg"
        >
          Return to Home
        </Button>
        <p className="text-center text-sm text-slate-500 mt-3">
          You can manage emergency contacts in Settings
        </p>
      </motion.div>
    </div>
  );
}