
import  { useState } from "react";

function BookingForm() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }

    if (!formData.date) {
      newErrors.date = "Please select appointment date";
    } else if (formData.date < new Date().toLocaleDateString("en-CA")) {
      newErrors.date = "Please select a future date";
    }

    if (!formData.time) {
      newErrors.time = "Please select appointment time";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      setSuccess("Appointment booked successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        date: "",
        time: ""
      });

    } else {
      setSuccess("");
    }
  };

  return (
    <div>
      <h2>Clinic Booking Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />
        <p>{errors.fullName}</p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p>{errors.email}</p>

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        <p>{errors.phone}</p>

        <label>Appointment Date:</label>

        <input
          type="date"
          name="date"
          min={new Date().toLocaleDateString("en-CA")}
          value={formData.date}
          onChange={handleChange}
        />
        <p>{errors.date}</p>

        <label>Appointment Time:</label>

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
        />
        <p>{errors.time}</p>

        <button type="submit">Book Appointment</button>

      </form>

      <h3>{success}</h3>

    </div>
  );
}

export default BookingForm;
