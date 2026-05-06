from .ai_generator import generate_paper_from_prompt

def analyze_and_clone_pattern(previous_paper_text):
    """Analyzes a previous paper and generates a new one with the same pattern."""
    prompt = f"""
    Analyze this exam paper pattern carefully.
    
    PREVIOUS PAPER:
    {previous_paper_text}

    Identify:
    - Section structure
    - Marks distribution
    - Question style
    - Difficulty balance

    Then generate a NEW paper with the same structure but DIFFERENT questions.
    Ensure the new questions are relevant but not identical to the old ones.
    """
    return generate_paper_from_prompt(prompt)
