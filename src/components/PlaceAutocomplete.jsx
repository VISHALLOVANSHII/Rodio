import { useRef, useCallback, useEffect } from "react";
import { Autocomplete } from "@react-google-maps/api";
import { useGoogleMaps } from "../context/GoogleMapsContext";

const inputClass =
  "mt-1 w-full min-h-[1.5rem] border-0 bg-transparent p-0 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:ring-0";

function PlainLocationInput({ id, placeholder, value, onChange, required }) {
  return (
    <input
      id={id}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputClass}
      autoComplete="off"
      required={required}
    />
  );
}

function GooglePlacesInput({
  id,
  placeholder,
  value,
  onChange,
  onPlaceSelect,
  required,
}) {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const focusedRef = useRef(false);

  // Sync parent value into input when user is not typing
  useEffect(() => {
    if (focusedRef.current || !inputRef.current) return;
    if (inputRef.current.value !== (value || "")) {
      inputRef.current.value = value || "";
    }
  }, [value]);

  const handleInput = (e) => {
    onChange(e.target.value);
  };

  const handlePlaceChanged = useCallback(() => {
    const place = autocompleteRef.current?.getPlace();
    const typed = inputRef.current?.value || "";

    if (!place?.geometry) {
      onChange(typed);
      return;
    }

    const address = place.formatted_address || place.name || typed;
    if (inputRef.current) inputRef.current.value = address;
    onChange(address);

    if (onPlaceSelect && place.geometry?.location) {
      onPlaceSelect({
        address,
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
        placeId: place.place_id,
      });
    }
  }, [onChange, onPlaceSelect]);

  return (
    <Autocomplete
      onLoad={(instance) => {
        autocompleteRef.current = instance;
      }}
      onPlaceChanged={handlePlaceChanged}
      options={{
        componentRestrictions: { country: "in" },
        fields: ["formatted_address", "geometry", "name", "place_id"],
      }}
    >
      <input
        ref={inputRef}
        id={id}
        type="text"
        defaultValue={value || ""}
        onFocus={() => {
          focusedRef.current = true;
        }}
        onBlur={() => {
          focusedRef.current = false;
        }}
        onInput={handleInput}
        placeholder={placeholder}
        className={inputClass}
        autoComplete="off"
        required={required}
      />
    </Autocomplete>
  );
}

export default function PlaceAutocomplete({
  id,
  placeholder,
  value,
  onChange,
  onPlaceSelect,
  required = true,
}) {
  const { mapsEnabled, isLoaded, loadError } = useGoogleMaps();

  const useGoogle = mapsEnabled && isLoaded && !loadError;

  if (!useGoogle) {
    return (
      <PlainLocationInput
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    );
  }

  return (
    <GooglePlacesInput
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onPlaceSelect={onPlaceSelect}
      required={required}
    />
  );
}
