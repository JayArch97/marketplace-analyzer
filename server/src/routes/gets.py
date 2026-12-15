from fastapi import APIRouter


router = APIRouter(
    prefix="/getmarket",
    tags = ['getmarket']


)

@router.get("/users/", tags=["users"])
async def read_users():
    return [{"username": "Rick"}, {"username": "Morty"}]


