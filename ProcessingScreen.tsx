import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Building2,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  Activity,
  Ambulance,
  Star,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface Hospital {
  id: number;
  name: string;
  distance: number; // in kilometers
  address: string;
  phone: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  estimatedArrival: string;
  rating: number;
  specialties: string[];
  emergencyDept: boolean;
  availableBeds: number;
  traumaLevel: string;
}

export function NearbyHospitals() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [accidentLocation, setAccidentLocation] = useState({
    lat: 19.0760,
    lng: 72.8777,
    address: "Mumbai-Pune Expressway, Near Khopoli Exit",
    zone: "Mumbai Metropolitan Region",
  });

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Mock real-time hospital data based on accident location
  // In production, this would fetch from Google Maps API, hospital database, etc.
  const getHospitals = (): Hospital[] => {
    const hour = currentTime.getHours();
    
    return [
      {
        id: 1,
        name: "Lilavati Hospital & Research Centre",
        distance: 1.2,
        address: "A-791, Bandra Reclamation, Bandra West, Mumbai, Maharashtra 400050",
        phone: "+91 22 2640 4040",
        isOpen: true, // 24/7 emergency
        openTime: "00:00",
        closeTime: "23:59",
        estimatedArrival: "4 mins",
        rating: 4.8,
        specialties: ["Trauma", "Emergency", "ICU", "Surgery"],
        emergencyDept: true,
        availableBeds: 12,
        traumaLevel: "Level I",
      },
      {
        id: 2,
        name: "Holy Family Hospital",
        distance: 2.3,
        address: "St Andrew's Road, Bandra West, Mumbai, Maharashtra 400050",
        phone: "+91 22 2642 5252",
        isOpen: true,
        openTime: "00:00",
        closeTime: "23:59",
        estimatedArrival: "7 mins",
        rating: 4.6,
        specialties: ["Emergency", "Cardiology", "Neurology"],
        emergencyDept: true,
        availableBeds: 8,
        traumaLevel: "Level II",
      },
      {
        id: 3,
        name: "Kokilaben Dhirubhai Ambani Hospital",
        distance: 3.1,
        address: "Achyutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai 400053",
        phone: "+91 22 3089 8900",
        isOpen: true,
        openTime: "00:00",
        closeTime: "23:59",
        estimatedArrival: "10 mins",
        rating: 4.7,
        specialties: ["Emergency", "Trauma", "Orthopedics"],
        emergencyDept: true,
        availableBeds: 15,
        traumaLevel: "Level I",
      },
      {
        id: 4,
        name: "Nanavati Max Super Speciality Hospital",
        distance: 3.8,
        address: "SV Road, Vile Parle West, Mumbai, Maharashtra 400056",
        phone: "+91 22 2626 7500",
        isOpen: hour >= 7 && hour < 22, // Open 7 AM - 10 PM
        openTime: "07:00",
        closeTime: "22:00",
        estimatedArrival: "12 mins",
        rating: 4.3,
        specialties: ["Urgent Care", "Minor Injuries"],
        emergencyDept: false,
        availableBeds: 5,
        traumaLevel: "Urgent Care",
      },
      {
        id: 5,
        name: "Bombay Hospital & Medical Research Centre",
        distance: 4.5,
        address: "12, New Marine Lines, Mumbai, Maharashtra 400020",
        phone: "+91 22 2206 7676",
        isOpen: hour >= 8 && hour < 20, // Open 8 AM - 8 PM
        openTime: "08:00",
        closeTime: "20:00",
        estimatedArrival: "15 mins",
        rating: 4.4,
        specialties: ["General Medicine", "Walk-in Clinic"],
        emergencyDept: false,
        availableBeds: 3,
        traumaLevel: "Clinic",
      },
    ].filter(hospital => hospital.distance <= 5); // Only show hospitals within 5km
  };

  const hospitals = getHospitals();
  const openHospitals = hospitals.filter(h => h.isOpen);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleNavigate = (address: string) => {
    // In production, this would open Google Maps
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-700" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">
              Nearby Hospitals
            </h1>
            <p className="text-sm text-slate-600">Within 5 km radius</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-slate-600 font-medium">Live</span>
          </div>
        </div>

        {/* Accident Location Info */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-red-600 font-semibold mb-1">ACCIDENT LOCATION</p>
              <p className="font-medium text-slate-900 text-sm">{accidentLocation.address}</p>
              <p className="text-xs text-slate-600 mt-1">{accidentLocation.zone}</p>
            </div>
            <Clock className="w-4 h-4 text-red-600" />
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{hospitals.length}</p>
            <p className="text-xs text-slate-600">Total Found</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{openHospitals.length}</p>
            <p className="text-xs text-slate-600">Open Now</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {hospitals.filter(h => h.emergencyDept && h.isOpen).length}
            </p>
            <p className="text-xs text-slate-600">Emergency</p>
          </div>
        </div>
      </div>

      {/* Current Time */}
      <div className="px-6 py-3 bg-blue-50 border-b border-blue-100">
        <div className="flex items-center justify-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="text-blue-900 font-medium">
            Current Time: {currentTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </span>
        </div>
      </div>

      {/* Hospital List */}
      <div className="flex-1 overflow-auto px-6 py-6 space-y-4">
        {hospitals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No Hospitals Found
            </h3>
            <p className="text-slate-600">No hospitals within 5km radius</p>
          </motion.div>
        )}

        {hospitals.map((hospital, index) => (
          <motion.div
            key={hospital.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`bg-white rounded-2xl shadow-lg border-2 overflow-hidden ${
              hospital.isOpen && hospital.emergencyDept 
                ? 'border-green-300' 
                : hospital.isOpen 
                ? 'border-blue-300' 
                : 'border-slate-300'
            }`}>
              {/* Hospital Header */}
              <div className={`px-5 py-4 ${
                hospital.isOpen && hospital.emergencyDept
                  ? 'bg-green-50'
                  : hospital.isOpen
                  ? 'bg-blue-50'
                  : 'bg-slate-50'
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg mb-1">
                      {hospital.name}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={`${
                        hospital.isOpen 
                          ? 'bg-green-100 text-green-700 border-green-300' 
                          : 'bg-red-100 text-red-700 border-red-300'
                      } border font-semibold text-xs`}>
                        {hospital.isOpen ? '✓ OPEN NOW' : '✕ CLOSED'}
                      </Badge>
                      {hospital.emergencyDept && (
                        <Badge className="bg-red-500 text-white border-red-600 border font-semibold text-xs">
                          <Ambulance className="w-3 h-3 mr-1" />
                          24/7 Emergency
                        </Badge>
                      )}
                      <Badge className="bg-blue-100 text-blue-700 border-blue-300 border text-xs">
                        {hospital.traumaLevel}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Rating and Distance */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-slate-900">{hospital.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-blue-600">
                    <MapPin className="w-4 h-4" />
                    <span className="font-semibold">{hospital.distance} km away</span>
                  </div>
                  <div className="flex items-center gap-1 text-purple-600">
                    <Navigation className="w-4 h-4" />
                    <span className="font-semibold">ETA: {hospital.estimatedArrival}</span>
                  </div>
                </div>
              </div>

              {/* Hospital Details */}
              <div className="p-5">
                {/* Hours */}
                <div className="bg-slate-50 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-slate-600" />
                    <span className="text-slate-700">
                      <span className="font-semibold">Hours:</span>{' '}
                      {hospital.emergencyDept 
                        ? '24/7 Emergency Services' 
                        : `${hospital.openTime} - ${hospital.closeTime}`}
                    </span>
                  </div>
                </div>

                {/* Address */}
                <div className="mb-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700">{hospital.address}</p>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <p className="text-xs text-slate-500 mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-2">
                    {hospital.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-200"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Available Beds */}
                {hospital.isOpen && (
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-semibold text-purple-900">
                          Available Beds: {hospital.availableBeds}
                        </span>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {hospital.isOpen ? (
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => handleCall(hospital.phone)}
                      className="h-12 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl shadow-md font-semibold"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                    <Button
                      onClick={() => handleNavigate(hospital.address)}
                      className="h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl shadow-md font-semibold"
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Navigate
                    </Button>
                  </div>
                ) : (
                  <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertCircle className="w-5 h-5" />
                      <div>
                        <p className="font-semibold text-sm">Currently Closed</p>
                        <p className="text-xs">Opens at {hospital.openTime}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Info */}
      <motion.div
        className="px-6 py-4 bg-white border-t border-slate-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          onClick={() => navigate("/processing")}
          className="w-full h-14 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl shadow-lg font-semibold mb-3"
        >
          Continue & Send Emergency Data
        </Button>
        <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
          <Activity className="w-4 h-4" />
          <span>Real-time data • Updated {currentTime.toLocaleTimeString()}</span>
        </div>
      </motion.div>
    </div>
  );
}