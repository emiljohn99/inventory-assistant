import recipes
from fastapi import APIRouter
from db import get_connection
from groq import Groq
from dotenv import load_dotenv
import os
import json
load_dotenv()


router = APIRouter()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

@router.get("/ai-recommendations")
def ai_recommendations(
    cuisine: str = "Any",
    meal_type: str = "Any"
):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT ingredient_name,
       quantity,
       unit
FROM inventory
    """)

    rows = cur.fetchall()

    ingredient_lines = []
    for row in rows:
        ingredient_lines.append(
        f"{row[0]} ({row[1]} {row[2]})"
    )
    ingredients_text = "\n".join(ingredient_lines)
    cur.close()
    conn.close()

    prompt = f"""
    
You are a professional chef and food scientist.
Cuisine Preference:{cuisine}
meal type preference: {meal_type}
Available ingredients:

{ingredients_text}

Your task:

1. Analyze the available ingredients.

2. Recommend only practical dishes.

3. If a required ingredient is missing but can be created from available ingredients, explain the substitution.

Examples:

- Cream can be made from milk and butter.
- Buttermilk can be made from milk and lemon juice.
- Breadcrumbs can be made from bread.

4. Do NOT suggest trivial recipes like:
   - Boiled Milk
   - Heated Milk
   - Scalded Milk
   - Plain ingredients

5. Focus on real dishes people would actually cook.

6. Rank recipes from most practical to least practical.

For each recipe provide:

Recipe Name
Feasibility Score (1-10)
Why it works
Missing ingredients if any
Substitutions possible
Cooking steps

Return ONLY valid JSON in this format:

[
  {{
    "recipe_name": "",
    "feasibility_score": 0,
    "why_it_works": "",
    "missing_ingredients": [],
    "substitutions": [],
    "steps": []
  }}
]

Do not include markdown.
Do not include explanations outside JSON.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.7
    )
    
    content = response.choices[0].message.content

    recipes = json.loads(content)

    return recipes