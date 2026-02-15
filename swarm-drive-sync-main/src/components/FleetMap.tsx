import fleetMapImage from "@/assets/fleet-map.jpg";
import { Clock, Fuel, Navigation } from "lucide-react";

const FleetMap = () => {
  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden neumorphic">
      <img 
        src={fleetMapImage}
        alt="Fleet dashboard map showing routes and vehicle locations"
        className="w-full h-full object-cover"
      />
      
      {/* Speed and ETA Overlay - Bottom */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
        <div className="neumorphic-soft px-4 py-2 rounded-2xl">
          <div className="flex items-center space-x-2">
            <Navigation size={16} className="text-fleet-primary" />
            <span className="text-sm font-medium">45 km/h</span>
          </div>
        </div>
        
        <div className="neumorphic-soft px-4 py-2 rounded-2xl">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-fleet-info" />
            <span className="text-sm font-medium">ETA: 14:25</span>
          </div>
        </div>
      </div>
      
      {/* Fuel/Battery Overlay - Top Right */}
      <div className="absolute top-4 right-4">
        <div className="neumorphic-soft px-4 py-2 rounded-2xl">
          <div className="flex items-center space-x-2">
            <Fuel size={16} className="text-fleet-success" />
            <span className="text-sm font-medium">75%</span>
          </div>
        </div>
      </div>
      
      {/* Route Alert Badge */}
      <div className="absolute top-4 left-4">
        <div className="neumorphic-soft px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-fleet-warning">
            Route Updated
          </span>
        </div>
      </div>
    </div>
  );
};

export default FleetMap;