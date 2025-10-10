import { MapPin } from "lucide-react";

// ============ MAP COMPONENT ============
const LocationMap: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 overflow-hidden">
      <div className="w-full h-64 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-4 left-4 w-32 h-32 bg-emerald-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-4 right-4 w-40 h-40 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 text-center">
          <MapPin className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
          <p className="text-gray-700 font-semibold">New York, USA</p>
          <p className="text-sm text-gray-500 mt-1">View on Map</p>
        </div>
      </div>
    </div>
  );
};

export default LocationMap