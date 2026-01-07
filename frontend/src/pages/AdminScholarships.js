import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminScholarships() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    deadline: '',
    category: 'Merit-Based',
    awardCount: 1,
    providerName: '',
    providerWebsite: '',
    providerContact: '',
  });

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/login');
      return;
    }

    fetchScholarships();
  }, [user, navigate]);

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const response = await api.getAllScholarships();
      setScholarships(response.data.data);
    } catch (err) {
      setError('Failed to load scholarships');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        title: formData.title,
        description: formData.description,
        amount: formData.amount,
        deadline: formData.deadline,
        category: formData.category,
        awardCount: formData.awardCount,
        provider: {
          name: formData.providerName,
          website: formData.providerWebsite || '',
          contact: formData.providerContact || '',
        },
      };

      if (editingId) {
        // Update scholarship
        await api.updateScholarship(editingId, submitData);
      } else {
        // Create new scholarship
        await api.createScholarship(submitData);
      }
      
      fetchScholarships();
      setShowForm(false);
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        amount: '',
        deadline: '',
        category: 'Merit-Based',
        awardCount: 1,
        providerName: '',
        providerWebsite: '',
        providerContact: '',
      });
    } catch (err) {
      setError('Failed to save scholarship');
      console.error(err);
    }
  };

  const handleEdit = (scholarship) => {
    setFormData({
      title: scholarship.title,
      description: scholarship.description,
      amount: scholarship.amount,
      deadline: scholarship.deadline.split('T')[0],
      category: scholarship.category,
      awardCount: scholarship.awardCount,
      providerName: scholarship.provider?.name || '',
      providerWebsite: scholarship.provider?.website || '',
      providerContact: scholarship.provider?.contact || '',
    });
    setEditingId(scholarship._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this scholarship?')) {
      try {
        await api.deleteScholarship(id);
        fetchScholarships();
      } catch (err) {
        setError('Failed to delete scholarship');
        console.error(err);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      amount: '',
      deadline: '',
      category: 'Merit-Based',
      awardCount: 1,
      providerName: '',
      providerWebsite: '',
      providerContact: '',
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Scholarship Management</h1>
            <p className="text-gray-600 mt-2">Create, edit, or delete scholarships</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-semibold transition"
            >
              ← Back to Dashboard
            </button>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
              >
                + Add New Scholarship
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingId ? 'Edit Scholarship' : 'Create New Scholarship'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Scholarship Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount ($) *
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deadline *
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Merit-Based">Merit-Based</option>
                    <option value="Need-Based">Need-Based</option>
                    <option value="Athletic">Athletic</option>
                    <option value="Arts">Arts</option>
                    <option value="STEM">STEM</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Award Count
                  </label>
                  <input
                    type="number"
                    name="awardCount"
                    value={formData.awardCount}
                    onChange={handleFormChange}
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Provider Name *
                  </label>
                  <input
                    type="text"
                    name="providerName"
                    value={formData.providerName}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g., XYZ Foundation"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Provider Website
                  </label>
                  <input
                    type="url"
                    name="providerWebsite"
                    value={formData.providerWebsite}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="https://example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Provider Contact
                  </label>
                  <input
                    type="text"
                    name="providerContact"
                    value={formData.providerContact}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="contact@example.com"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
                >
                  {editingId ? 'Update Scholarship' : 'Create Scholarship'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Scholarships List */}
        {scholarships.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500 text-lg mb-4">No scholarships found</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
            >
              Create First Scholarship
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {scholarships.map((scholarship) => (
              <div key={scholarship._id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{scholarship.title}</h3>
                      <p className="text-gray-600 mt-1">{scholarship.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">${scholarship.amount}</p>
                      <p className="text-sm text-gray-600 mt-1">{scholarship.category}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600">Award Count</p>
                      <p className="text-lg font-semibold text-gray-900">{scholarship.awardCount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Applications</p>
                      <p className="text-lg font-semibold text-gray-900">{scholarship.appliers?.length || 0}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Deadline</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {new Date(scholarship.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Status</p>
                      <p className={`text-lg font-semibold ${
                        new Date(scholarship.deadline) > new Date() ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {new Date(scholarship.deadline) > new Date() ? 'Open' : 'Closed'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleEdit(scholarship)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(scholarship._id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
