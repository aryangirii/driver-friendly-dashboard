import { Mic } from "lucide-react";
import { useState } from "react";

const VoiceButton = () => {
  const [isListening, setIsListening] = useState(false);

  const handleVoiceCommand = () => {
    setIsListening(!isListening);
    // Voice command logic would go here
  };

  return (
    <button
      onClick={handleVoiceCommand}
      className={`fixed bottom-6 right-6 p-6 rounded-full z-50 transition-all duration-200 ${
        isListening 
          ? "neumorphic-pressed animate-pulse" 
          : "neumorphic-elevated hover:neumorphic"
      }`}
    >
      <Mic 
        size={36} 
        className={isListening ? "text-fleet-danger" : "text-fleet-primary"} 
      />
    </button>
  );
};

export default VoiceButton;