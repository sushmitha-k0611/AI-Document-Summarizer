import os
from google import genai
from google.genai import types

def generate_summary(text: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY environment variable is missing.")

    client = genai.Client(api_key=api_key)

    prompt = (
        "You are an expert document summarizer. Summarize the following text clearly and concisely. "
        "Format your output strictly in markdown with three sections:\n\n"
        "### Overview\n"
        "[Brief summary of the document's main idea]\n\n"
        "### Key Points\n"
        "- [Point 1]\n"
        "- [Point 2]\n"
        "- [Point 3]\n\n"
        "### Conclusion\n"
        "[Final concluding summary]\n\n"
        f"Document Content:\n{text}"
    )

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.3,
            max_output_tokens=1000
        )
    )

    return response.text