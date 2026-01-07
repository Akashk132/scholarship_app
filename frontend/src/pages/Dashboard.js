import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import ScholarshipCard from '../components/ScholarshipCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaTrophy, FaCheckCircle, FaClock } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const [appliedScholarships, setAppliedScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppliedScholarships();
  }, []);

  const fetchAppliedScholarships = async () => {
    try {
      const response = await api.getUserAppliedScholarships();
      setAppliedScholarships(response.data.data || []);
    } catch (err) {
      setError('Failed to load applied scholarships');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const pendingCount = appliedScholarships.filter((app) => app.status === 'Pending').length;
  const approvedCount = appliedScholarships.filter((app) => app.status === 'Approved').length;
  const totalAmount = appliedScholarships
    .filter((app) => app.status === 'Approved')
    .reduce((sum, app) => sum + (app.scholarshipId?.amount || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-50 to-indigo-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.fullName}!</h1>
          <p className="text-purple-100">Manage your scholarship applications and track your progress</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-lg">
                <FaTrophy className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Applications</p>
                <p className="text-3xl font-bold text-gray-800">{appliedScholarships.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-4 rounded-lg">
                <FaClock className="text-2xl text-yellow-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Pending</p>
                <p className="text-3xl font-bold text-gray-800">{pendingCount}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-lg">
                <FaCheckCircle className="text-2xl text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Approved</p>
                <p className="text-3xl font-bold text-gray-800">{approvedCount}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-4 rounded-lg">
                <TrophyIcon className="text-2xl text-purple-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Award Amount</p>
                <p className="text-3xl font-bold text-gray-800">${totalAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Applied Scholarships */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Applications</h2>

          {appliedScholarships.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-gray-600 text-lg mb-4">No applications yet</p>
              <p className="text-gray-500 mb-6">Start exploring scholarships to apply</p>
              <a
                href="/scholarships"
                className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Browse Scholarships
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appliedScholarships.map((application) => (
                <div key={application._id} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="mb-4 pb-4 border-b">
                    <h3 className="text-lg font-bold text-gray-800">
                      {application.scholarshipId?.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      {application.scholarshipId?.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Amount:</span>
                      <span className="text-lg font-bold text-green-600">
                        ${application.scholarshipId?.amount?.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        application.status === 'Approved'
                          ? 'bg-green-100 text-green-700'
                          : application.status === 'Rejected'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {application.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Applied:</span>
                      <span className="text-sm text-gray-600">
                        {new Date(application.appliedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TrophyIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

export default Dashboard;
