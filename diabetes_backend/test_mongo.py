from pymongo import MongoClient

uri = "mongodb+srv://lokeshsomapalli_db_user:Health123@cluster0.2q8sskt.mongodb.net/healthdb?retryWrites=true&w=majority"

client = MongoClient(uri)

db = client.healthdb

db.predictions.insert_one({

    "test": "working"
})

print("MongoDB Insert Success")