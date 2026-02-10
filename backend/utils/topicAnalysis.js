// Thresholds
const STRONG_THRESHOLD = 70;
const WEAK_THRESHOLD = 50;
const MODERATE_THRESHOLD = 60;

// Resource database for weak topics
const WEAK_TOPIC_RESOURCES = {
  "mathematics": [
    { type: "video", title: "Khan Academy - Core Concepts", url: "https://www.khanacademy.org" },
    { type: "interactive", title: "3Blue1Brown Essence Series", url: "https://www.youtube.com/@3blue1brown" },
    { type: "practice", title: "Brilliant.org Problem Sets", url: "https://brilliant.org" }
  ],
  "physics": [
    { type: "video", title: "Physics Wallah - Concept Videos", url: "https://www.physicswallah.live" },
    { type: "simulation", title: "PhET Interactive Simulations", url: "https://phet.colorado.edu" },
    { type: "practice", title: "NCERT Solutions & MCQs", url: "https://ncert.nic.in" }
  ],
  "chemistry": [
    { type: "video", title: "Professors of Chemistry", url: "https://www.youtube.com/channel/UCEBMVVoPamB5Nl3vlWZblAA" },
    { type: "interactive", title: "MolView - Molecular Visualizer", url: "https://molview.org" },
    { type: "practice", title: "ChemCollective Virtual Lab", url: "https://www.chemcollective.org" }
  ],
  "default": [
    { type: "video", title: "YouTube - Topic Tutorial", url: "https://www.youtube.com" },
    { type: "practice", title: "GeeksforGeeks", url: "https://www.geeksforgeeks.org" },
    { type: "documentation", title: "Official Documentation", url: "https://docs.python.org" }
  ]
};

// Advanced assignments for strong topics
const ADVANCED_ASSIGNMENTS = {
  "mathematics": [
    { difficulty: "advanced", title: "Olympiad-level problems", description: "Challenge problems from AMC/IMO" },
    { difficulty: "advanced", title: "Proof writing exercises", description: "Develop mathematical reasoning" },
    { difficulty: "advanced", title: "Real-world applications", description: "Apply concepts to engineering problems" }
  ],
  "physics": [
    { difficulty: "advanced", title: "Derivation assignments", description: "Derive complex formulas from first principles" },
    { difficulty: "advanced", title: "Experimental design", description: "Plan and analyze physics experiments" },
    { difficulty: "advanced", title: "Research paper analysis", description: "Analyze published physics research" }
  ],
  "default": [
    { difficulty: "advanced", title: "Case studies", description: "Analyze real-world scenarios" },
    { difficulty: "advanced", title: "Mini projects", description: "Implement comprehensive projects" },
    { difficulty: "advanced", title: "Peer teaching", description: "Explain concepts to other students" }
  ]
};

/**
 * Classify a single topic based on score
 * @param {number} score - Student's score
 * @param {number} maxScore - Maximum possible score (default: 100)
 * @returns {string} - 'Strong', 'Moderate', or 'Weak'
 */
function classifyTopic(score, maxScore = 100) {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= STRONG_THRESHOLD) {
    return "Strong";
  } else if (percentage >= MODERATE_THRESHOLD) {
    return "Moderate";
  } else {
    return "Weak";
  }
}

/**
 * Analyze multiple topics and classify them
 * @param {object} topicScores - Object with topic names as keys and scores as values
 * @returns {object} - Classified topics with statistics
 */
function analyzeTopics(topicScores) {
  const analysis = {
    strongTopics: [],
    moderateTopics: [],
    weakTopics: [],
    averageScore: 0,
    statistics: {}
  };

  if (!topicScores || Object.keys(topicScores).length === 0) {
    return analysis;
  }

  let totalScore = 0;
  const topicNames = Object.keys(topicScores);

  topicNames.forEach(topic => {
    const score = topicScores[topic];
    const classification = classifyTopic(score);

    if (classification === "Strong") {
      analysis.strongTopics.push(topic);
    } else if (classification === "Moderate") {
      analysis.moderateTopics.push(topic);
    } else {
      analysis.weakTopics.push(topic);
    }

    totalScore += score;
  });

  // Calculate statistics
  const numTopics = topicNames.length;
  analysis.averageScore = parseFloat((totalScore / numTopics).toFixed(2));
  analysis.statistics = {
    totalTopics: numTopics,
    strongCount: analysis.strongTopics.length,
    moderateCount: analysis.moderateTopics.length,
    weakCount: analysis.weakTopics.length,
    performancePercentage: parseFloat(((analysis.averageScore / 100) * 100).toFixed(2))
  };

  return analysis;
}

/**
 * Get recommendations for a topic
 * @param {string} topicName - Name of the topic
 * @param {string} topicType - 'Strong' or 'Weak'
 * @param {string} subject - Subject category for curated resources
 * @returns {array} - Recommendations
 */
function getRecommendations(topicName, topicType, subject) {
  const subjectKey = subject ? subject.toLowerCase() : "default";

  if (topicType.toLowerCase() === "weak") {
    return WEAK_TOPIC_RESOURCES[subjectKey] || WEAK_TOPIC_RESOURCES["default"];
  } else if (topicType.toLowerCase() === "strong") {
    return ADVANCED_ASSIGNMENTS[subjectKey] || ADVANCED_ASSIGNMENTS["default"];
  }

  return [];
}

module.exports = {
  classifyTopic,
  analyzeTopics,
  getRecommendations
};
