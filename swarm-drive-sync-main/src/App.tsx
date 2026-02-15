import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import VoiceButton from "./components/VoiceButton";
import Dashboard from "./pages/Dashboard";
import DriverInsights from "./pages/DriverInsights";
import Deliveries from "./pages/Deliveries";
import Settings from "./pages/Settings";
import SOS from "./pages/SOS";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-screen bg-background">
          <Navigation />
          <main className="flex-1 ml-20">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/driver-insights" element={<DriverInsights />} />
              <Route path="/deliveries" element={<Deliveries />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/sos" element={<SOS />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <VoiceButton />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
