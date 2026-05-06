import sys
import os
from flask import Blueprint, request, jsonify
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from utils.pdf_extractor import extract_pdf_text
from utils.ai_generator import generate_paper_from_prompt, build_pdf_prompt
from utils.pattern_analyzer import analyze_and_clone_pattern

upload_bp = Blueprint('upload', __name__)

@upload_bp.route("/upload", methods=["POST"])
def upload_pdf():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    mode = request.form.get('mode', 'notes') # 'notes' or 'clone'
    
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    # Save temp file
    temp_path = os.path.join("temp_" + file.filename)
    file.save(temp_path)
    
    try:
        text = extract_pdf_text(temp_path)
        os.remove(temp_path)
        
        if not text:
            return jsonify({"error": "Could not extract text from PDF"}), 500
            
        if mode == 'clone':
            paper = analyze_and_clone_pattern(text)
        else:
            prompt = build_pdf_prompt(text)
            paper = generate_paper_from_prompt(prompt)
            
        return jsonify({"paper": paper})
    except Exception as e:
        if os.path.exists(temp_path): os.remove(temp_path)
        return jsonify({"error": str(e)}), 500
