import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./index.css";

const CustomerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);

  // Fetch customer + addresses
  const fetchCustomerDetails = async () => {
    try {
      const res = await api.getCustomerById(id);
      setCustomer(res.data.data);
      setAddresses(res.data.data.addresses || []);
    } catch (error) {
      console.error("Error fetching customer details:", error);
    }
  };

  useEffect(() => {
    fetchCustomerDetails();
  }, [id]);

  if (!customer) {
    return <div className="details-container"><p>Loading...</p></div>;
  }

  return (
    <div className="customer-details-main-container">
        <div className="details-container">
      <h2>Customer Details</h2>

      {/* Customer Info */}
      <div className="customer-card">
        <h3>{customer.first_name} {customer.last_name}</h3>
        <p><strong>ID:</strong> {customer.id}</p>
        <p><strong>Phone:</strong> {customer.phone_number}</p>

        <button 
          className="edit-btn" 
          onClick={() => navigate(`/customers/${customer.id}/edit`)}
        >
          Edit Customer
        </button>
      </div>

      {/* Address List */}
      <div className="address-section">
        <div className="address-header">
          <h3>Addresses :</h3>
          <button 
            className="add-btn" 
            onClick={() => navigate(`/customers/${customer.id}/add-address`)}
          >
            + Add Address
          </button>
        </div>
        {addresses.length > 0 ? (
          <div className="address-list">
            {addresses.map((addr) => (
              <div key={addr.id} className="address-card">
                <p><strong>Address:</strong> {addr.address_details}</p>
                <p><strong>City:</strong> {addr.city}</p>
                <p><strong>State:</strong> {addr.state}</p>
                <p><strong>Pin Code:</strong> {addr.pin_code}</p>
                <button 
                  className="edit-btn"
                  onClick={() => navigate(`/addresses/${addr.id}/edit`)}
                >
                  Edit Address
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No addresses found for this customer.</p>
        )}
      </div>

      {/* Mark as Only One Address */}
      {addresses.length === 1 && (
        <button className="onlyone-btn">
          Mark as Only One Address
        </button>
      )}
    </div>
    </div>
    
  );
};

export default CustomerDetails;
