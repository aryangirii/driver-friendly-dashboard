import { NavLink } from "react-router-dom";
import { Car, Package, Settings, AlertTriangle, Activity } from "lucide-react";

const Navigation = () => {
  const navItems = [
    { icon: Car, path: "/", label: "Home" },
    { icon: Activity, path: "/driver-insights", label: "Driver Insights" },
    { icon: Package, path: "/deliveries", label: "Deliveries" },
    { icon: Settings, path: "/settings", label: "Settings" },
    { icon: AlertTriangle, path: "/sos", label: "SOS" }
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-20 neumorphic z-50 flex flex-col items-center py-6">
      <div className="flex flex-col space-y-6">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `p-4 rounded-2xl transition-all duration-200 ${
                isActive ? "neumorphic-pressed" : "neumorphic-soft hover:neumorphic"
              }`
            }
          >
            <item.icon 
              size={24} 
              className={item.path === "/sos" ? "text-fleet-danger" : "text-fleet-primary"} 
            />
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;