import { locations, facingOptions, plotStatuses } from "../data/plots";

function SearchFilters({ filters, setFilters }) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const clearFilters = () => {
    setFilters({
      location: "All Locations",
      minPrice: "",
      maxPrice: "",
      minArea: "",
      maxArea: "",
      facing: "All Facing",
      status: "Available",
      sortBy: "Latest",
    });
  };

  return (
    <div className="search-filters">

      <div>
        <label>Location</label>

        <select
          name="location"
          value={filters.location}
          onChange={handleChange}
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Min Price</label>

        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="₹ Minimum"
        />
      </div>

      <div>
        <label>Max Price</label>

        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="₹ Maximum"
        />
      </div>

      <div>
        <label>Min Area</label>

        <input
          type="number"
          name="minArea"
          value={filters.minArea}
          onChange={handleChange}
          placeholder="sq.ft"
        />
      </div>

      <div>
        <label>Max Area</label>

        <input
          type="number"
          name="maxArea"
          value={filters.maxArea}
          onChange={handleChange}
          placeholder="sq.ft"
        />
      </div>

      <div>
        <label>Facing</label>

        <select
          name="facing"
          value={filters.facing}
          onChange={handleChange}
        >
          {facingOptions.map((facing) => (
            <option key={facing} value={facing}>
              {facing}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Status</label>

        <select
          name="status"
          value={filters.status}
          onChange={handleChange}
        >
          {plotStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-actions">
        <button type="button">
          Search
        </button>

        <button
          type="button"
          onClick={clearFilters}
        >
          Clear
        </button>
      </div>

    </div>
  );
}

export default SearchFilters;