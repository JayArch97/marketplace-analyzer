from fastapi import FastAPI
from routes import gets, posts
app = FastAPI()


app.include_router(gets.router)
app.include_router(posts.router)