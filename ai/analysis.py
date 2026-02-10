from typing import Dict, List

class TopicAnalyzer:
    """
    Advanced topic analysis engine using performance metrics.
    """
    # Thresholds for classification
    STRONG_THRESHOLD = 70
    WEAK_THRESHOLD = 50
    MODERATE_THRESHOLD = 60
    
    @staticmethod
    def classify_single_topic(score: float, max_score: float = 100) -> str:
        """
        Classify a single topic based on quiz score.
        
        Args:
            score (float): Student's score on the topic
            max_score (float): Maximum possible score (default: 100)
        
        Returns:
            str: Topic classification ('Strong', 'Moderate', 'Weak')
        """
        percentage = (score / max_score) * 100
        
        if percentage >= TopicAnalyzer.STRONG_THRESHOLD:
            return "Strong"
        elif percentage >= TopicAnalyzer.MODERATE_THRESHOLD:
            return "Moderate"
        else:
            return "Weak"
    
    @staticmethod
    def analyze_multiple_topics(topic_scores: Dict[str, float]) -> Dict[str, Dict]:
        """
        Analyze multiple topics and provide comprehensive classification.
        
        Args:
            topic_scores (dict): Dictionary of topic names and scores
                Example: {"Calculus": 85, "Algebra": 45}
        
        Returns:
            dict: Classified topics with statistics
        """
        if not topic_scores:
            return {"error": "Empty topic scores"}
        
        analysis = {
            "strong_topics": [],
            "moderate_topics": [],
            "weak_topics": [],
            "average_score": 0,
            "statistics": {}
        }
        
        total_score = 0
        for topic, score in topic_scores.items():
            classification = TopicAnalyzer.classify_single_topic(score)
            
            if classification == "Strong":
                analysis["strong_topics"].append({"name": topic, "score": score})
            elif classification == "Moderate":
                analysis["moderate_topics"].append({"name": topic, "score": score})
            else:
                analysis["weak_topics"].append({"name": topic, "score": score})
            
            total_score += score
        
        # Calculate statistics
        num_topics = len(topic_scores)
        analysis["average_score"] = round(total_score / num_topics, 2)
        analysis["statistics"] = {
            "total_topics": num_topics,
            "strong_count": len(analysis["strong_topics"]),
            "moderate_count": len(analysis["moderate_topics"]),
            "weak_count": len(analysis["weak_topics"]),
            "performance_percentage": round((analysis["average_score"] / 100) * 100, 2)
        }
        
        return analysis
    
    @staticmethod
    def get_improvement_suggestions(analysis: Dict) -> List[str]:
        """
        Provide improvement suggestions based on analysis.
        
        Args:
            analysis (dict): Output from analyze_multiple_topics()
        
        Returns:
            list: Actionable suggestions
        """
        suggestions = []
        
        if analysis["statistics"]["weak_count"] > 0:
            weak_topics = [t["name"] for t in analysis["weak_topics"]]
            suggestions.append(f"Priority: Focus on weak topics: {', '.join(weak_topics)}")
        
        if analysis["average_score"] < 60:
            suggestions.append("Overall performance is below acceptable. Increase study hours.")
        elif analysis["average_score"] < 75:
            suggestions.append("Good progress. Target improvement in moderate topics.")
        else:
            suggestions.append("Excellent performance! Focus on advanced learning.")
        
        if analysis["statistics"]["strong_count"] > 0:
            suggestions.append(f"Challenge yourself: Take advanced assignments in strong topics.")
        
        return suggestions


# Test run
if __name__ == "__main__":
    # Example 1: Single topic analysis
    print("=== Single Topic Analysis ===")
    topics = {
        "Calculus": 85,
        "Algebra": 45,
        "Geometry": 72,
        "Trigonometry": 68,
        "Statistics": 55
    }
    
    analysis = TopicAnalyzer.analyze_multiple_topics(topics)
    print(f"Average Score: {analysis['average_score']}%")
    print(f"\nStrong Topics ({len(analysis['strong_topics'])}):", 
          [t["name"] for t in analysis["strong_topics"]])
    print(f"Moderate Topics ({len(analysis['moderate_topics'])}):", 
          [t["name"] for t in analysis["moderate_topics"]])
    print(f"Weak Topics ({len(analysis['weak_topics'])}):", 
          [t["name"] for t in analysis["weak_topics"]])
    
    print("\n=== Improvement Suggestions ===")
    suggestions = TopicAnalyzer.get_improvement_suggestions(analysis)
    for i, suggestion in enumerate(suggestions, 1):
        print(f"{i}. {suggestion}")
