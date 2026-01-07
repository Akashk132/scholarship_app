import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminApplications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [reviewingId, setReviewingId] = useState(null);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/login');
      return;
    }

    fetchApplications();
  }, [user, navigate, filter]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await api.getAllApplications(filter === 'all' ? null : filter);
      setApplications(response.data.data);
    } catch (err) {
      setError('Failed to load applications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (scholarshipId, userId, status) => {
    try {
      setReviewingId(`${scholarshipId}-${userId}`);
      await api.reviewApplication({
        scholarshipId,
        userId,
        status,
      });
      
      // Refresh the applications list
      fetchApplications();
      setReviewingId(null);
    } catch (err) {
      setError('Failed to update application status');
      console.error(err);
      setReviewingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Application Management</h1>
            <p className="text-gray-600 mt-2">Review and manage scholarship applications</p>
          </div>
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-semibold transition"
          >
            ← Back to Dashboard
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            All Applications
          </button>
          <button
            onClick={() => setFilter('Pending')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Pending'
                ? 'bg-yellow-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('Approved')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Approved'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilter('Rejected')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Rejected'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Rejected
          </button>
        </div>

        {/* Applications Table */}
        {applications.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500 text-lg">No applications found</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Student Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Scholarship
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Applied Date
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={`${app.scholarshipId}-${app.userId}`} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{app.userName}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.userEmail}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{app.scholarshipTitle}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {app.status === 'Pending' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleReview(app.scholarshipId, app.userId, 'Approved')}
                              disabled={reviewingId === `${app.scholarshipId}-${app.userId}`}
                              className="px-3 py-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white text-xs rounded-lg font-semibold transition"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReview(app.scholarshipId, app.userId, 'Rejected')}
                              disabled={reviewingId === `${app.scholarshipId}-${app.userId}`}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white text-xs rounded-lg font-semibold transition"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-500 text-xs">No action</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-6 text-sm text-gray-600">
          Showing {applications.length} application{applications.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}
