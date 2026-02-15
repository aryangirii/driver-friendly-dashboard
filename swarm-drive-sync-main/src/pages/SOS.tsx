import { useState } from "react";
import { AlertTriangle, Phone, MapPin, Clock } from "lucide-react";

const SOS = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [emergencyType, setEmergencyType] = useState<string>("");

  const emergencyTypes = [
    { id: "accident", label: "Accident / Collision", icon: AlertTriangle, color: "text-fleet-danger" },
    { id: "breakdown", label: "Vehicle Breakdown", icon: MapPin, color: "text-fleet-warning" },
    { id: "medical", label: "Medical Emergency", icon: Phone, color: "text-fleet-danger" },
    { id: "fire", label: "Fire / Smoke in Vehicle", icon: AlertTriangle, color: "text-fleet-danger" },
    { id: "theft", label: "Theft / Security Threat", icon: AlertTriangle, color: "text-fleet-danger" },
    { id: "hazard", label: "Road Hazard", icon: AlertTriangle, color: "text-fleet-warning" },
    { id: "passenger", label: "Passenger Emergency", icon: Phone, color: "text-fleet-danger" },
    { id: "weather", label: "Natural Disaster / Severe Weather", icon: AlertTriangle, color: "text-fleet-warning" }
  ];

  const handleEmergencySelect = (type: string) => {
    setEmergencyType(type);
    setShowConfirmation(true);
  };

  const sendAlert = () => {
    // Emergency alert logic would go here
    alert("Emergency alert sent to dispatch and nearby vehicles!");
    setShowConfirmation(false);
    setEmergencyType("");
  };

  if (showConfirmation) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="neumorphic-elevated p-8 rounded-3xl max-w-md w-full text-center">
          <div className="mb-6">
            <AlertTriangle size={64} className="text-fleet-danger mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-fleet-danger mb-2">
              🚨 EMERGENCY ALERT 🚨
            </h1>
            <p className="text-muted-foreground">
              Are you sure you want to send an SOS alert?
            </p>
          </div>

          <div className="neumorphic-soft p-4 rounded-2xl mb-6">
            <p className="font-medium">
              Selected Emergency: {emergencyTypes.find(t => t.id === emergencyType)?.label}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              This will immediately broadcast to dispatch and nearby fleet vehicles.
            </p>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={sendAlert}
              className="flex-1 neumorphic-pressed p-4 rounded-2xl font-semibold text-fleet-danger hover:neumorphic transition-all duration-200"
            >
              YES, SEND ALERT
            </button>
            <button
              onClick={() => setShowConfirmation(false)}
              className="flex-1 neumorphic p-4 rounded-2xl font-semibold hover:neumorphic-pressed transition-all duration-200"
            >
              CANCEL
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <header className="text-center">
        <AlertTriangle size={48} className="text-fleet-danger mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Emergency Assistance</h1>
        <p className="text-muted-foreground">
          Select the type of emergency you're experiencing
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {emergencyTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => handleEmergencySelect(type.id)}
            className="neumorphic-soft p-6 rounded-3xl hover:neumorphic-pressed transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3 text-center">
              <div className="neumorphic p-4 rounded-full">
                <type.icon size={28} className={type.color} />
              </div>
              <div>
                <h3 className="font-semibold text-base">{type.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Tap for immediate response
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Emergency Info Card */}
      <div className="neumorphic-soft p-6 rounded-3xl">
        <div className="flex items-center space-x-4 mb-4">
          <Clock size={20} className="text-fleet-info" />
          <h3 className="font-semibold">Response Information</h3>
        </div>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>• Emergency alerts are sent immediately to central dispatch</p>
          <p>• Nearby fleet vehicles will be notified of your location</p>
          <p>• GPS coordinates are automatically included</p>
          <p>• Expected response time: 5-15 minutes</p>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="neumorphic-soft p-6 rounded-3xl">
        <div className="flex items-center space-x-4 mb-4">
          <Phone size={20} className="text-fleet-success" />
          <h3 className="font-semibold">Emergency Contacts</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span>Fleet Dispatch</span>
            <span className="font-mono text-fleet-primary">911-FLEET</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Medical Emergency</span>
            <span className="font-mono text-fleet-danger">911</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Roadside Assistance</span>
            <span className="font-mono text-fleet-warning">1-800-HELP</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOS;