import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";
import CustomerDetails from "./components/CustomerDetails";
import EditCustomer from "./components/EditCustomer";
import EditAddress from "./components/EditAddress";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerForm/>}/>
        <Route path="/customers" element={<CustomerList/>}/>
        <Route path="/customers/:id" element={<CustomerDetails />} />
        <Route path="/customers/:id/edit" element={<EditCustomer />} />
        <Route path="/addresses/:addressId/edit" element={<EditAddress />} />
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
