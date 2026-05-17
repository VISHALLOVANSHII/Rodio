import { useState } from "react";
import { HiLocationMarker, HiSearch } from "react-icons/hi";
import { FaTruck, FaBox } from "react-icons/fa";
import PlaceAutocomplete from "./PlaceAutocomplete";
import CustomSelect from "./CustomSelect";
import { vehicleCategories, loadTypes, searchBooking } from "../services/api";
import { isGoogleMapsKeyConfigured } from "../utils/googleMaps";

const hasMapsKey = isGoogleMapsKeyConfigured(
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
);

export default function BookingBar() {
  const [form, setForm] = useState({
    from: "",
    to: "",
    fromLat: null,
    fromLng: null,
    toLat: null,
    toLng: null,
    vehicle: "",
    loadType: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.from || !form.to || !form.vehicle || !form.loadType) return;
    setLoading(true);
    try {
      setResult(await searchBooking(form));
    } catch {
      setResult({ error: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* {!hasMapsKey && (
        <p className="mb-2 rounded-xl border border-amber-200/80 bg-amber-50/95 px-3 py-2 text-center text-[11px] leading-relaxed text-amber-900/90 backdrop-blur-sm">
          Tip: Add Google Maps API key in <code className="rounded bg-amber-100 px-1 font-mono text-[10px]">.env</code> for address suggestions
        </p>
      )} */}

      <form
        onSubmit={handleSubmit}
        className="overflow-visible rounded-3xl bg-white shadow-2xl ring-1 ring-black/5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center">
          {/* From */}
          <div className="flex min-h-[88px] flex-1 flex-col justify-center border-b border-gray-100 px-5 py-4 sm:px-6 lg:border-b-0 lg:border-r">
            <div className="flex items-start gap-3">
              <HiLocationMarker className="mt-1 shrink-0 text-xl text-brand" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="from-location"
                  className="block text-sm font-bold text-gray-900"
                >
                  From Location
                </label>
                <PlaceAutocomplete
                  id="from-location"
                  placeholder="Enter pickup location"
                  value={form.from}
                  onChange={(v) => handleChange("from", v)}
                  onPlaceSelect={({ address, lat, lng }) =>
                    setForm((prev) => ({
                      ...prev,
                      from: address,
                      fromLat: lat,
                      fromLng: lng,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* To */}
          <div className="flex min-h-[88px] flex-1 flex-col justify-center border-b border-gray-100 px-5 py-4 sm:px-6 lg:border-b-0 lg:border-r">
            <div className="flex items-start gap-3">
              <HiLocationMarker className="mt-1 shrink-0 text-xl text-brand" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="to-location"
                  className="block text-sm font-bold text-gray-900"
                >
                  To Location
                </label>
                <PlaceAutocomplete
                  id="to-location"
                  placeholder="Enter drop location"
                  value={form.to}
                  onChange={(v) => handleChange("to", v)}
                  onPlaceSelect={({ address, lat, lng }) =>
                    setForm((prev) => ({
                      ...prev,
                      to: address,
                      toLat: lat,
                      toLng: lng,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Vehicle */}
          <div className="flex min-h-[88px] flex-1 flex-col justify-center border-b border-gray-100 px-5 py-4 sm:px-6 lg:border-b-0 lg:border-r">
            <div className="flex items-start gap-3">
              <FaTruck className="mt-1 shrink-0 text-lg text-brand" />
              <div className="min-w-0 flex-1">
                <label
                  id="vehicle-label"
                  htmlFor="vehicle"
                  className="block text-sm font-bold text-gray-900"
                >
                  Vehicle Category
                </label>
                <CustomSelect
                  id="vehicle"
                  label="Vehicle Category"
                  placeholder="Select vehicle type"
                  options={vehicleCategories}
                  value={form.vehicle}
                  onChange={(v) => handleChange("vehicle", v)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Load type */}
          <div className="flex min-h-[88px] flex-1 flex-col justify-center border-b border-gray-100 px-5 py-4 sm:px-6 lg:border-b-0 lg:border-r">
            <div className="flex items-start gap-3">
              <FaBox className="mt-1 shrink-0 text-lg text-brand" />
              <div className="min-w-0 flex-1">
                <label
                  id="load-type-label"
                  htmlFor="load-type"
                  className="block text-sm font-bold text-gray-900"
                >
                  Load Type
                </label>
                <CustomSelect
                  id="load-type"
                  label="Load Type"
                  placeholder="Select load type"
                  options={loadTypes}
                  value={form.loadType}
                  onChange={(v) => handleChange("loadType", v)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="flex min-h-[72px] shrink-0 items-center justify-center p-4 lg:min-h-[88px] lg:w-40 lg:p-5">
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-light disabled:opacity-60 lg:h-full lg:min-h-[52px]"
            >
              <HiSearch className="text-lg" />
              {loading ? "..." : "Search"}
            </button>
          </div>
        </div>

        {result && !result.error && (
          <div className="rounded-b-3xl border-t border-gray-100 bg-emerald-50 px-6 py-3 text-sm text-brand">
            Est. fare: <strong>{result.estimatedFare}</strong> · ETA:{" "}
            <strong>{result.eta}</strong> · {result.vehicleLabel}
          </div>
        )}
        {result?.error && (
          <div className="rounded-b-3xl border-t border-gray-100 bg-red-50 px-6 py-3 text-sm text-red-700">
            Could not fetch estimate. Try again.
          </div>
        )}
      </form>
    </div>
  );
}
