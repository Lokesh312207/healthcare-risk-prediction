import React, { useState, useEffect } from "react";
import "../styles/PatientManagement.css";
import { saveAs } from "file-saver";

function PatientManagement() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [bmi, setBmi] = useState("");
  const [bp, setBp] = useState("");
  const [cholesterol, setCholesterol] = useState("");
  const [activity, setActivity] = useState("");

  const [patients, setPatients] = useState([]);
  const [editId, setEditId] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPatients =
  patients.filter(
    (patient) =>

      patient.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )

      ||

      patient.phone
        .includes(
          searchTerm
        )

      ||

      patient.gender
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
  );

  // =========================
  // FETCH PATIENTS
  // =========================

  const fetchPatients = async () => {

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/patients"
      );

      const data = await response.json();

      if (Array.isArray(data)) {
        setPatients(data);
      } else {
        setPatients([]);
      }

    } catch (error) {

      console.log(error);

      setPatients([]);
    }
  };

  // =========================
  // LOAD PATIENTS
  // =========================

  useEffect(() => {

    fetchPatients();

  }, []);

  // =========================
  // ADD / UPDATE PATIENT
  // =========================

  const addPatient = async (e) => {

    e.preventDefault();

    try {

      const url = editId
        ? `http://127.0.0.1:5000/update-patient/${editId}`
        : "http://127.0.0.1:5000/add-patient";

      const method =
        editId ? "PUT" : "POST";

      const response = await fetch(
        url,
        {
          method: method,

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            name,
            age,
            gender,
            phone,
            bmi,
            bp,
            cholesterol,
            activity
          })
        }
      );

      const data =
        await response.json();

      alert(data.message);

      setEditId(null);

      setName("");
      setAge("");
      setGender("");
      setPhone("");
      setBmi("");

      fetchPatients();

    } catch (error) {

      console.log(error);

      alert("Operation Failed");
    }
  };

  // =========================
  // DELETE PATIENT
  // =========================

  const deletePatient = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this patient?"
      );

    if (!confirmDelete) return;

    try {

      const response = await fetch(
        `http://127.0.0.1:5000/delete-patient/${id}`,
        {
          method: "DELETE"
        }
      );

      const data =
        await response.json();

      alert(data.message);

      fetchPatients();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");
    }
  };

  // =========================
  // EDIT PATIENT
  // =========================

  const editPatient = (patient) => {

    setEditId(patient._id);

    setName(patient.name);
    setAge(patient.age);
    setGender(patient.gender);
    setPhone(patient.phone);
    setBmi(patient.bmi);
  };
   const exportPatients = () => {

      const csvRows = [];

      csvRows.push(
        [
          "Name",
          "Age",
          "Gender",
          "Phone",
          "BMI",
          "BP",
          "Cholesterol",
          "Activity"
        ].join(",")
      );

      patients.forEach((patient) => {

        csvRows.push(
          [
            patient.name,
            patient.age,
            patient.gender,
            patient.phone,
            patient.bmi,
            patient.bp,
            patient.cholesterol,
            patient.activity
          ].join(",")
        );

      });

      const csvData =
        csvRows.join("\n");

      const blob =
        new Blob(
          [csvData],
          {
            type:
            "text/csv;charset=utf-8;"
          }
        );

      saveAs(
        blob,
        "patients.csv"
      );
    };
  const predictPatient = async (patient) => {

  try {

    const response = await fetch(
      "http://127.0.0.1:5000/predict",
      {
        method: "POST",

        headers: {
          "Content-Type":
          "application/json"
        },

        body: JSON.stringify({

          bmi: patient.bmi,

          bp: patient.bp,

          cholesterol:
            patient.cholesterol,

          activity:
            patient.activity,

          age: patient.age

        })
      }
    );

    const data =
      await response.json();

    alert(
      `Risk Level: ${data.message}

Probability:
${data.probability}%`
    );

  } catch (error) {

    console.log(error);

    alert(
      "Prediction Failed"
    );
  }
};

  return (

    <div className="patient-container">

      <h1 className="patient-title">
        Patient Management
      </h1>

      <button
        className="patient-btn"
        onClick={() =>
          window.location.href =
          "/dashboard"
        }
      >
        Go To Dashboard
      </button>

      <form
        className="patient-form"
        onSubmit={addPatient}
      >

        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) =>
            setAge(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Gender"
          value={gender}
          onChange={(e) =>
            setGender(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="BMI"
          value={bmi}
          onChange={(e) =>
            setBmi(e.target.value)
          }
          required
        />
    <input
      type="number"
      placeholder="Blood Pressure"
      value={bp}
      onChange={(e)=>setBp(e.target.value)}
      required
    />

  <input
    type="number"
    placeholder="Cholesterol"
    value={cholesterol}
    onChange={(e)=>setCholesterol(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Activity"
    value={activity}
    onChange={(e)=>setActivity(e.target.value)}
    required
  />

        <button
          type="submit"
          className="patient-btn"
        >
          {editId
            ? "Update Patient"
            : "Add Patient"}
        </button>

      </form>

      <h2 className="patient-records-title">
        Patient Records
      </h2>
      <button

          className="patient-btn"

          onClick={exportPatients}

        >

          Export Patients

      </button>
      <input
          type="text"
          placeholder="🔍 Search Patient..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="search-input"
        />

      <table className="patient-table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>BMI</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

           {filteredPatients.length > 0 ? (

            filteredPatients.map((patient, index) => (

              <tr
                key={
                  patient._id || index
                }
              >

                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.phone}</td>
                <td>{patient.bmi}</td>

                <td>

                    <button
                      onClick={() => editPatient(patient)}
                      className="patient-btn"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deletePatient(patient._id)
                      }
                      className="patient-btn"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() =>
                        predictPatient(patient)
                      }
                      className="patient-btn"
                    >
                      Predict
                    </button>

                  </td>
              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="6">

                No Patients Found

              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default PatientManagement;