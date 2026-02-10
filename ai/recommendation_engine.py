# ai/recommendation_engine.py

# Resource database for weak topics
WEAK_TOPIC_RESOURCES = {
    "mathematics": [
        {"type": "video", "title": "Khan Academy - Core Concepts", "url": "https://www.khanacademy.org"},
        {"type": "interactive", "title": "3Blue1Brown Essence Series", "url": "https://www.youtube.com/@3blue1brown"},
        {"type": "practice", "title": "Brilliant.org Problem Sets", "url": "https://brilliant.org"}
    ],
    "physics": [
        {"type": "video", "title": "Physics Wallah - Concept Videos", "url": "https://www.physicswallah.live"},
        {"type": "simulation", "title": "PhET Interactive Simulations", "url": "https://phet.colorado.edu"},
        {"type": "practice", "title": "NCERT Solutions & MCQs", "url": "https://ncert.nic.in"}
    ],
    "chemistry": [
        {"type": "video", "title": "Professors of Chemistry", "url": "https://www.youtube.com/channel/UCEBMVVoPamB5Nl3vlWZblAA"},
        {"type": "interactive", "title": "MolView - Molecular Visualizer", "url": "https://molview.org"},
        {"type": "practice", "title": "ChemCollective Virtual Lab", "url": "https://www.chemcollective.org"}
    ],
    "default": [
        {"type": "video", "title": "YouTube - Topic Tutorial", "url": "https://www.youtube.com"},
        {"type": "practice", "title": "GeeksforGeeks", "url": "https://www.geeksforgeeks.org"},
        {"type": "documentation", "title": "Official Documentation", "url": "https://docs.python.org"}
    ]
}

# Advanced assignments for strong topics
ADVANCED_ASSIGNMENTS = {
    "mathematics": [
        {"difficulty": "advanced", "title": "Olympiad-level problems", "description": "Challenge problems from AMC/IMO"},
        {"difficulty": "advanced", "title": "Proof writing exercises", "description": "Develop mathematical reasoning"},
        {"difficulty": "advanced", "title": "Real-world applications", "description": "Apply concepts to engineering problems"}
    ],
    "physics": [
        {"difficulty": "advanced", "title": "Derivation assignments", "description": "Derive complex formulas from first principles"},
        {"difficulty": "advanced", "title": "Experimental design", "description": "Plan and analyze physics experiments"},
        {"difficulty": "advanced", "title": "Research paper analysis", "description": "Analyze published physics research"}
    ],
    "default": [
        {"difficulty": "advanced", "title": "Case studies", "description": "Analyze real-world scenarios"},
        {"difficulty": "advanced", "title": "Mini projects", "description": "Implement comprehensive projects"},
        {"difficulty": "advanced", "title": "Peer teaching", "description": "Explain concepts to other students"}
    ]
}

def recommend(topic_name, topic_type, subject=None):
    """
    Generate personalized recommendations based on topic performance.
    
    Args:
        topic_name (str): Name of the topic
        topic_type (str): 'Weak' or 'Strong'
        subject (str, optional): Subject category for curated resources
    
    Returns:
        dict: Structured recommendation with resources or assignments
    """
    subject = subject.lower() if subject else "default"
    
    if topic_type.lower() == "weak":
        resources = WEAK_TOPIC_RESOURCES.get(subject, WEAK_TOPIC_RESOURCES["default"])
        return {
            "recommendation_type": "learning_resources",
            "topic": topic_name,
            "status": "weak",
            "action": "Review and strengthen understanding",
            "resources": resources,
            "priority": "high"
        }
    elif topic_type.lower() == "strong":
        assignments = ADVANCED_ASSIGNMENTS.get(subject, ADVANCED_ASSIGNMENTS["default"])
        return {
            "recommendation_type": "advanced_assignments",
            "topic": topic_name,
            "status": "strong",
            "action": "Challenge yourself with advanced problems",
            "assignments": assignments,
            "priority": "medium"
        }
    else:
        return {"error": "Invalid topic type. Use 'Weak' or 'Strong'"}


# test run
if __name__ == "__main__":
    print("\n=== Weak Topic Recommendation ===")
    weak_rec = recommend("Calculus Integration", "Weak", "mathematics")
    print(f"Topic: {weak_rec['topic']}")
    print(f"Status: {weak_rec['status']}")
    print(f"Resources:")
    for res in weak_rec['resources']:
        print(f"  - {res['title']} ({res['type']})")
    
    print("\n=== Strong Topic Recommendation ===")
    strong_rec = recommend("Differential Equations", "Strong", "mathematics")
    print(f"Topic: {strong_rec['topic']}")
    print(f"Status: {strong_rec['status']}")
    print(f"Assignments:")
    for assign in strong_rec['assignments']:
        print(f"  - {assign['title']}: {assign['description']}")
