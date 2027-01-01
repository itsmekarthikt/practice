import os
import time

from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env")

client = genai.Client(api_key=api_key)

start_time = time.perf_counter()

try:
    response = client.models.generate_content(
        model="gemini-helium",
        contents=(
            "What is Retrieval-Augmented Generation? "
            "Explain in two sentences."
        ),
    )

    print("\nGemini Response:")
    print(response.text)

    elapsed = time.perf_counter() - start_time

    print(f"\nResponse Time: {elapsed:.2f} seconds")

except Exception as error:
    print("\nGemini API Error:")
    print(error)