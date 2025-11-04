const FilterBar = ({ filters, onFilterChange }) => {
  const handleSeverityChange = (e) => {
    onFilterChange({
      ...filters,
      severity: e.target.value,
    });
  };

  const handleStatusChange = (e) => {
    onFilterChange({
      ...filters,
      status: e.target.value,
    });
  };

  const handleApplyFilters = () => {
    // Filters are applied automatically via useEffect
    console.log('Filters applied:', filters);
  };

  return (
    <div className="fair-security-filters">
      <div className="filter-group">
        <label htmlFor="severity-filter">Severity:</label>
        <select
          id="severity-filter"
          value={filters.severity}
          onChange={handleSeverityChange}
        >
          <option value="">All</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          value={filters.status}
          onChange={handleStatusChange}
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="resolved">Resolved</option>
          <option value="ignored">Ignored</option>
        </select>
      </div>

      <div className="filter-group">
        <button
          type="button"
          className="button"
          onClick={handleApplyFilters}
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
