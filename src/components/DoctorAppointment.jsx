import React from "react";

import {

  FaUserMd,
  FaClock,
  FaCalendarCheck

} from "react-icons/fa";

import "../styles/DoctorAppointment.css";

const doctors = [

  {

    id:1,

    name:"Dr. John Smith",

    specialization:
    "Cardiologist",

    experience:"12 Years",

    time:"10:00 AM - 1:00 PM",

    image:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop"
  },

  {

    id:2,

    name:"Dr. Sarah Johnson",

    specialization:
    "Diabetologist",

    experience:"9 Years",

    time:"2:00 PM - 6:00 PM",

    image:
    "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1200&auto=format&fit=crop"
  },

  {

    id:3,

    name:"Dr. Michael Lee",

    specialization:
    "Neurologist",

    experience:"15 Years",

    time:"9:00 AM - 12:00 PM",

    image:
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop"
  }

];

function DoctorAppointment() {

  return (

    <div className="doctor-page">

      <h1 className="doctor-title">

        Book Doctor Appointment

      </h1>

      <div className="doctor-grid">

        {

          doctors.map((doctor)=>(

            <div
              className="doctor-card"
              key={doctor.id}
            >

              {/* IMAGE */}

              <img
                src={doctor.image}
                alt={doctor.name}
              />

              {/* CONTENT */}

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

                <div className="doctor-time">

                  <FaClock />

                  {
                    doctor.time
                  }

                </div>

                <button>

                  <FaCalendarCheck />

                  Book Appointment

                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default DoctorAppointment;