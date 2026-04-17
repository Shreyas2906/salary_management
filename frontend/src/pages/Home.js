import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(0);

  const navigate = useNavigate();

  // 🎨 Styles
  const editBtn = {
    backgroundColor: "#cce5ff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  };

  const deleteBtn = {
    backgroundColor: "#f8d7da",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  };

  const pageBtn = {
    backgroundColor: "#e2e3ff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "5px"
  };

  const fetchEmployees = () => {
    fetch(`http://localhost:3000/employees?page=${page}&per_page=${perPage}`)
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data.data);
        setTotal(data.total);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchEmployees();
  }, [page, perPage]);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    fetch(`http://localhost:3000/employees/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        fetchEmployees();
      })
      .catch((err) => console.error(err));
  };

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="container mt-4" style={{ maxWidth: "900px" }}>
      <h2>Employee List</h2>

      {/* Responsive Table */}
      <div style={{ overflowX: "auto" }}>
        <table
          className="table table-hover"
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            minWidth: "600px"
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Job Title</th>
              <th>Country</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.full_name}</td>
                <td>{emp.job_title}</td>
                <td>{emp.country}</td>
                <td>{emp.salary}</td>
                <td style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                  <button
                    style={editBtn}
                    onClick={() => navigate(`/edit/${emp.id}`)}
                  >
                    Edit
                  </button>

                  <button
                    style={deleteBtn}
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "15px" }}>
        <button
          style={pageBtn}
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

        <button
          style={pageBtn}
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

        <div style={{ marginTop: "10px" }}>
          <label style={{ marginRight: "5px" }}>Per Page:</label>
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Home;