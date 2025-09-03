import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import SuccessPopup from "../SuccessPopup";
import "./index.css";

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch customer
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await api.getCustomerById(id);
        setFormData({
          first_name: res.data.data.first_name,
          last_name: res.data.data.last_name,
          phone_number: res.data.data.phone_number,
        });
      } catch (error) {
        console.error("Error fetching customer:", error);
      }
    };
    fetchCustomer();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.updateCustomer(id, formData);
      setSuccessMessage("Customer updated successfully!");
      setTimeout(() => navigate(`/customers/${id}`), 2000);
    } catch (error) {
      console.error("Error updating customer:", error);
    }
  };

  return (
    <div className="edit-container">
      <h2>Edit Customer</h2>
      <form onSubmit={handleSubmit} className="edit-form">
        <label>First Name</label>
        <input
          type="text"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
          required
        />

        <button type="submit" className="save-btn">Save Changes</button>
        <button type="button" className="cancel-btn" onClick={() => navigate(`/customers/${id}`)}>Cancel</button>
      </form>

      <SuccessPopup message={successMessage} onClose={() => setSuccessMessage("")} />
    </div>
  );
};

export default EditCustomer;
