import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import SuccessPopup from "../SuccessPopup";
import "./index.css";

const EditAddress = () => {
  const { addressId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    address_details: "",
    city: "",
    state: "",
    pin_code: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch address
useEffect(() => {
  const fetchAddress = async () => {
    try {
      const res = await api.getAddressById(addressId);
      setFormData({
        address_details: res.data.address.address_details,
        city: res.data.address.city,
        state: res.data.address.state,
        pin_code: res.data.address.pin_code,
      });
    } catch (error) {
      console.error("Error fetching address:", error);
    }
  };
  fetchAddress();
}, [addressId]);

  // Handle change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.updateAddress(addressId, formData);
      setSuccessMessage("Address updated successfully!");
      setTimeout(() => navigate(-1), 2000); // go back
    } catch (error) {
      console.error("Error updating address:", error);
    }
  };

  return (
    <div className="edit-container">
      <h2>Edit Address</h2>
      <form onSubmit={handleSubmit} className="edit-form">
        <label>Address</label>
        <input
          type="text"
          name="address_details"
          value={formData.address_details}
          onChange={handleChange}
          required
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />

        <label>State</label>
        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <label>Pin Code</label>
        <input
          type="text"
          name="pin_code"
          value={formData.pin_code}
          onChange={handleChange}
          required
        />

        <button type="submit" className="save-btn">Save Changes</button>
        <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
      </form>

      <SuccessPopup message={successMessage} onClose={() => setSuccessMessage("")} />
    </div>
  );
};

export default EditAddress;
