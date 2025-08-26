from openai import OpenAI
import os
import json
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=api_key)

def parse_resume_text_to_json(resume_text):
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": """You are an expert resume parser. Your task is to extract information from a given resume text and present it in a structured JSON format.
The JSON output should strictly follow this structure:

```json
{
  "name": null,
  "headline": null,
  "summary": null,
  "years_of_experience": null,
  "location": null,
  "contact": {
    "email": null,
    "phone": null,
    "linkedin": null,
    "website": null
  },
  "skills": [],
  "work_experience": [
    {
      "company": null,
      "position": null,
      "start_date": null,
      "end_date": null,
      "is_current": false,
      "location": null,
      "responsibilities": []
    }
  ],
  "education": [
    {
      "degree": null,
      "field_of_study": null,
      "institution": null,
      "graduation_year": null
    }
  ],
  "certifications": [
    {
      "name": null,
      "issuer": null,
      "year": null
    }
  ],
  "projects": []
}
```

If a field cannot be extracted, set its value to `null` for single values or an empty array `[]` for lists. Ensure that all keys from the schema are present in the output, even if their values are null or empty.
"""},
            {"role": "user", "content": resume_text if resume_text else "No resume text provided."}
        ]
    )
    return response.choices[0].message.content