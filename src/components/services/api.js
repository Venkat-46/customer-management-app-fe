import axios from "axios";

// Base Axios instance
const apiClient = axios.create({
  baseURL: "http://localhost:5000/", 
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor for requests (optional: add auth token here)
apiClient.interceptors.request.use(
  (config) => {
    // Example: if you add JWT later
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor for responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API functions
const api = {
  // Customers
  getCustomers: (params) => apiClient.get("/customers", { params }),
  getCustomerById: (id) => apiClient.get(`/customers/${id}`),
  createCustomer: (data) => apiClient.post("/customers", data),
  updateCustomer: (id, data) => apiClient.put(`/customers/${id}`, data),
  deleteCustomer: (id) => apiClient.delete(`/customers/${id}`),

  // Addresses
  getAddressesByCustomer: (id) => apiClient.get(`/customers/${id}/addresses`),
  addAddress: (id, data) => apiClient.post(`/customers/${id}/addresses`, data),
  updateAddress: (addressId, data) => apiClient.put(`/addresses/${addressId}`, data),
  deleteAddress: (addressId) => apiClient.delete(`/addresses/${addressId}`),
  getAddressById:(addressId)=> apiClient.get(`/addresses/${addressId}`),
};

export default api;
