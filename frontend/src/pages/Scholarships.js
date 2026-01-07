import React, { useState, useEffect } from 'react';
import api from '../api';
import ScholarshipCard from '../components/ScholarshipCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaFilter } from 'react-icons/fa';

const Scholarships = () => {
  const { user } = useAuth();
  const [scholarships, setScholarships] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minAmount: '',
    maxAmount: '',
  });

  useEffect(() => {
    fetchScholarships();
    if (user) {
      fetchAppliedScholarships();
    }
  }, [filters, user]);

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const params = {
        ...(filters.search && { search: filters.search }),
        ...(filters.category && { category: filters.category }),
        ...(filters.minAmount && { minAmount: filters.minAmount }),
        ...(filters.maxAmount && { maxAmount: filters.maxAmount }),
      };

      const response = await api.getAllScholarships(params);
      setScholarships(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load scholarships');
    } finally {
      setLoading(false);
    }
  };

  const fetchAppliedScholarships = async () => {
    try {
      const response = await api.getUserAppliedScholarships();
      const ids = response.data.data.map((app) => app.scholarshipId?._id);
      setAppliedIds(ids);
    } catch (err) {
      console.error('Error fetching applied scholarships');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = async (scholarshipId) => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    try {
      await api.applyForScholarship(scholarshipId);
      setAppliedIds((prev) => [...prev, scholarshipId]);
      alert('Successfully applied for scholarship!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error applying for scholarship');
    }
  };

  const categories = ['Merit-Based', 'Need-Based', 'Athletic', 'Arts', 'STEM', 'Other'];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-50 to-indigo-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Available Scholarships</h1>
          <p className="text-gray-600">Find and apply for scholarships that match your profile</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Scholarship name..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Min Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Amount ($)
              </label>
              <input
                type="number"
                name="minAmount"
                value={filters.minAmount}
                onChange={handleFilterChange}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Max Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Amount ($)
              </label>
              <input
                type="number"
                name="maxAmount"
                value={filters.maxAmount}
                onChange={handleFilterChange}
                placeholder="100000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 text-lg">
            Found <span className="font-bold text-purple-600">{scholarships.length}</span> scholarships
          </p>
        </div>

        {/* Scholarships Grid */}
        {scholarships.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">No scholarships found</p>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map((scholarship) => (
              <ScholarshipCard
                key={scholarship._id}
                scholarship={scholarship}
                isApplied={appliedIds.includes(scholarship._id)}
                onApply={() => handleApply(scholarship._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Scholarships;
