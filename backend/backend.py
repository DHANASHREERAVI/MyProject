# backend.py

def detect_fake(text: str) -> dict:
    """
    Simulate fake detection logic.
    Returns whether the input text is 'Fake' or 'Real'.
    """
    # Simple mock logic
    if "fake" in text.lower():
        result = "Fake"
    else:
        result = "Real"
    
    return {"text": text, "result": result}
