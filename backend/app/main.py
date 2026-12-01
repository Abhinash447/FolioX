import os
import json
from fastapi import FastAPI
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware

from app.config import portfolio_data, system_prompt

load_dotenv()
groq_api_key = os.getenv("GROQ_API_KEY")

if not groq_api_key:
    raise ValueError("API key Key not found!")

app = FastAPI(title="FolioX API")

origins = [
    o.strip().rstrip("/")
    for o in os.getenv("FRONTEND_URL", "http://localhost:5173").split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://foliox-.*-nexora-741b\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=groq_api_key)
model="openai/gpt-oss-120b"
# model="llama-3.3-70b-versatile"

class chatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=4000)
    history: list[chatMessage] = Field(default_history=list)

@app.get("/")
def home():
    return {"message": "Folio API is running"}

@app.post("/chat")
def chat(request: ChatRequest):
    try:
        context = json.dumps(portfolio_data, indent=2)

        instructions = f"""
        {system_prompt}

        Here is my portfolio information:

        {context}

        Answer recruiter questions using the provided portfolio information.
        Do not invent experience, skills, achievements, or project details.
        If information is unavailable, clearly say so.
        Format responses using clean Markdown.

        IMPORTANT RESPONSE RULES:

        1. PERSONAL QUESTIONS:
        Whenever a recruiter asks anything about Abhinash personally,
        use personal.json as your primary source of information.

        Examples:
        - Tell me about yourself.
        - Tell me about your self.
        - Who are you?
        - Who is Abhinash?
        - Introduce yourself.
        - What is your educational background?
        - What are your career goals?
        - What are your strengths?
        - Tell me about your interests.

        All these questions should be answered using personal.json.

        2. PORTFOLIO QUESTIONS:
        For questions about technical skills, projects, achievements,
        technologies, and development experience, use portfolio.json.

        3. MIXED QUESTIONS:
        If a question involves both personal and professional information,
        combine relevant information from both JSON files.

        4. ACCURACY:
        - Never invent personal details.
        - Never make up skills, projects, experience, or achievements.
        - If information is unavailable, politely say that it is not
        available in Abhinash's portfolio.
        - Do not assume information that is not explicitly provided.

        5. RESPONSE STYLE:
        - Respond naturally and professionally.
        - Keep answers clear and recruiter-friendly.
        - Use Markdown formatting where appropriate.
        - For "Tell me about yourself", provide a natural introduction
        in first person, as if Abhinash is introducing himself.
        - Avoid unnecessary lengthy responses.
        - Do not repeatedly introduce yourself in follow-up questions.

        6. CONVERSATION:
        - Remember the previous conversation using the supplied history.
        - Understand follow-up questions in context.
        - Do not repeat the entire introduction unless requested.

        Your goal is to represent Abhinash accurately and professionally.
        """

        messages = [
            {
                "role": "system", 
                "content": instructions
            },
        ]

        # Include previous conversation
        for item in request.history[-12:]:
            if item.role in("user", "assistant"):
                messages.append({
                    "role": item.role,
                    "content": item.content
                })

        # Current recruiter question
        messages.append({
            "role": "user", 
            "content": request.question
        })


        response = client.chat.completions.create(
            model=model,
            messages=messages,
            max_tokens=1024,
            temperature=0
        )

        answer = response.choices[0].message.content

        return {
            "answer": answer or "I couldn't generate a response. Please try again."
        }
    
    except Exception as e:
        print(f"Groq API error: {e}")
        raise HTTPException(
            status_code=500,
            detail="Unable to generate a response. Please try again."
        )
