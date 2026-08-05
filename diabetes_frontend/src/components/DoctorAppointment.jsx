import React, {  useState,  useEffect} from "react";

import {
  FaUserMd,
  FaClock,
  FaCalendarCheck
} from "react-icons/fa";

import "../styles/DoctorAppointment.css";

const doctors = [

  {
    id: 1,
    name: "Dr. John Smith",
    specialization: "Cardiologist",
    experience: "12 Years",
    time: "10:00 AM - 1:00 PM",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 2,
    name: "Dr. Sarah Johnson",
    specialization: "Diabetologist",
    experience: "9 Years",
    time: "2:00 PM - 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 3,
    name: "Dr. Michael Lee",
    specialization: "Neurologist",
    experience: "15 Years",
    time: "9:00 AM - 12:00 PM",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop"
  }

];

function DoctorAppointment() {

  const [appointmentDate,
    setAppointmentDate] =
    useState("");
  
  const [appointments,
    setAppointments] =
    useState([]);

  const [patientName,
    setPatientName] =
    useState("");

  const [phone,
    setPhone] =
    useState("");
  const handleBook =
    async (doctorName) => {

      if (
        !patientName ||
        !phone ||
        !appointmentDate
      ) {

        alert(
          "Please fill Patient Name, Phone Number and Appointment Date."
        );

        return;
      }

      try {

        const response =
          await fetch(
            "http://127.0.0.1:5000/book-appointment",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

             body: JSON.stringify({

              patient:
              patientName,

              phone:
              phone,

              doctor:
              doctorName,

              date:
              appointmentDate

            })
            }
          );

        const data =
          await response.json();

        alert(
          data.message
        );

        fetchAppointments();

      } catch (error) {

        console.log(error);

        alert(
          "Appointment Booking Failed"
        );
      }
    };
      const fetchAppointments =
      async () => {

        try {
          console.log({

            patient: patientName,

            phone: phone,

            doctor: doctorName,

            date: appointmentDate

          });

          const response =
            await fetch(
              "http://127.0.0.1:5000/appointments"
            );

          const data =
            await response.json();

          console.log("Appointments Received:", data);

          setAppointments(data);

        } catch (error) {

          console.log(error);

        }

      };

    useEffect(() => {

      fetchAppointments();

    }, []);
  return (

    <div className="doctor-page">

      <h1 className="doctor-title">

        Book Doctor Appointment

      </h1>

      <div className="appointment-form">

        <div className="form-group">

          <label>Patient Name</label>

          <input
            type="text"
            placeholder="Enter Patient Name"
            value={patientName}
            onChange={(e)=>setPatientName(e.target.value)}
          />

        </div>

        <div className="form-group">

          <label>Phone Number</label>

          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          />

        </div>

        <div className="form-group">

          <label>Select Appointment Date</label>

          <input
            type="date"
            value={appointmentDate}
            onChange={(e)=>setAppointmentDate(e.target.value)}
          />

        </div>

      </div>
      <div className="doctor-grid">

        {

          doctors.map((doctor) => (

            <div
              className="doctor-card"
              key={doctor.id}
            >

              <img
                src={doctor.image}
                alt={doctor.name}
              />

              <div className="doctor-content">

                <h2>

                  <FaUserMd />

                  {doctor.name}

                </h2>

                <p>

                  {
                    doctor.specialization
                  }

                </p>

                <span>

                  Experience:

                  {
                    doctor.experience
                  }

                </span>

                <div
                  className="doctor-time"
                >

                  <FaClock />

                  {
                    doctor.time
                  }

                </div>

                <button

                  onClick={() =>
                    handleBook(
                      doctor.name
                    )
                  }

                >

                  <FaCalendarCheck />

                  Book Appointment

                </button>

              </div>

            </div>

          ))

        }

      </div>
      <div className="appointment-history">

          <h2>
            Appointment History
          </h2>
      <p style={{color:"white"}}>

      Appointments Count :

      {appointments.length}

      </p>
          <table>

            <thead>

              <tr>

                <th>Patient</th>

                <th>Phone</th>

                <th>Doctor</th>

                <th>Date</th>

                <th>Status</th>

                

              </tr>

            </thead>

              <tbody>

              {

              appointments.length > 0 ?

              appointments.map((item)=>(

              <tr key={item._id}>

              <td>{item.patient}</td>

              <td>{item.phone}</td>

              <td>{item.doctor}</td>

              <td>{item.date}</td>

              <td>{item.status}</td>

              </tr>

              ))

              :

              <tr>

              <td colSpan="5">

              No Appointments Found

              </td>

              </tr>

              }

              </tbody>
          </table>

        </div>
    </div>

  );
}

export default DoctorAppointment;