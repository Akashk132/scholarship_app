import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ScholarshipCard from '../components/ScholarshipCard';
import { FaArrowRight, FaSearch, FaTrophy, FaGraduationCap, FaChartLine, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [featuredScholarships, setFeaturedScholarships] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedScholarships();
    if (user) {
      fetchAppliedScholarships();
    }
  }, [user]);

  const fetchFeaturedScholarships = async () => {
    try {
      const response = await api.getFeaturedScholarships();
      setFeaturedScholarships(response.data.data);
    } catch (error) {
      console.error('Error fetching featured scholarships');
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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Your Path to Educational Excellence Starts Here
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 mb-8">
            Discover and apply for thousands of scholarships that match your profile
          </p>

          {!user && (
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition"
              >
                Get Started
              </Link>
              <Link
                to="/scholarships"
                className="px-8 py-3 bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-400 transition flex items-center justify-center gap-2"
              >
                <FaSearch /> Browse Scholarships
              </Link>
            </div>
          )}

          {user && (
            <Link
              to="/scholarships"
              className="inline-block px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              Explore Opportunities
            </Link>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Scholars?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <FaTrophy className="text-4xl text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">10,000+ Scholarships</h3>
              <p className="text-gray-600">
                Access thousands of scholarship opportunities from top institutions
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <FaSearch className="text-4xl text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                Find scholarships tailored to your profile and academic goals
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <FaCheckCircle className="text-4xl text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Application</h3>
              <p className="text-gray-600">
                Simple and straightforward application process that saves time
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <FaChartLine className="text-4xl text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your applications and stay updated on their status
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Scholarships */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800">Featured Scholarships</h2>
            <Link
              to="/scholarships"
              className="flex items-center gap-2 text-purple-600 font-semibold hover:gap-4 transition"
            >
              View All <FaArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-purple-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredScholarships.map((scholarship) => (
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

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-5xl font-bold mb-2">50,000+</p>
            <p className="text-purple-100 text-lg">Successful Students</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">$1.2B+</p>
            <p className="text-purple-100 text-lg">Total Awards Given</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">10,000+</p>
            <p className="text-purple-100 text-lg">Active Scholarships</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="py-16 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Ready to Fund Your Education?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Join thousands of students who have successfully secured scholarships through our platform
            </p>
            <Link
              to="/register"
              className="inline-block px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
