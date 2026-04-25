from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class AIInput(BaseModel):
    text: str


@router.post("/parse")
def parse_interaction(data: AIInput):
    text = data.text.lower()

    result = {
        "doctor": "",
        "topics_discussed": "",
        "sentiment": "Neutral"
    }

    # Detect doctor
    if "dr." in data.text or "Dr." in data.text:
        words = data.text.split()
        for i, word in enumerate(words):
            if word.lower().startswith("dr."):
                if i + 1 < len(words):
                    result["doctor"] = word + " " + words[i + 1]

    # Detect sentiment
    if "positive" in text:
        result["sentiment"] = "Positive"
    elif "negative" in text:
        result["sentiment"] = "Negative"
    elif "neutral" in text:
        result["sentiment"] = "Neutral"

    # Detect discussion
    if "discussed" in text:
        result["topics_discussed"] = data.text

    return result