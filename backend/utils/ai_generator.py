import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load .env from backend root
load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
model = genai.GenerativeModel("gemini-flash-latest")

def generate_paper_from_prompt(prompt):
    """Calls Gemini to generate content."""
    try:
        response = model.generate_content(
            prompt,
            safety_settings=[
                {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
            ]
        )
        return response.text
    except Exception as e:
        with open("gemini_error.log", "a") as f:
            f.write(f"Gemini Error: {str(e)}\n")
        print(f"Gemini Error: {e}")
        return None

def build_paper_prompt(subject, topics, difficulty, marks, duration):
    return f"""
    Generate a professional, high-quality academic question paper.
    
    SPECIFICATIONS:
    - Subject: {subject}
    - Topics: {topics}
    - Difficulty: {difficulty}
    - Total Marks: {marks}
    - Duration: {duration}

    STRUCTURE:
    1. Header: Include Subject, Marks, and Duration.
    2. Section A: MCQs (5-10 questions).
    3. Section B: Short Answer Questions (5-8 questions).
    4. Section C: Long Questions (3-5 questions).
    
    FORMATTING:
    - Use Markdown.
    - Include marking schemes [X Marks].
    """

def build_pdf_prompt(pdf_text):
    return f"""
    Generate university-level questions ONLY from the provided content.
    Do not use outside knowledge.

    CONTENT:
    {pdf_text}

    Generate:
    - MCQs
    - Short questions
    - Long questions
    
    Include an Answer Key and Step-by-Step Solutions at the end.
    """
