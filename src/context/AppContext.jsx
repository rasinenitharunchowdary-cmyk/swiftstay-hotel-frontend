import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AppContext = createContext(null);

const defaultProfile = {
  name: "Aarav Mehta",
  role: "Gold Member",
  email: "aarav.mehta@example.com",
  phone: "+91 98765 43210",
  location: "Hyderabad, India",
  stays: 12,
  points: 4280,
  preferences: {
    theme: "light",
    preferredRoom: "Suite",
    newsletter: true,
    quietFloor: true,
    airportTransfer: false,
  },
};

export function AppProvider({ children }) {
  const [profile, setProfile] = useLocalStorage("swiftstay-profile", defaultProfile);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", profile.preferences.theme === "dark");
  }, [profile.preferences.theme]);

  const updateProfile = (updates) => {
    setProfile((currentProfile) => ({
      ...currentProfile,
      ...updates,
    }));
  };

  const updatePreference = (key, value) => {
    setProfile((currentProfile) => ({
      ...currentProfile,
      preferences: {
        ...currentProfile.preferences,
        [key]: value,
      },
    }));
  };

  const toggleTheme = () => {
    updatePreference("theme", profile.preferences.theme === "dark" ? "light" : "dark");
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        updatePreference,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
}
