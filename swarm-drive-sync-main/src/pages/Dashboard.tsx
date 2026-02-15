import { useState } from "react";
import LeafletMap from "@/components/LeafletMap";
import NotificationsPanel from "@/components/NotificationsPanel";
import FleetSummaryCards from "@/components/FleetSummaryCards";
import { useVesselData } from "@/hooks/useVesselData";
import { ChevronDown, X, Truck, MapPin, Users, Anchor } from "lucide-react";

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState<'my-route' | 'fleet-nearby' | 'region'>('my-route');
  const [activeCard, setActiveCard] = useState<string | null>(null);
  
  const { latestVessel, activeCount, isConnected, loading } = useVesselData();

  const filterOptions = [
    { id: 'my-route', label: 'My Route', icon: MapPin },
    { id: 'fleet-nearby', label: 'Fleet Nearby', icon: Truck },
    { id: 'region', label: 'Region', icon: Anchor }
  ];

  const activeVehiclesData = [
    { id: "VAN-12", location: "2 km ahead", speed: "40 km/h", status: "active" },
    { id: "VAN-15", location: "3 km left", speed: "35 km/h", status: "rerouting" },
    { id: "VAN-08", location: "1.5 km behind", speed: "45 km/h", status: "active" },
    { id: "VAN-19", location: "5 km right", speed: "38 km/h", status: "delayed" }
  ];

  return (
    <div className="flex h-screen">
      {/* Main Content Area */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Top Filter Bar */}
        <div className="flex space-x-4">
          {filterOptions.map((option) => (
            <button 
              key={option.id}
              onClick={() => setActiveFilter(option.id as any)}
              className={`px-4 py-2 rounded-2xl flex items-center space-x-2 transition-all duration-200 ${
                activeFilter === option.id ? 'neumorphic-pressed' : 'neumorphic-soft hover:neumorphic'
              }`}
            >
              <option.icon size={16} />
              <span className="text-sm font-medium">{option.label}</span>
              {option.id === 'region' && isConnected && (
                <span className="w-2 h-2 bg-fleet-success rounded-full animate-pulse"></span>
              )}
            </button>
          ))}
        </div>

        {/* Main Map Card - Now using Leaflet */}
        <div className="h-96">
          <LeafletMap filter={activeFilter} />
        </div>

        {/* Fleet Summary Cards */}
        <FleetSummaryCards 
          setActiveCard={setActiveCard} 
          vesselCount={activeFilter === 'region' ? activeCount : undefined}
        />
      </div>

      {/* Right Notifications Panel */}
      <div className="neumorphic-soft">
        <NotificationsPanel />
      </div>

      {/* Active Vehicles Modal */}
      {activeCard === 'active-vehicles' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="neumorphic-elevated p-6 rounded-3xl max-w-lg w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Active Vehicles</h2>
              <button 
                onClick={() => setActiveCard(null)}
                className="neumorphic-soft p-2 rounded-full hover:neumorphic-pressed transition-all duration-200"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              {activeVehiclesData.map((vehicle) => (
                <div key={vehicle.id} className="neumorphic-soft p-4 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Truck size={20} className="text-fleet-primary" />
                      <div>
                        <h3 className="font-semibold">{vehicle.id}</h3>
                        <p className="text-sm text-muted-foreground">{vehicle.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{vehicle.speed}</div>
                      <div className={`text-xs ${
                        vehicle.status === 'active' ? 'text-fleet-success' :
                        vehicle.status === 'delayed' ? 'text-fleet-danger' : 'text-fleet-warning'
                      }`}>
                        {vehicle.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
