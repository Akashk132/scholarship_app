const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a scholarship title'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    amount: {
      type: Number,
      required: [true, 'Please provide the scholarship amount'],
    },
    deadline: {
      type: Date,
      required: [true, 'Please provide an application deadline'],
    },
    eligibility: {
      minGPA: {
        type: Number,
        default: 2.0,
      },
      educationLevel: [
        {
          type: String,
          enum: ['High School', 'Bachelor', 'Master', 'PhD'],
        },
      ],
      fieldOfStudy: [String],
      ageLimit: {
        min: Number,
        max: Number,
      },
      citizenship: [String],
    },
    requirements: [String],
    benefits: [String],
    provider: {
      name: {
        type: String,
        required: true,
      },
      website: String,
      contact: String,
    },
    category: {
      type: String,
      enum: ['Merit-Based', 'Need-Based', 'Athletic', 'Arts', 'STEM', 'Other'],
      required: true,
    },
    appliers: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ['Pending', 'Approved', 'Rejected'],
          default: 'Pending',
        },
      },
    ],
    featured: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x300?text=Scholarship',
    },
    awardCount: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Scholarship', scholarshipSchema);
