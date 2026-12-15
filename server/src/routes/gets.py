from fastapi import APIRouter


router = APIRouter(
    prefix="/get-market",
    tags = ['get-market']


)

@router.get("/scraped/market/items")
async def fetch_wanted_items():
   pass


