from pymongo import MongoClient

MONGO_URL = "mongodb://localhost:27017"

client = MongoClient(MONGO_URL)
db = client["hcp_interaction_db"]

interaction_collection = db["interactions"]