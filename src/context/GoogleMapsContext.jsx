import { createContext, useContext } from "react";
import { useLoadScript } from "@react-google-maps/api";
import { isGoogleMapsKeyConfigured } from "../utils/googleMaps";

const libraries = ["places"];

const GoogleMapsContext = createContext({
  apiKey: "",
  mapsEnabled: false,
  isLoaded: false,
  loadError: null,
});

function GoogleMapsProviderWithScript({ apiKey, children }) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries,
    preventGoogleFontsLoading: true,
  });

  return (
    <GoogleMapsContext.Provider
      value={{
        apiKey,
        mapsEnabled: true,
        isLoaded,
        loadError,
      }}
    >
      {children}
    </GoogleMapsContext.Provider>
  );
}

export function GoogleMapsProvider({ children }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
  const mapsEnabled = isGoogleMapsKeyConfigured(apiKey);

  if (!mapsEnabled) {
    return (
      <GoogleMapsContext.Provider
        value={{
          apiKey,
          mapsEnabled: false,
          isLoaded: false,
          loadError: null,
        }}
      >
        {children}
      </GoogleMapsContext.Provider>
    );
  }

  return (
    <GoogleMapsProviderWithScript apiKey={apiKey}>
      {children}
    </GoogleMapsProviderWithScript>
  );
}

export function useGoogleMaps() {
  return useContext(GoogleMapsContext);
}
