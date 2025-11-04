import { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar';
import VulnerabilitiesTable from './components/VulnerabilitiesTable';

const Vulnerabilities = () => {
  const [vulnerabilities, setVulnerabilities] = useState([]);
  const [filteredVulnerabilities, setFilteredVulnerabilities] = useState([]);
  const [filters, setFilters] = useState({
    severity: '',
    status: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadVulnerabilities();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, vulnerabilities]);

  const loadVulnerabilities = async () => {
    setLoading(true);

    try {
      // TODO: Replace with actual AJAX call to WordPress backend
      // const response = await fetchVulnerabilities();
      // setVulnerabilities(response.data);

      // Placeholder data for now
      console.log('Loading vulnerabilities...');
      setVulnerabilities([]);
    } catch (error) {
      console.error('Error loading vulnerabilities:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...vulnerabilities];

    if (filters.severity) {
      filtered = filtered.filter(v => v.severity === filters.severity);
    }

    if (filters.status) {
      filtered = filtered.filter(v => v.status === filters.status);
    }

    setFilteredVulnerabilities(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="fair-security-vulnerabilities-app">
      <FilterBar filters={filters} onFilterChange={handleFilterChange} />
      <VulnerabilitiesTable
        vulnerabilities={filteredVulnerabilities}
        loading={loading}
      />
    </div>
  );
};

export default Vulnerabilities;
