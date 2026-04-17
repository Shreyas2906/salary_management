import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddEmployee from "./pages/AddEmployee";
import SalaryInsights from "./pages/SalaryInsights";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Salary Management System</h1>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/edit/:id" element={<AddEmployee />} />
        <Route path="/insights" element={<SalaryInsights />} />
      </Routes>
    </div>
  );
}

export default App;