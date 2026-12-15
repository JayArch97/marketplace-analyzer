from fastapi import APIRouter


router = APIRouter(
    prefix="/post-market",
    tags = ['post-market']


)

@router.get("/add/market/items")
async def fetch_wanted_items():
   pass


