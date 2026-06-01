from fastapi import FastAPI
from inventory import router as inventory_router
from recipes import router as recipe_router
from fastapi.middleware.cors import CORSMiddleware
from ai_recipes import router as ai_router


app = FastAPI()
app.include_router(ai_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(inventory_router)
app.include_router(recipe_router)
@app.get("/")
def home():
    return {
        "message": "Inventory Assistant Backend Running"
    }