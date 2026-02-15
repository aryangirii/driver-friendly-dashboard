import { useState, useEffect } from "react";
import { User, Moon, Globe, Mic, LogOut, ChevronRight } from "lucide-react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [voiceSensitivity, setVoiceSensitivity] = useState(75);
  const [showLanguages, setShowLanguages] = useState(false);

  const indianLanguages = [
    "English",
    "हिंदी (Hindi)",
    "বাংলা (Bengali)", 
    "தமிழ் (Tamil)",
    "తెలుగు (Telugu)",
    "ગુજરાતી (Gujarati)",
    "ಕನ್ನಡ (Kannada)",
    "മലയാളം (Malayalam)",
    "ਪੰਜਾਬੀ (Punjabi)",
    "मराठी (Marathi)",
    "ଓଡ଼ିଆ (Odia)",
    "অসমীয়া (Assamese)"
  ];

  useEffect(() => {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Customize your dashboard preferences</p>
      </header>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="neumorphic-soft p-6 rounded-3xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="neumorphic p-3 rounded-full">
              <User size={24} className="text-fleet-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Profile</h2>
              <p className="text-muted-foreground">Driver information</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Driver Name</span>
              <span className="text-muted-foreground">John Rodriguez</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Vehicle ID</span>
              <span className="text-muted-foreground">VAN-24</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Driver Score</span>
              <span className="text-fleet-success font-semibold">94/100</span>
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="neumorphic-soft p-6 rounded-3xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="neumorphic p-3 rounded-full">
              <Moon size={24} className="text-fleet-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Appearance</h2>
              <p className="text-muted-foreground">Visual preferences</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="font-medium">Dark Mode</span>
            <button
              onClick={toggleDarkMode}
              className={`w-12 h-6 rounded-full transition-all duration-200 ${
                darkMode ? "neumorphic-pressed" : "neumorphic"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full neumorphic-soft transition-all duration-200 ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Language Section */}
        <div className="neumorphic-soft p-6 rounded-3xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="neumorphic p-3 rounded-full">
              <Globe size={24} className="text-fleet-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Language</h2>
              <p className="text-muted-foreground">Select your preferred language</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowLanguages(!showLanguages)}
            className="w-full flex justify-between items-center hover:neumorphic-pressed transition-all duration-200 p-2 rounded-xl"
          >
            <span className="font-medium">Language</span>
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">{language}</span>
              <ChevronRight 
                size={16} 
                className={`text-muted-foreground transition-transform duration-200 ${
                  showLanguages ? 'rotate-90' : ''
                }`} 
              />
            </div>
          </button>
          
          {showLanguages && (
            <div className="neumorphic-pressed p-4 rounded-2xl max-h-40 overflow-y-auto">
              {indianLanguages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setShowLanguages(false);
                  }}
                  className={`w-full text-left p-2 rounded-xl hover:neumorphic-soft transition-all duration-200 ${
                    language === lang ? 'neumorphic-soft font-medium' : ''
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Voice Settings */}
        <div className="neumorphic-soft p-6 rounded-3xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="neumorphic p-3 rounded-full">
              <Mic size={24} className="text-fleet-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Voice Commands</h2>
              <p className="text-muted-foreground">Configure voice settings</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Voice Sensitivity</span>
                <span className="text-muted-foreground">{voiceSensitivity}%</span>
              </div>
              <div className="neumorphic-pressed h-2 rounded-full">
                <div
                  className="neumorphic-soft h-2 rounded-full transition-all duration-200"
                  style={{ width: `${voiceSensitivity}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Logout Section */}
        <button className="w-full neumorphic-soft p-6 rounded-3xl hover:neumorphic-pressed transition-all duration-200">
          <div className="flex items-center justify-center space-x-4">
            <LogOut size={24} className="text-fleet-danger" />
            <span className="text-lg font-semibold text-fleet-danger">Log Out</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Settings;