import { createContext, useContext } from "react";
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
    preferredRoom: "Suite",
    newsletter: true,
    quietFloor: true,
    airportTransfer: false,
  },
};

export function AppProvider({ children }) {
  const [profile, setProfile] = useLocalStorage("swiftstay-profile", defaultProfile);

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

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        updatePreference,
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
