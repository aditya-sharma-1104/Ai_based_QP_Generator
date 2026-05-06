import sys
import os
from flask import Blueprint, request, jsonify
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from utils.ai_generator import generate_paper_from_prompt, build_paper_prompt

generate_bp = Blueprint('generate', __name__)

@generate_bp.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.json
        prompt = build_paper_prompt(
            data.get('subject'),
            data.get('topics'),
            data.get('difficulty'),
            data.get('marks'),
            data.get('duration')
        )
        
        # Add request for Answer Key and Solutions
        prompt += "\nAlso generate a comprehensive Answer Key and Step-by-Step Solutions."
        
        paper = generate_paper_from_prompt(prompt)
        
        if not paper:
            return jsonify({"error": "AI Generation failed"}), 500

        # Split paper into sections if possible, or just return whole
        # For simplicity, we return the whole text and let the frontend parse or display with tabs
        return jsonify({"paper": paper})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
