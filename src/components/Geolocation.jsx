import React, { useState } from "react";
import { CiLocationOn } from "react-icons/ci";
const Geolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
          );
          const data = await res.json();

          setLocation({
            city:
              data.address.city || data.address.town || data.address.village,
            state: data.address.state,
            country: data.address.country,
          });
        } catch {
          setError("Failed to fetch location details");
        }

        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
        cscs;
      },
    );
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-5">
      <button
        onClick={getLocation}
        className="cursor-pointer flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg shadow hover:bg-blue-700 transition"
      >
        <CiLocationOn /> Detect My Location
      </button>

      {loading && (
        <div className="flex items-center gap-2 text-gray-600">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          Detecting location...
        </div>
      )}

      {location && (
        <div className="bg-white shadow-md border rounded-xl p-5 text-center">
          <p className="text-gray-500 text-sm">Your Location</p>
          <h2 className="text-xl font-semibold">
            {location.city}, {location.state}
          </h2>
          <p className="text-gray-400 text-sm">{location.country}</p>
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};
export default Geolocation;
// instead of google maps i want the same as above functionalities using leaflet js maps
// npm install leaflet react-leaflet
// npm install @heroicons/react
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import { MapPinIcon } from "@heroicons/react/24/solid";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// const markerIcon = new L.Icon({
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// function MapEvents({ setMarker, reverseGeocode }) {
//   useMapEvents({
//     click(e) {
//       const coords = {
//         lat: e.latlng.lat,
//         lng: e.latlng.lng,
//       };
//       setMarker(coords);
//       reverseGeocode(coords);
//     },
//   });
//   return null;
// }

// const [marker, setMarker] = useState({
//   lat: 12.9716,
//   lng: 77.5946,
// });

// const [address, setAddress] = useState("");
// const [query, setQuery] = useState("");
// const mapRef = useRef();

// Detect current location
// const detectLocation = () => {
//   navigator.geolocation.getCurrentPosition((pos) => {
//     const coords = {
//       lat: pos.coords.latitude,
//       lng: pos.coords.longitude,
//     };

//     setMarker(coords);
//     mapRef.current.flyTo(coords, 15);
//     reverseGeocode(coords);
//   });
// };

// Convert coords to address
// const reverseGeocode = async (coords) => {
//   const res = await fetch(
//     `https://nominatim.openstreetmap.org/reverse?lat=${coords.lat}&lon=${coords.lng}&format=json`,
//   );

//   const data = await res.json();
//   setAddress(data.display_name);
// };

// Search location
// const searchLocation = async () => {
//   const res = await fetch(
//     `https://nominatim.openstreetmap.org/search?q=${query}&format=json`,
//   );

//   const data = await res.json();

//   if (data.length > 0) {
//     const coords = {
//       lat: parseFloat(data[0].lat),
//       lng: parseFloat(data[0].lon),
//     };

//     setMarker(coords);
//     mapRef.current.flyTo(coords, 15);
//     setAddress(data[0].display_name);
//   }
// };

// Save location
// const saveLocation = () => {
//   const saved = {
//     lat: marker.lat,
//     lng: marker.lng,
//     address,
//   };

//   localStorage.setItem("savedLocation", JSON.stringify(saved));
//   alert("Location saved!");
// };

// <div className="max-w-3xl mx-auto p-6 space-y-4">

{
  /* Header */
}
{
  /* <div className="flex items-center gap-2 text-xl font-semibold">
        <MapPinIcon className="w-6 h-6 text-red-500" />
        Select Your Location
      </div> */
}

{
  /* Search */
}
{
  /* <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search location..."
          className="flex-1 border rounded-lg p-3"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          onClick={searchLocation}
          className="bg-blue-600 text-white px-4 rounded-lg"
        >
          Search
        </button>
      </div> */
}

{
  /* Detect location */
}
{
  /* <button
        onClick={detectLocation}
        className="bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        📍 Use Current Location
      </button> */
}

{
  /* Map */
}
{
  /* <MapContainer
        center={marker}
        zoom={13}
        className="h-[400px] w-full rounded-lg"
        whenCreated={(map) => (mapRef.current = map)}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={marker}
          icon={markerIcon}
          draggable={true}
          eventHandlers={{
            dragend: (e) => {
              const coords = {
                lat: e.target.getLatLng().lat,
                lng: e.target.getLatLng().lng,
              };
              setMarker(coords);
              reverseGeocode(coords);
            },
          }}
        />

        <MapEvents setMarker={setMarker} reverseGeocode={reverseGeocode} />
      </MapContainer> */
}

{
  /* Address */
}
{
  /* {address && (
        <div className="bg-gray-50 border p-4 rounded-lg">
          <p className="text-sm text-gray-500">Selected Address</p>
          <p className="font-medium">{address}</p>
        </div>
      )} */
}

{
  /* Save button */
}
{
  /* <button
        onClick={saveLocation}
        className="w-full bg-purple-600 text-white py-3 rounded-lg"
      >
        Save Location
      </button>
    </div>
  ); */
}
