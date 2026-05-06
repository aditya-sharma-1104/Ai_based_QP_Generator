from flask import Blueprint, jsonify

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route("/stats", methods=["GET"])
def get_stats():
    # In a real app, this would query MongoDB
    # Mocking data for the "Recharts" dashboard
    return jsonify({
        "total_papers": 24,
        "avg_difficulty": "Medium",
        "most_used_topic": "DBMS",
        "ai_accuracy": 97,
        "difficulty_dist": [
            {"name": "Easy", "value": 30},
            {"name": "Medium", "value": 50},
            {"name": "Hard", "value": 20}
        ],
        "topic_coverage": [
            {"name": "SQL", "value": 45},
            {"name": "Joins", "value": 32},
            {"name": "Normalization", "value": 23}
        ],
        "question_types": [
            {"name": "MCQ", "value": 40},
            {"name": "Short", "value": 35},
            {"name": "Long", "value": 25}
        ]
    })
