import { X, AlertTriangle, MapPin, Wrench, Radio, Flame, Wind } from "lucide-react";
import { useState, useEffect } from "react";
import { useVesselData } from "@/hooks/useVesselData";

interface Notification {
  id: string;
  type: "road_closure" | "vehicle_health" | "fleet_broadcast" | "route_update" | "flame_alert" | "gas_alert" | "sos_alert";
  title: string;
  message: string;
  time: string;
  urgent?: boolean;
}

const NotificationsPanel = () => {
  const { latestVessel, isConnected } = useVesselData();
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "road_closure",
      title: "Road Closure Alert",
      message: "Main St blocked due to accident. Route automatically updated.",
      time: "2 min ago",
      urgent: true
    },
    {
      id: "2", 
      type: "vehicle_health",
      title: "Maintenance Due",
      message: "Next oil change in 2,500 km. Schedule maintenance.",
      time: "1 hour ago"
    },
    {
      id: "3",
      type: "fleet_broadcast",
      title: "Fleet Update",
      message: "Van 15 completed delivery ahead of schedule.",
      time: "3 hours ago"
    },
    {
      id: "4",
      type: "route_update",
      title: "Route Optimized",
      message: "New route saves 15 minutes. ETA updated to 14:25.",
      time: "5 hours ago"
    }
  ]);

  // Track previous vessel state for alert detection
  const [prevFlame, setPrevFlame] = useState<boolean | null>(null);
  const [prevSOS, setPrevSOS] = useState<boolean | null>(null);
  const [prevGasHigh, setPrevGasHigh] = useState<boolean | null>(null);

  // Add live alerts based on vessel data changes
  useEffect(() => {
    if (!latestVessel) return;

    const now = new Date().toLocaleTimeString();
    const newNotifications: Notification[] = [];

    // Flame alert
    if (latestVessel.flame && prevFlame === false) {
      newNotifications.push({
        id: `flame-${Date.now()}`,
        type: "flame_alert",
        title: "🔥 FIRE DETECTED!",
        message: `Flame sensor triggered at GPS: ${latestVessel.lat.toFixed(4)}, ${latestVessel.lon.toFixed(4)}`,
        time: now,
        urgent: true
      });
    }

    // SOS alert
    if (latestVessel.sos && prevSOS === false) {
      newNotifications.push({
        id: `sos-${Date.now()}`,
        type: "sos_alert",
        title: "⚠️ SOS ACTIVATED!",
        message: `Emergency signal received. Vehicle at ${latestVessel.lat.toFixed(4)}, ${latestVessel.lon.toFixed(4)}`,
        time: now,
        urgent: true
      });
    }

    // High gas alert
    const isGasHigh = latestVessel.mq5_raw > 500;
    if (isGasHigh && prevGasHigh === false) {
      newNotifications.push({
        id: `gas-${Date.now()}`,
        type: "gas_alert",
        title: "💨 HIGH GAS LEVEL",
        message: `MQ5 sensor reading: ${latestVessel.mq5_raw}. Check vehicle immediately.`,
        time: now,
        urgent: true
      });
    }

    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev]);
    }

    // Update previous states
    setPrevFlame(latestVessel.flame);
    setPrevSOS(latestVessel.sos);
    setPrevGasHigh(isGasHigh);
  }, [latestVessel, prevFlame, prevSOS, prevGasHigh]);

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "road_closure":
        return <AlertTriangle size={16} className="text-fleet-danger" />;
      case "vehicle_health":
        return <Wrench size={16} className="text-fleet-warning" />;
      case "fleet_broadcast":
        return <Radio size={16} className="text-fleet-info" />;
      case "route_update":
        return <MapPin size={16} className="text-fleet-success" />;
      case "flame_alert":
        return <Flame size={16} className="text-fleet-danger" />;
      case "gas_alert":
        return <Wind size={16} className="text-fleet-warning" />;
      case "sos_alert":
        return <AlertTriangle size={16} className="text-fleet-danger" />;
      default:
        return <AlertTriangle size={16} className="text-fleet-info" />;
    }
  };

  return (
    <div className="w-80 h-full overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Live Notifications</h2>
        
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`neumorphic-soft p-4 rounded-2xl relative ${
                notification.urgent ? "border-l-4 border-fleet-danger" : ""
              }`}
            >
              <button
                onClick={() => dismissNotification(notification.id)}
                className="absolute top-2 right-2 p-1 rounded-full hover:neumorphic-pressed transition-all duration-200"
              >
                <X size={12} className="text-muted-foreground" />
              </button>
              
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{notification.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {notification.message}
                  </p>
                  <span className="text-xs text-muted-foreground mt-2 block">
                    {notification.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPanel;