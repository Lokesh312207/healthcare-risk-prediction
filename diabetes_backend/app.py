from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import joblib
import numpy as np
import traceback

app = Flask(__name__)
CORS(app)

# =========================
# MONGODB CONNECTION
# =========================
# =========================
# MONGODB CONNECTION
# =========================
from pymongo import MongoClient

client = MongoClient(
    "mongodb+srv://lokeshsomapalli_db_user:Health123@cluster0.2q8sskt.mongodb.net/healthdb?retryWrites=true&w=majority"
)

db = client.healthdb

try:
    client.admin.command("ping")
    print("MongoDB Connected Successfully")
except Exception as e:
    print("MongoDB Connection Error:", e)
# =========================
# LOAD MODEL
# =========================

model = joblib.load("diabetes_model2.pkl")

print("Model Loaded Successfully")

try:
    print("Expected Features:", model.n_features_in_)
except:
    print("Cannot determine feature count")

# =========================
# HOME
# =========================

@app.route("/")
def home():
    return "Backend Running Successfully"

# =========================
# PREDICT
# =========================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        print("Received Data:", data)

        bmi = float(data["bmi"])
        bp = int(data["bp"])
        cholesterol = int(data["cholesterol"])
        activity = int(data["activity"])
        age = int(data["age"])

        arr = np.array([[
            bmi,
            bp,
            cholesterol,
            activity,
            age
        ]])

        print("Input Array:", arr)

        result = model.predict(arr)[0]

        prob = model.predict_proba(arr)[0][1]

        probability = round(prob * 100, 2)

        if probability >= 70:
            message = "Critical Risk"
        elif probability >= 50:
            message = "High Risk"
        elif probability >= 30:
            message = "Moderate Risk"
        else:
            message = "Low Risk"

        # SAVE TO MONGODB

        db.predictions.insert_one({
            "bmi": bmi,
            "bp": bp,
            "cholesterol": cholesterol,
            "activity": activity,
            "age": age,
            "probability": probability,
            "message": message
        })

        print("Saved To MongoDB")

        return jsonify({
            "prediction": int(result),
            "probability": probability,
            "message": message
        })

    except Exception as e:

        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 400

# =========================
# HISTORY
# =========================

@app.route("/history", methods=["GET"])
def history():

    try:

        records = list(
            db.predictions.find(
                {},
                {"_id": 0}
            )
        )

        return jsonify(records)

    except Exception as e:

        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 400
# =========================
# HISTORY
# =========================

# =========================
# REGISTER
# =========================

@app.route("/register", methods=["POST"])
def register():

    try:

        data = request.get_json()

        name = data["name"]
        email = data["email"]
        password = data["password"]

        existing_user = db.users.find_one({
            "email": email
        })

        if existing_user:

            return jsonify({
                "message": "User already exists"
            }), 400

        db.users.insert_one({
            "name": name,
            "email": email,
            "password": password
        })

        return jsonify({
            "message": "Registration Successful"
        })
    except Exception as e:

        import traceback

        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 400
            
# =========================
# LOGIN
# =========================

@app.route("/login", methods=["POST"])
def login():

    try:

        data = request.get_json()

        email = data["email"]
        password = data["password"]

        user = db.users.find_one({
            "email": email,
            "password": password
        })

        if not user:

            return jsonify({
                "message": "Invalid Email or Password"
            }), 401

        return jsonify({
            "message": "Login Successful",
            "name": user["name"],
            "email": user["email"]
        })

    except Exception as e:

        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 400

@app.route("/add-patient", methods=["POST"])
def add_patient():

    try:

        data = request.get_json()

        db.patients.insert_one({

            "name": data["name"],
            "age": data["age"],
            "gender": data["gender"],
            "phone": data["phone"], 
            "bmi": data["bmi"],
            "bp": data["bp"],
            "cholesterol": data["cholesterol"],
            "activity": data["activity"]

        })

        return jsonify({

            "message": "Patient Added Successfully"

        })

    except Exception as e:

        return jsonify({

            "error": str(e)

        }), 400
    
@app.route("/patients", methods=["GET"])
def get_patients():

    try:

        patients = []

        for patient in db.patients.find():

          patients.append({

                "_id": str(patient["_id"]),

                "name": patient.get("name", ""),
                "age": patient.get("age", ""),
                "gender": patient.get("gender", ""),
                "phone": patient.get("phone", ""),
                "bmi": patient.get("bmi", ""),

                "bp": patient.get("bp", ""),
                "cholesterol": patient.get("cholesterol", ""),
                "activity": patient.get("activity", "")
            }) 
        return jsonify(patients)

    except Exception as e:

        traceback.print_exc()

        return jsonify({

            "error": str(e)

        }), 400

    
@app.route("/delete-patient/<id>", methods=["DELETE"])
def delete_patient(id):

    try:

        db.patients.delete_one({

            "_id": ObjectId(id)

        })

        return jsonify({

            "message": "Patient Deleted"

        })

    except Exception as e:

        traceback.print_exc()

        return jsonify({

            "error": str(e)

        }), 400
# =========================
# GET ALL PATIENTS
# =========================

# =========================
# UPDATE PATIENT
# =========================

@app.route("/update-patient/<id>", methods=["PUT"])
def update_patient(id):

    try:

        data = request.get_json()

        db.patients.update_one(
            {
                "_id": ObjectId(id)
            },
            {
                "$set": {

                    "name": data["name"],
                    "age": data["age"],
                    "gender": data["gender"],
                    "phone": data["phone"],
                    "bmi": data["bmi"],
                                        
                    "bp": data["bp"],
                    "cholesterol": data["cholesterol"],
                    "activity": data["activity"]
    
                }
            }
        )

        return jsonify({
            "message": "Patient Updated Successfully"
        })

    except Exception as e:

        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 400
# =========================
# RUN
# =========================
@app.route(
    "/book-appointment",
    methods=["POST"]
)
def book_appointment():

    try:

        data = request.get_json()
    

        db.appointments.insert_one({

            "patient":
            data["patient"],

            "phone":
            data["phone"],

            "doctor":
            data["doctor"],

            "date":
            data["date"],

            "status":
            "Booked"

        })

        return jsonify({

            "message":
            "Appointment Booked Successfully"

        })

    except Exception as e:

        return jsonify({

            "error":
            str(e)

        }), 400


@app.route(
    "/appointments",
    methods=["GET"]
)
def get_appointments():

    try:

        appointments = []

        for item in db.appointments.find():

            appointments.append({

                    "_id":
                    str(item["_id"]),

                    "patient":
                    item.get("patient", ""),

                    "phone":
                    item.get("phone", ""),

                    "doctor":
                    item.get("doctor", ""),

                    "date":
                    item.get("date", ""),

                    "status":
                    item.get("status", "Booked")

                })

        return jsonify(
            appointments
        )

    except Exception as e:

      traceback.print_exc()

    return jsonify({

        "error": str(e)

    }), 400
if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )