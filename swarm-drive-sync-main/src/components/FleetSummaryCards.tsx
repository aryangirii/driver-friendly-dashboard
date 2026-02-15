import { CheckCircle, AlertTriangle, Star, Truck } from "lucide-react";

interface FleetSummaryCardsProps {
  setActiveCard?: (card: string) => void;
  vesselCount?: number;
}

const FleetSummaryCards = ({ setActiveCard, vesselCount }: FleetSummaryCardsProps) => {
  const summaryData = [
    {
      title: "Active Vehicles",
      value: vesselCount !== undefined ? String(vesselCount) : "12",
      subtext: vesselCount !== undefined ? "vessels" : "in fleet",
      icon: Truck,
      status: "active",
      clickable: true,
      cardId: "active-vehicles"
    },
    {
      title: "Delayed Deliveries", 
      value: "3",
      subtext: "behind schedule",
      icon: AlertTriangle,
      status: "warning"
    },
    {
      title: "Driver Score",
      value: "94",
      subtext: "/100", 
      icon: Star,
      status: "active"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "fleet-status-active";
      case "warning":
        return "fleet-status-warning";
      case "info":
        return "fleet-status-info";
      default:
        return "text-foreground";
    }
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {summaryData.map((item, index) => (
        <div 
          key={index} 
          className={`neumorphic-soft p-4 rounded-2xl ${item.clickable ? 'cursor-pointer hover:neumorphic-pressed transition-all duration-200' : ''}`}
          onClick={() => item.clickable && setActiveCard?.(item.cardId!)}
        >
          <div className="flex items-center justify-between mb-2">
            <item.icon size={20} className={getStatusColor(item.status)} />
            <span className="text-xs text-muted-foreground">{item.title}</span>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">
              {item.value}
              <span className="text-sm text-muted-foreground ml-1">
                {item.subtext}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FleetSummaryCards;