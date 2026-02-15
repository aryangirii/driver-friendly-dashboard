import { 
  Navigation, 
  Compass, 
  Activity, 
  AlertTriangle, 
  Flame, 
  Wind, 
  RotateCcw,
  Gauge,
  Wifi,
  WifiOff
} from "lucide-react";
import { Vessel } from "@/types/vessel";

interface VesselInsightsPanelProps {
  vessel: Vessel | null;
  isConnected: boolean;
  loading: boolean;
}

const VesselInsightsPanel = ({ vessel, isConnected, loading }: VesselInsightsPanelProps) => {
  if (loading) {
    return (
      <div className="neumorphic-soft p-4 rounded-2xl animate-pulse">
        <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
        <div className="grid grid-cols-2 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!vessel) {
    return (
      <div className="neumorphic-soft p-4 rounded-2xl">
        <p className="text-muted-foreground text-center">No vessel data available</p>
      </div>
    );
  }

  const getDirectionLabel = (direction: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(direction / 45) % 8;
    return directions[index];
  };

  const getGasLevel = (mq5: number) => {
    if (mq5 < 200) return { label: 'Normal', color: 'text-fleet-success' };
    if (mq5 < 500) return { label: 'Moderate', color: 'text-fleet-warning' };
    return { label: 'High', color: 'text-fleet-danger' };
  };

  const getTiltStatus = (tilt: number) => {
    if (tilt < 15) return { label: 'Stable', color: 'text-fleet-success' };
    if (tilt < 30) return { label: 'Tilting', color: 'text-fleet-warning' };
    return { label: 'Danger', color: 'text-fleet-danger' };
  };

  const gasLevel = getGasLevel(vessel.mq5_raw);
  const tiltStatus = getTiltStatus(vessel.tilt_level);

  return (
    <div className="neumorphic-soft p-4 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Live Vessel Data</h3>
        <div className="flex items-center space-x-2">
          {isConnected ? (
            <>
              <Wifi size={14} className="text-fleet-success" />
              <span className="text-xs text-fleet-success">Live</span>
            </>
          ) : (
            <>
              <WifiOff size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Offline</span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Speed */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <Gauge size={14} className="text-fleet-primary" />
            <span className="text-xs text-muted-foreground">Speed</span>
          </div>
          <div className="text-xl font-bold">{vessel.speed.toFixed(1)} <span className="text-sm font-normal">km/h</span></div>
        </div>

        {/* Direction */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <Compass size={14} className="text-fleet-info" />
            <span className="text-xs text-muted-foreground">Direction</span>
          </div>
          <div className="text-xl font-bold">{vessel.direction}° <span className="text-sm font-normal">{getDirectionLabel(vessel.direction)}</span></div>
        </div>

        {/* Active Status */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <Activity size={14} className={vessel.active ? "text-fleet-success" : "text-muted-foreground"} />
            <span className="text-xs text-muted-foreground">Status</span>
          </div>
          <div className={`text-lg font-bold ${vessel.active ? "text-fleet-success" : "text-muted-foreground"}`}>
            {vessel.active ? "Active" : "Inactive"}
          </div>
        </div>

        {/* SOS Status */}
        <div className={`neumorphic-pressed p-3 rounded-xl ${vessel.sos ? "border-2 border-fleet-danger" : ""}`}>
          <div className="flex items-center space-x-2 mb-1">
            <AlertTriangle size={14} className={vessel.sos ? "text-fleet-danger" : "text-muted-foreground"} />
            <span className="text-xs text-muted-foreground">SOS</span>
          </div>
          <div className={`text-lg font-bold ${vessel.sos ? "text-fleet-danger animate-pulse" : "text-fleet-success"}`}>
            {vessel.sos ? "ALERT!" : "Clear"}
          </div>
        </div>

        {/* Flame Detection */}
        <div className={`neumorphic-pressed p-3 rounded-xl ${vessel.flame ? "border-2 border-fleet-danger" : ""}`}>
          <div className="flex items-center space-x-2 mb-1">
            <Flame size={14} className={vessel.flame ? "text-fleet-danger" : "text-muted-foreground"} />
            <span className="text-xs text-muted-foreground">Flame</span>
          </div>
          <div className={`text-lg font-bold ${vessel.flame ? "text-fleet-danger animate-pulse" : "text-fleet-success"}`}>
            {vessel.flame ? "DETECTED" : "Clear"}
          </div>
        </div>

        {/* Gas Level */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <Wind size={14} className={gasLevel.color} />
            <span className="text-xs text-muted-foreground">Gas (MQ5)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-lg font-bold ${gasLevel.color}`}>{vessel.mq5_raw}</span>
            <span className={`text-xs ${gasLevel.color}`}>{gasLevel.label}</span>
          </div>
        </div>

        {/* Tilt Level */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <RotateCcw size={14} className={tiltStatus.color} />
            <span className="text-xs text-muted-foreground">Tilt</span>
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-lg font-bold ${tiltStatus.color}`}>{vessel.tilt_level}°</span>
            <span className={`text-xs ${tiltStatus.color}`}>{tiltStatus.label}</span>
          </div>
        </div>

        {/* Pitch Angle */}
        <div className="neumorphic-pressed p-3 rounded-xl">
          <div className="flex items-center space-x-2 mb-1">
            <Navigation size={14} className="text-fleet-info" />
            <span className="text-xs text-muted-foreground">Pitch</span>
          </div>
          <div className="text-xl font-bold">{vessel.pitch_angle}°</div>
        </div>
      </div>

      {/* Coordinates */}
      <div className="mt-3 neumorphic-pressed p-3 rounded-xl">
        <div className="text-xs text-muted-foreground mb-1">GPS Coordinates</div>
        <div className="font-mono text-sm">
          {vessel.lat.toFixed(6)}, {vessel.lon.toFixed(6)}
        </div>
      </div>
    </div>
  );
};

export default VesselInsightsPanel;
