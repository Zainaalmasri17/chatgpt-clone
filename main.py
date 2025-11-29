# main.py
import nest_asyncio
from pyngrok import ngrok
from fastapi import FastAPI
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForCausalLM
import uvicorn

# لتشغيل uvicorn داخل بيئة تفاعلية
nest_asyncio.apply()

# إعداد FastAPI
app = FastAPI()

class Message(BaseModel):
    text: str

# تحميل موديل نصي (يمكن تغييره لأي موديل HuggingFace)
MODEL_NAME = "distilgpt2"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)

@app.post("/chat")
def chat(message: Message):
    text = message.text.strip()
    if not text:
        return {"reply": "Empty message"}

    inputs = tokenizer.encode(text, return_tensors="pt")
    outputs = model.generate(
        inputs,
        max_new_tokens=100,
        do_sample=True,
        top_p=0.95,
        top_k=50
    )
    reply = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return {"reply": reply}

# فتح تونل Ngrok للبورت 8000
public_url = ngrok.connect(8000)
print("Ngrok URL:", public_url)

# تشغيل FastAPI على الجهاز المحلي
uvicorn.run(app, host="0.0.0.0", port=8000)
