import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="text-center neumorphic-soft p-8 rounded-3xl">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a 
          href="/" 
          className="neumorphic px-6 py-3 rounded-2xl hover:neumorphic-pressed transition-all duration-200 inline-block font-medium text-fleet-primary"
        >
          Return to Dashboard
        </a>
      </div>
    </div>
  );
};

export default NotFound;
