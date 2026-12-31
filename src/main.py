from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

from pydantic import BaseModel

db = {}
tickets = []

class User(BaseModel):
    username: str
    department: str
    equipment: str

class Ticket(BaseModel):
    ticketname: str
    raisedby: str
    assignedto: str
    priority: str


app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"

app.frontend("/", directory=FRONTEND_DIST)

@app.post("/ticket/add/")
def add_ticket(ticket: Ticket):
    tickets.append(ticket)
    return "Success!!"

@app.get("/ticket/")
def get_all_tickets():
    return tickets

@app.post("/register")
def register_user(user: User):
    key = user.username + "_" + user.department
    db[key] = user.equipment
    return {key : user.equipment}

@app.get("/lookup/{username}/{department}")
def lookup_user(username: str, department: str):
    key = username + "_" + department
    if key in db:
        return db[key]
    else:
        return "User not found"