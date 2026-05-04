from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware  # ✅ added
import fitz
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def extract_text_from_pdf(file_bytes):
    pdf = fitz.open(stream=file_bytes, filetype="pdf")
    text = ""
    for page in pdf:
        text += page.get_text()
    return text

@app.get("/")
def home():
    return {"message": "AI Resume Analyzer Running"}

# @app.post("/analyze-resume")
# async def analyze_resume(
#     file: UploadFile = File(...),
#     job_description: str = Form(...)
# ):
@app.post("/analyze-resume")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    content = await file.read()

    # TEMPORARY DUMMY RESPONSE (no OpenAI)
    return {
        "analysis": "Your resume matches 75%. Improve Python and APIs."
    }
    # contents = await file.read()
    # resume_text = extract_text_from_pdf(contents)

    prompt = f"""
You are a professional HR assistant.

Compare the resume with the job description and provide:

1. Match Score (0-100)
2. Missing Skills
3. Strengths
4. Improvement Suggestions

Resume:
{resume_text}

Job Description:
{job_description}
"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    # return {
    #      "analysis": response.choices[0].message.content
    #     }
    return {
        "analysis": prompt
    }