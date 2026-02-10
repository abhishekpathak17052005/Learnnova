const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    subject: {
      type: String,
      required: true,
      trim: true
    },
    syllabus: {
      type: [String],
      default: []
    },
    studiedTopics: {
      type: [String],
      default: []
    },
    quizScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    strongTopics: {
      type: [String],
      default: []
    },
    weakTopics: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

// Index for faster queries
StudentSchema.index({ name: 1, subject: 1 });

module.exports = mongoose.model("Student", StudentSchema);
