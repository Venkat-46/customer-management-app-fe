import React, { useState } from "react";
import api from '../services/api'
import SuccessPopup from "../SuccessPopup";
import "./index.css";

const CustomerForm = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    address_details: "",
    city: "",
    state: "",
    pin_code: ""
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate form fields
  const validate = () => {
    let newErrors = {};
    if (!formData.first_name) newErrors.first_name = "First name is required";
    if (!formData.last_name) newErrors.last_name = "Last name is required";
    if (!formData.phone_number) {
      newErrors.phone_number = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Phone number must be 10 digits";
    }
    if (!formData.address_details) newErrors.address_details = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.pin_code) {
      newErrors.pin_code = "Pin code is required";
    } else if (!/^[0-9]{6}$/.test(formData.pin_code)) {
      newErrors.pin_code = "Pin code must be 6 digits";
    }
    return newErrors;
  };

  // Handle form submit
   const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      await api.createCustomer(formData);   // <-- centralized api call
      setSuccessMessage("Customer created successfully!");
      setFormData({
        first_name: "",
        last_name: "",
        phone_number: "",
        address_details: "",
        city: "",
        state: "",
        pin_code: ""
      });
    } catch (error) {
      setSuccessMessage("Failed to create customer.");
    }
  };


  return (
    <div className="main-form-container">
        <div className="form-container">
      <h2>Create New Customer</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>First Name</label>
          <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} />
          {errors.first_name && <span className="error">{errors.first_name}</span>}
        </div>

        <div className="form-row">
          <label>Last Name</label>
          <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} />
          {errors.last_name && <span className="error">{errors.last_name}</span>}
        </div>

        <div className="form-row">
          <label>Phone Number</label>
          <input type="text" name="phone_number" value={formData.phone_number} onChange={handleChange} />
          {errors.phone_number && <span className="error">{errors.phone_number}</span>}
        </div>

        <div className="form-row">
          <label>Address</label>
          <input type="text" name="address_details" value={formData.address_details} onChange={handleChange} />
          {errors.address_details && <span className="error">{errors.address_details}</span>}
        </div>

        <div className="form-row">
          <label>City</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} />
          {errors.city && <span className="error">{errors.city}</span>}
        </div>

        <div className="form-row">
          <label>State</label>
          <input type="text" name="state" value={formData.state} onChange={handleChange} />
          {errors.state && <span className="error">{errors.state}</span>}
        </div>

        <div className="form-row">
          <label>Pin Code</label>
          <input type="text" name="pin_code" value={formData.pin_code} onChange={handleChange} />
          {errors.pin_code && <span className="error">{errors.pin_code}</span>}
        </div>

        <button type="submit">Create Customer</button>
      </form>

      <SuccessPopup message={successMessage} onClose={() => setSuccessMessage("")} />
    </div>
    </div>
    
  );
};

export default CustomerForm;
