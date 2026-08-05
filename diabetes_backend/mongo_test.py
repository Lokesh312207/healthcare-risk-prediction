from pymongo import MongoClient

client = MongoClient(
    "mongodb+srv://lokeshsomapalli_db_user:Health123@cluster0.2q8sskt.mongodb.net/healthdb?retryWrites=true&w=majority"
)

client.admin.command("ping")

print("Connected Successfully")