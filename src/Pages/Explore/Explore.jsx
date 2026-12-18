import { useState, useEffect } from "react";
import ItemCard from "../../Components/ItemCard";

function Explore() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("Manila");
  const [countryFilter, setCountryFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const query = search.trim() || "a";

    setLoading(true);
    setError(null);

    fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        query
      )}&count=12&language=en&format=json`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setPlaces(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [search]);

  const countries = [
    "All",
    ...new Set(places.map((p) => p.country).filter(Boolean)),
  ];

  const filteredPlaces = places.filter((place) =>
    countryFilter === "All" ? true : place.country === countryFilter
  );

  return (
    <div className="page">
      <h2>Explore Locations</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search city or place..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
        >
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status">Loading locations...</p>}
      {error && <p className="status error">Error: {error}</p>}

      {!loading && !error && filteredPlaces.length === 0 && (
        <p className="status">No locations matched your search.</p>
      )}

      {!loading && !error && filteredPlaces.length > 0 && (
        <div className="grid">
          {filteredPlaces.map((place) => (
            <ItemCard
              key={place.id}
              name={place.name}
              country={place.country || "N/A"}
              admin1={place.admin1 || "N/A"}
              coords={`${place.latitude.toFixed(2)}, ${place.longitude.toFixed(2)}`}
              population={place.population}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Explore;