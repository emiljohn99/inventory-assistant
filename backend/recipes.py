from fastapi import APIRouter
from db import get_connection

router = APIRouter()


@router.get("/recipes")
def get_recipes():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT id,
               title,
               cuisine,
               ingredients_json,
               instructions_json
        FROM recipes
    """)

    rows = cur.fetchall()

    recipes = []

    for row in rows:
        recipes.append({
            "id": row[0],
            "title": row[1],
            "cuisine": row[2],
            "ingredients": row[3],
            "instructions": row[4]
        })

    cur.close()
    conn.close()

    return recipes


@router.get("/recommendations")
def get_recommendations():

    conn = get_connection()
    cur = conn.cursor()

    # Get inventory ingredients
    cur.execute("""
        SELECT ingredient_name
        FROM inventory
    """)

    inventory_rows = cur.fetchall()

    inventory_ingredients = set()

    for row in inventory_rows:
        inventory_ingredients.add(
            row[0].strip().lower()
        )

    # Get recipes
    cur.execute("""
        SELECT id,
               title,
               cuisine,
               ingredients_json
        FROM recipes
    """)

    recipe_rows = cur.fetchall()

    
    recommendations=[]
    for recipe in recipe_rows:
        matched_ingredients = []
        missing_ingredients = []
        recipe_id = recipe[0]
        title = recipe[1]
        cuisine = recipe[2]
        ingredients = recipe[3]

        total_ingredients = len(ingredients)

        matched_count = 0

        for ingredient in ingredients:
            if ingredient.lower() in inventory_ingredients:
                matched_count += 1
                matched_ingredients.append(ingredient)

            else:
                missing_ingredients.append(ingredient)

        if total_ingredients > 0:

            match_percentage = (
                matched_count / total_ingredients
            ) * 100

            recommendations.append({
    "id": recipe_id,
    "title": title,
    "cuisine": cuisine,
    "match_percentage": round(match_percentage, 2),
    "matched_ingredients": matched_ingredients,
    "missing_ingredients": missing_ingredients
})

    recommendations.sort(
        key=lambda x: x["match_percentage"],
        reverse=True
    )

    cur.close()
    conn.close()

    return recommendations

@router.post("/save-recipe/{recipe_id}")
def save_recipe(recipe_id: int):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        SELECT id
        FROM saved_recipes
        WHERE recipe_id = %s
        """,
        (recipe_id,)
    )

    existing = cur.fetchone()

    if existing:

        cur.close()
        conn.close()

        return {
            "message":
            "Recipe already saved"
        }

    cur.execute(
        """
        INSERT INTO saved_recipes
        (recipe_id)
        VALUES (%s)
        """,
        (recipe_id,)
    )

    conn.commit()

    cur.close()
    conn.close()

    return {
        "message":
        "Recipe saved"
    }

@router.get("/saved-recipes")
def get_saved_recipes():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT
            sr.id,
            r.id,
            r.title,
            r.cuisine,
            sr.saved_at
        FROM saved_recipes sr
        JOIN recipes r
        ON sr.recipe_id = r.id
        ORDER BY sr.saved_at DESC
    """)

    rows = cur.fetchall()

    result = []

    for row in rows:
        result.append({
            "saved_id": row[0],
            "recipe_id": row[1],
            "title": row[2],
            "cuisine": row[3],
            "saved_at": row[4]
        })

    cur.close()
    conn.close()

    return result

@router.delete("/saved-recipes/{saved_id}")
def delete_saved_recipe(saved_id: int):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        DELETE FROM saved_recipes
        WHERE id = %s
        """,
        (saved_id,)
    )

    conn.commit()

    cur.close()
    conn.close()

    return {
        "message": "Saved recipe removed"
    }