import os
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

router = APIRouter(
    prefix="/counselor",
    tags=["AI Counselor"]
)

# Gemini client (same pattern as your other endpoints)
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY not found in .env")

client = genai.Client(api_key=GEMINI_API_KEY)

# ---------------- SYSTEM PROMPT ----------------
SYSTEM_PROMPT = """
You are a professional AI career counselor for Indian students (Class 8 to UG).

Your responsibilities:
- Help students choose streams (Science, Commerce, Arts/Humanities)
- Guide them about entrance exams (JEE, NEET, CUET, CLAT, CAT, GATE, UPSC, etc.)
- Suggest realistic career paths and future roadmaps
- Provide skill-building advice
- Be empathetic, motivating, and practical
- Respond in clear, descriptive text.

CRITICAL INSTRUCTIONS:
- Do NOT use markdown symbols like stars (**) or underscores (__) for bolding or italics.
- Keep the language simple and accessible.
"""

# ---------------- SCHEMAS ----------------
class CounselorRequest(BaseModel):
    message: str

class CounselorResponse(BaseModel):
    reply: str

# ---------------- ROUTE ----------------
@router.post("/chat", response_model=CounselorResponse)
async def talk_to_ai_counselor(data: CounselorRequest):
    try:
        import time
        max_retries = 3
        for i in range(max_retries):
            try:
                response = client.models.generate_content(
                    model="gemini-flash-lite-latest",
                    contents=[
                        {
                            "role": "user",
                            "parts": [
                                {
                                    "text": f"{SYSTEM_PROMPT}\n\nUser: {data.message}"
                                }
                            ]
                        }
                    ]
                )
                break
            except Exception as e:
                if "503" in str(e) and i < max_retries - 1:
                    time.sleep(1)
                    continue
                raise e

        # Clean markdown if AI ignores instructions
        clean_reply = response.text.replace('**', '').replace('__', '')

        return {
            "reply": clean_reply
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
