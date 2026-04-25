from fastapi import APIRouter
from app.database import interaction_collection
from app.schemas import InteractionCreate
from bson import ObjectId

router = APIRouter()


def serialize_doc(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


@router.post("/")
def create_interaction(data: InteractionCreate):
    result = interaction_collection.insert_one(data.dict())

    return {
        "message": "Interaction saved successfully",
        "id": str(result.inserted_id)
    }


@router.get("/")
def get_interactions():
    interactions = []

    for item in interaction_collection.find():
        interactions.append(serialize_doc(item))

    return interactions


@router.get("/{interaction_id}")
def get_single_interaction(interaction_id: str):
    interaction = interaction_collection.find_one(
        {"_id": ObjectId(interaction_id)}
    )
    if interaction:
        return serialize_doc(interaction)

    return {
        "message": "Interaction not found"
    }


@router.delete("/{interaction_id}")
def delete_interaction(interaction_id: str):
    interaction_collection.delete_one(
        {"_id": ObjectId(interaction_id)}
    )

    return {
        "message": "Interaction deleted successfully"
    }