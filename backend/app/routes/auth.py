from fastapi import APIRouter
from pydantic import BaseModel
from passlib.context import CryptContext

router = APIRouter()

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# Temporary memory storage (replace with MongoDB later)
users_db = []


class UserRegister(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


def hash_password(password):
    return pwd_context.hash(password)


def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)


@router.post("/register")
def register_user(data: UserRegister):
    hashed_password = hash_password(data.password)

    user = {
        "name": data.name,
        "email": data.email,
        "password": hashed_password
    }

    users_db.append(user)

    return {
        "message": "User registered successfully"
    }


@router.post("/login")
def login_user(data: UserLogin):
    for user in users_db:
        if user["email"] == data.email:
            if verify_password(data.password, user["password"]):
                return {
                    "message": "Login successful"
                }

    return {
        "message": "Invalid email or password"
    }