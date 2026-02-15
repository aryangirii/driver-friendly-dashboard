import { useState } from "react";
import { Clock, CheckCircle, AlertTriangle, Plus, Truck } from "lucide-react";

interface Delivery {
  id: string;
  stop: string;
  address: string;
  eta: string;
  status: "pending" | "completed" | "delayed";
  priority?: "high" | "normal";
  vehicleId?: string;
  isMyDelivery?: boolean;
}

const Deliveries = () => {
  const [deliveries, setDeliveries] = useState<Delivery[]>([
    // My deliveries
    {
      id: "1",
      stop: "Stop 1",
      address: "123 Commerce St, Downtown",
      eta: "10:20",
      status: "pending",
      priority: "high",
      isMyDelivery: true
    },
    {
      id: "2", 
      stop: "Stop 2",
      address: "456 Business Ave, Midtown",
      eta: "11:00",
      status: "completed",
      isMyDelivery: true
    },
    {
      id: "3",
      stop: "Stop 3", 
      address: "789 Industrial Blvd, Warehouse District",
      eta: "12:40",
      status: "pending",
      isMyDelivery: true
    },
    // Other vehicles' delayed deliveries
    {
      id: "4",
      stop: "Sector 18 Mall",
      address: "DLF Mall, Sector 18, Noida",
      eta: "13:15",
      status: "delayed",
      priority: "high",
      vehicleId: "VAN-15",
      isMyDelivery: false
    },
    {
      id: "5",
      stop: "Connaught Place",
      address: "Block A, Connaught Place, New Delhi",
      eta: "14:30",
      status: "delayed",
      vehicleId: "VAN-08",
      isMyDelivery: false
    }
  ]);

  const markCompleted = (id: string) => {
    setDeliveries(deliveries.map(delivery => 
      delivery.id === id 
        ? { ...delivery, status: "completed" as const }
        : delivery
    ));
  };

  const reportIssue = (id: string) => {
    setDeliveries(deliveries.map(delivery => 
      delivery.id === id 
        ? { ...delivery, status: "delayed" as const }
        : delivery
    ));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={20} className="text-fleet-success" />;
      case "delayed":
        return <AlertTriangle size={20} className="text-fleet-danger" />;
      default:
        return <Clock size={20} className="text-fleet-warning" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "delayed":
        return "Delayed";
      default:
        return "Pending";
    }
  };

  const myDeliveries = deliveries.filter(d => d.isMyDelivery);
  const otherDelayedDeliveries = deliveries.filter(d => !d.isMyDelivery && d.status === "delayed");

  return (
    <div className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Today's Deliveries</h1>
        <div className="text-sm text-muted-foreground">
          {myDeliveries.filter(d => d.status === "completed").length} of {myDeliveries.length} completed
        </div>
      </header>

      {/* My Deliveries Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">My Deliveries</h2>
        {myDeliveries.map((delivery) => (
          <div
            key={delivery.id}
            className={`neumorphic-soft p-6 rounded-3xl ${
              delivery.priority === "high" ? "border-l-4 border-fleet-warning" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {getStatusIcon(delivery.status)}
                <div>
                  <h3 className="font-semibold text-lg">{delivery.stop}</h3>
                  <p className="text-muted-foreground">{delivery.address}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-medium">ETA {delivery.eta}</div>
                  <div className="text-sm text-muted-foreground">
                    {getStatusText(delivery.status)}
                  </div>
                </div>
                
                {delivery.status === "pending" && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => markCompleted(delivery.id)}
                      className="neumorphic-soft px-4 py-2 rounded-2xl text-sm font-medium hover:neumorphic-pressed transition-all duration-200"
                    >
                      Mark Done
                    </button>
                    <button
                      onClick={() => reportIssue(delivery.id)}
                      className="neumorphic-soft px-4 py-2 rounded-2xl text-sm font-medium hover:neumorphic-pressed transition-all duration-200 text-fleet-warning"
                    >
                      Report Issue
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Vehicles' Delayed Deliveries */}
      {otherDelayedDeliveries.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Fleet Delays</h2>
          {otherDelayedDeliveries.map((delivery) => (
            <div
              key={delivery.id}
              className="neumorphic-soft p-6 rounded-3xl border-l-4 border-fleet-danger"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(delivery.status)}
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Truck size={16} className="text-fleet-primary" />
                      <span className="text-sm font-medium text-fleet-primary">{delivery.vehicleId}</span>
                    </div>
                    <h3 className="font-semibold text-lg">{delivery.stop}</h3>
                    <p className="text-muted-foreground">{delivery.address}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-medium">ETA {delivery.eta}</div>
                  <div className="text-sm text-fleet-danger">
                    {getStatusText(delivery.status)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Floating Report Issue Button */}
      <button className="fixed bottom-24 right-6 neumorphic-elevated p-4 rounded-full hover:neumorphic transition-all duration-200">
        <Plus size={24} className="text-fleet-primary" />
      </button>
    </div>
  );
};

export default Deliveries;