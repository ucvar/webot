from fastapi import APIRouter
from pydantic import BaseModel
from src.services.get_asnwer import find_answer

router = APIRouter()

class Message(BaseModel):
    user_id: str
    text: str

@router.post("/chat")
async def chat(msg: Message):
    answer = find_answer(msg.text, msg.user_id)
    return {"answer": answer}
