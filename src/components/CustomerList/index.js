import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import SuccessPopup from "../SuccessPopup";
import ConfirmPopup from "../ConfirmPopup";
import "./index.css";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("ASC");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const [successMessage, setSuccessMessage] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      const res = await api.getCustomers({ search, sortBy, sortOrder, page, limit });
      setCustomers(res.data.data);
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.totalRecords);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Handle delete
  const handleDelete = (id) => {
    setDeleteId(id);
    setConfirmMessage("Are you sure you want to delete this customer?");
  };

  const confirmDelete = async () => {
    try {
      await api.deleteCustomer(deleteId);
      setSuccessMessage("Customer deleted successfully!");
      setDeleteId(null);
      setConfirmMessage("");
      fetchCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  // Clear filters
  const handleClear = () => {
    setSearch("");
    setSortBy("id");
    setSortOrder("ASC");
    setPage(1);
    setLimit(5); 
    fetchCustomers();
  };

  return (
    <div className="list-container">
      <h2>Customer List</h2>

      {/* Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name, phone, city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="buttons-wrapper-container">
          <button className="search-btn" onClick={() => { setPage(1); fetchCustomers(); }}>
          Search
        </button>
        <button className="clear-btn" onClick={handleClear}>
          Clear         
        </button>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="id">ID</option>
          <option value="first_name">First Name</option>
          <option value="last_name">Last Name</option>
          <option value="phone_number">Phone Number</option>
        </select>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="ASC">Asc</option>
          <option value="DESC">Desc</option>
        </select>
        </div>
       
      </div>

      {/* Customer Table */}
      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Status of Addresses</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map((cust) => (
                <tr key={cust.id}>
                  <td>{cust.id}</td>
                  <td
                    className="link-cell"
                    onClick={() => navigate(`/customers/${cust.id}`)}
                  >
                    {cust.first_name}
                  </td>
                  <td
                    className="link-cell"
                    onClick={() => navigate(`/customers/${cust.id}`)}
                  >
                    {cust.last_name}
                  </td>
                  <td>{cust.phone_number}</td>
                  <td>Pending</td>
                  <td className="actions">
                    <button
                      className="edit-btn-list"
                      onClick={() => navigate(`/customers/${cust.id}/edit`)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(cust.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span className="pagenation-text">
          Page {page} of {totalPages} | Showing {(page - 1) * limit + 1}–
          {Math.min(page * limit, totalRecords)} of {totalRecords}
        </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
        <select value={limit} onChange={(e) => setLimit(parseInt(e.target.value))}>
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>

      {/* Popups */}
      <SuccessPopup message={successMessage} onClose={() => setSuccessMessage("")} />
      <ConfirmPopup
        message={confirmMessage}
        onConfirm={confirmDelete}
        onCancel={() => setConfirmMessage("")}
      />
    </div>
  );
};

export default CustomerList;
