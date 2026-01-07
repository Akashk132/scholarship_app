import React from 'react';
import { FaAward, FaTrophy, FaChartLine } from 'react-icons/fa';

const ScholarshipCard = ({ scholarship, onApply, isApplied }) => {
  const deadline = new Date(scholarship.deadline);
  const today = new Date();
  const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  const isDeadlineSoon = daysLeft <= 7 && daysLeft > 0;
  const isExpired = daysLeft <= 0;

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-r from-purple-400 to-indigo-600">
        <img
          src={scholarship.image}
          alt={scholarship.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
        {scholarship.featured && (
          <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <FaTrophy /> Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {scholarship.title}
        </h3>

        {/* Category & Amount */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
            {scholarship.category}
          </span>
          <span className="text-lg font-bold text-green-600">
            ${scholarship.amount.toLocaleString()}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {scholarship.description}
        </p>

        {/* Provider */}
        <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
          <FaAward /> {scholarship.provider.name}
        </p>

        {/* Deadline */}
        <div className="mb-4 p-2 bg-gray-50 rounded">
          <p className="text-xs text-gray-600">
            <strong>Deadline:</strong> {deadline.toLocaleDateString()}
          </p>
          <p className={`text-xs font-semibold mt-1 ${
            isExpired ? 'text-red-600' : isDeadlineSoon ? 'text-orange-600' : 'text-green-600'
          }`}>
            {isExpired ? '❌ Application Closed' : `⏰ ${daysLeft} days left`}
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-2 mb-4 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <FaChartLine /> {scholarship.appliers?.length || 0} applicants
          </span>
          <span>• {scholarship.awardCount} awards</span>
        </div>

        {/* Button */}
        <button
          onClick={onApply}
          disabled={isApplied || isExpired}
          className={`w-full py-2 rounded-lg font-semibold transition ${
            isApplied
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : isExpired
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-purple-600 text-white hover:bg-purple-700'
          }`}
        >
          {isApplied ? '✓ Applied' : isExpired ? 'Deadline Passed' : 'Apply Now'}
        </button>
      </div>
    </div>
  );
};

export default ScholarshipCard;
