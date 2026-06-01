from fastapi import APIRouter
from db import get_connection

router = APIRouter()


@router.get("/inventory")
def get_inventory():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT id,
               ingredient_name,
               quantity,
               unit,
               expiry_date
        FROM inventory
        ORDER BY id
    """)

    rows = cur.fetchall()

    result = []

    for row in rows:
        result.append({
            "id": row[0],
            "ingredient_name": row[1],
            "quantity": float(row[2]),
            "unit": row[3],
            "expiry_date": row[4]
        })

    cur.close()
    conn.close()

    return result


@router.post("/inventory")
def add_ingredient(data: dict):

    conn = get_connection()
    cur = conn.cursor()

    ingredient_name = data.get("ingredient_name", "").strip()
    quantity = data.get("quantity", 0)
    unit = data.get("unit", "").strip()
    expiry_date = data.get("expiry_date")

    # Convert empty date string to NULL
    if expiry_date == "":
        expiry_date = None

    cur.execute(
        """
        INSERT INTO inventory
        (ingredient_name, quantity, unit, expiry_date)
        VALUES (%s, %s, %s, %s)
        """,
        (
            ingredient_name,
            quantity,
            unit,
            expiry_date
        )
    )

    conn.commit()

    cur.close()
    conn.close()

    return {"message": "Ingredient added"}


@router.delete("/inventory/{item_id}")
def delete_ingredient(item_id: int):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        DELETE FROM inventory
        WHERE id = %s
        """,
        (item_id,)
    )

    conn.commit()

    cur.close()
    conn.close()

    return {"message": "Deleted"}


@router.put("/inventory/{item_id}")
def update_ingredient(item_id: int, data: dict):

    conn = get_connection()
    cur = conn.cursor()

    quantity = data.get("quantity")
    unit = data.get("unit")
    expiry_date = data.get("expiry_date")

    if expiry_date == "":
        expiry_date = None

    cur.execute(
        """
        UPDATE inventory
        SET quantity = %s,
            unit = %s,
            expiry_date = %s
        WHERE id = %s
        """,
        (
            quantity,
            unit,
            expiry_date,
            item_id
        )
    )

    conn.commit()

    cur.close()
    conn.close()

    return {"message": "Updated"}