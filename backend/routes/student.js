const express = require("express");
const router = express.Router();
const Student = require("../model/Student");
const { analyzeTopics, getRecommendations } = require("../utils/topicAnalysis");

// Create a new student
router.post("/create", async (req, res) => {
  try {
    const { name, subject, syllabus } = req.body;

    if (!name || !subject || !syllabus) {
      return res.status(400).json({ error: "Missing required fields: name, subject, syllabus" });
    }

    const newStudent = new Student({
      name,
      subject,
      syllabus: Array.isArray(syllabus) ? syllabus : [syllabus],
      studiedTopics: [],
      quizScore: 0,
      strongTopics: [],
      weakTopics: []
    });

    await newStudent.save();
    res.status(201).json({ message: "Student created successfully", student: newStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student by ID
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update studied topics
router.put("/:id/topics", async (req, res) => {
  try {
    const { studiedTopics } = req.body;
    if (!studiedTopics || !Array.isArray(studiedTopics)) {
      return res.status(400).json({ error: "studiedTopics must be an array" });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { studiedTopics },
      { new: true }
    );
    res.json({ message: "Topics updated", student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update quiz score and analyze
router.post("/:id/quiz", async (req, res) => {
  try {
    const { quizScore, topicScores } = req.body;

    if (quizScore === undefined) {
      return res.status(400).json({ error: "quizScore is required" });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    student.quizScore = quizScore;

    // Perform analysis if topic scores provided
    if (topicScores && typeof topicScores === "object") {
      const analysis = analyzeTopics(topicScores);
      student.strongTopics = analysis.strongTopics;
      student.weakTopics = analysis.weakTopics;
    }

    await student.save();

    res.json({
      message: "Quiz score updated and analysis completed",
      student,
      analysis: {
        strong: student.strongTopics,
        weak: student.weakTopics
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get recommendations for a student
router.get("/:id/recommendations", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    const recommendations = {
      weak_topic_resources: student.weakTopics.map(topic => ({
        topic,
        resources: getRecommendations(topic, "weak", student.subject)
      })),
      strong_topic_assignments: student.strongTopics.map(topic => ({
        topic,
        assignments: getRecommendations(topic, "strong", student.subject)
      }))
    };

    res.json({ student: student.name, recommendations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
