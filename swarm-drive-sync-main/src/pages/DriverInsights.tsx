import { useVesselData } from '@/hooks/useVesselData';
import Truck3DViewer from '@/components/Truck3DViewer';
import { 
  Gauge, 
  Navigation, 
  Activity, 
  AlertTriangle, 
  Flame, 
  Wind, 
  RotateCcw, 
  ArrowUpDown,
  MapPin,
  Wifi,
  WifiOff,
  RefreshCw
} from 'lucide-react';

const DriverInsights = () => {
  const { latestVessel, isConnected, loading, refetch } = useVesselData();

  const getDirectionLabel = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  const getSpeedStatus = (speed: number) => {
    if (speed >= 14) return { label: 'Critical', color: 'text-fleet-danger', bg: 'bg-fleet-danger', isCritical: true };
    if (speed >= 13) return { label: 'Warning', color: 'text-fleet-warning', bg: 'bg-fleet-warning', isCritical: false };
    return { label: 'Normal', color: 'text-fleet-success', bg: '', isCritical: false };
  };

  const getGasLevel = (value: number) => {
    if (value >= 3000) return { label: 'Critical', color: 'text-fleet-danger', bg: 'bg-fleet-danger', isCritical: true };
    if (value >= 2800) return { label: 'Warning', color: 'text-fleet-warning', bg: 'bg-fleet-warning', isCritical: false };
    return { label: 'Normal', color: 'text-fleet-success', bg: '', isCritical: false };
  };

  const getTiltStatus = (value: number) => {
    const abs = Math.abs(value);
    if (abs > 20) return { label: 'Critical', color: 'text-fleet-danger' };
    if (abs > 10) return { label: 'Warning', color: 'text-fleet-warning' };
    return { label: 'Stable', color: 'text-fleet-success' };
  };

  // Derived alert states
  const speedStatus = latestVessel ? getSpeedStatus(latestVessel.speed) : null;
  const gasStatus = latestVessel ? getGasLevel(latestVessel.mq5_raw) : null;
  const hasCriticalAlert = speedStatus?.isCritical || gasStatus?.isCritical || latestVessel?.sos || latestVessel?.flame;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="neumorphic-soft p-8 rounded-3xl flex items-center gap-4">
          <RefreshCw className="animate-spin text-fleet-primary" size={24} />
          <span className="text-lg font-medium">Loading live data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 lg:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold">Driver Insights</h1>
          <p className="text-sm text-muted-foreground">Real-time vehicle telemetry</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="neumorphic-soft p-2.5 rounded-xl hover:neumorphic-pressed transition-all"
          >
            <RefreshCw size={18} className="text-fleet-primary" />
          </button>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${
            isConnected ? 'neumorphic-soft' : 'bg-fleet-danger/20'
          }`}>
            {isConnected ? (
              <>
                <Wifi size={14} className="text-fleet-success" />
                <span className="text-xs font-medium text-fleet-success">Live</span>
                <span className="w-1.5 h-1.5 bg-fleet-success rounded-full animate-pulse"></span>
              </>
            ) : (
              <>
                <WifiOff size={14} className="text-fleet-danger" />
                <span className="text-xs font-medium text-fleet-danger">Offline</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Side - 3D Truck Viewer */}
        <div className="neumorphic-elevated rounded-2xl p-4 h-[420px]">
          <h2 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Activity size={16} className="text-fleet-primary" />
            Vehicle Status
          </h2>
          <div className="h-[calc(100%-2rem)]">
            <Truck3DViewer vessel={latestVessel} />
          </div>
        </div>

        {/* Right Side - Live Data Cards */}
        <div className="space-y-3">
          {/* Global SOS Alert Banner */}
          {hasCriticalAlert && (
            <div className="bg-fleet-danger text-white rounded-2xl p-3 animate-pulse">
              <div className="flex items-center justify-center gap-2">
                <AlertTriangle size={18} className="animate-bounce" />
                <span className="text-sm font-bold uppercase tracking-wide">
                  🚨 SOS ALERT - Critical Condition Detected!
                </span>
                <AlertTriangle size={18} className="animate-bounce" />
              </div>
            </div>
          )}

          {/* Primary Stats Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Speed */}
            <div className={`rounded-2xl p-4 ${
              speedStatus?.isCritical ? 'bg-fleet-danger text-white' : 
              speedStatus?.label === 'Warning' ? 'bg-fleet-warning/20 neumorphic-elevated' : 
              'neumorphic-elevated'
            }`}>
              <div className={`flex items-center justify-between mb-1 ${
                speedStatus?.isCritical ? 'text-white/80' : 'text-muted-foreground'
              }`}>
                <div className="flex items-center gap-1.5">
                  <Gauge size={14} className={speedStatus?.isCritical ? 'text-white' : 'text-fleet-primary'} />
                  <span className="text-xs">Speed</span>
                </div>
                {speedStatus?.label !== 'Normal' && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    speedStatus?.isCritical ? 'bg-white/20' : 'bg-fleet-warning text-white'
                  }`}>
                    {speedStatus?.isCritical ? '⚠️ ALERT' : speedStatus?.label}
                  </span>
                )}
              </div>
              <div className={`text-2xl font-bold ${
                speedStatus?.isCritical ? 'animate-pulse' : speedStatus?.color || 'text-fleet-primary'
              }`}>
                {latestVessel?.speed.toFixed(1) || '0.0'}
                <span className={`text-xs font-normal ml-1 ${
                  speedStatus?.isCritical ? 'text-white/70' : 'text-muted-foreground'
                }`}>km/h</span>
              </div>
            </div>

            {/* Direction */}
            <div className="neumorphic-elevated rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <Navigation size={14} className="text-fleet-info" />
                <span className="text-xs">Direction</span>
              </div>
              <div className="text-2xl font-bold">
                {latestVessel?.direction || 0}°
                <span className="text-xs font-normal text-fleet-info ml-1">
                  {latestVessel ? getDirectionLabel(latestVessel.direction) : 'N'}
                </span>
              </div>
            </div>
          </div>

          {/* Status Cards Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Active Status */}
            <div className="neumorphic-soft rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <Activity size={12} />
                <span className="text-xs">Status</span>
              </div>
              <div className={`text-base font-bold ${
                latestVessel?.active ? 'text-fleet-success' : 'text-muted-foreground'
              }`}>
                {latestVessel?.active ? 'Active' : 'Inactive'}
              </div>
            </div>

            {/* SOS Status */}
            <div className={`rounded-xl p-3 ${
              latestVessel?.sos ? 'bg-fleet-danger text-white' : 'neumorphic-soft'
            }`}>
              <div className={`flex items-center gap-1.5 mb-1 ${
                latestVessel?.sos ? 'text-white/80' : 'text-muted-foreground'
              }`}>
                <AlertTriangle size={12} />
                <span className="text-xs">SOS</span>
              </div>
              <div className={`text-base font-bold ${
                latestVessel?.sos ? 'animate-pulse' : ''
              }`}>
                {latestVessel?.sos ? 'ALERT!' : 'Clear'}
              </div>
            </div>
          </div>

          {/* Safety Sensors Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Flame Detection */}
            <div className={`rounded-xl p-3 ${
              latestVessel?.flame ? 'bg-fleet-danger text-white' : 'neumorphic-soft'
            }`}>
              <div className={`flex items-center gap-1.5 mb-1 ${
                latestVessel?.flame ? 'text-white/80' : 'text-muted-foreground'
              }`}>
                <Flame size={12} />
                <span className="text-xs">Flame</span>
              </div>
              <div className={`text-base font-bold ${
                latestVessel?.flame ? 'animate-pulse' : 'text-fleet-success'
              }`}>
                {latestVessel?.flame ? '🔥 FIRE' : 'Clear'}
              </div>
            </div>

            {/* Gas Level */}
            <div className={`rounded-xl p-3 ${
              gasStatus?.isCritical ? 'bg-fleet-danger text-white' : 
              gasStatus?.label === 'Warning' ? 'bg-fleet-warning/20 neumorphic-soft' : 
              'neumorphic-soft'
            }`}>
              <div className={`flex items-center justify-between mb-1 ${
                gasStatus?.isCritical ? 'text-white/80' : 'text-muted-foreground'
              }`}>
                <div className="flex items-center gap-1.5">
                  <Wind size={12} className={gasStatus?.isCritical ? 'text-white' : ''} />
                  <span className="text-xs">Gas (MQ5)</span>
                </div>
                {gasStatus?.label !== 'Normal' && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    gasStatus?.isCritical ? 'bg-white/20' : 'bg-fleet-warning text-white'
                  }`}>
                    {gasStatus?.isCritical ? '⚠️ ALERT' : gasStatus?.label}
                  </span>
                )}
              </div>
              <div className={`flex items-center justify-between ${
                gasStatus?.isCritical ? 'animate-pulse' : ''
              }`}>
                <span className={`text-base font-bold ${gasStatus?.isCritical ? '' : gasStatus?.color}`}>
                  {latestVessel?.mq5_raw || 0}
                </span>
                <span className={`text-xs font-medium ${
                  gasStatus?.isCritical ? 'text-white/80' : gasStatus?.color || ''
                }`}>
                  {gasStatus?.label || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Orientation Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Tilt Level */}
            <div className="neumorphic-soft rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <RotateCcw size={12} />
                <span className="text-xs">Tilt</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base font-bold">
                  {latestVessel?.tilt_level.toFixed(1) || '0.0'}°
                </span>
                <span className={`text-xs font-medium ${
                  latestVessel ? getTiltStatus(latestVessel.tilt_level).color : ''
                }`}>
                  {latestVessel ? getTiltStatus(latestVessel.tilt_level).label : 'N/A'}
                </span>
              </div>
            </div>

            {/* Pitch Angle */}
            <div className="neumorphic-soft rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <ArrowUpDown size={12} />
                <span className="text-xs">Pitch</span>
              </div>
              <div className="text-base font-bold">
                {latestVessel?.pitch_angle.toFixed(1) || '0.0'}°
              </div>
            </div>
          </div>

          {/* GPS Coordinates */}
          <div className="neumorphic-elevated rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <MapPin size={12} className="text-fleet-primary" />
              <span className="text-xs">GPS Coordinates</span>
            </div>
            <div className="font-mono text-sm">
              {latestVessel ? (
                <>
                  <span className="text-fleet-primary">{latestVessel.lat.toFixed(6)}</span>
                  <span className="text-muted-foreground mx-1">,</span>
                  <span className="text-fleet-info">{latestVessel.lon.toFixed(6)}</span>
                </>
              ) : (
                <span className="text-muted-foreground">No GPS data</span>
              )}
            </div>
          </div>

          {/* Last Updated */}
          {latestVessel?.created_at && (
            <div className="text-center text-xs text-muted-foreground">
              Last updated: {new Date(latestVessel.created_at).toLocaleString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverInsights;
