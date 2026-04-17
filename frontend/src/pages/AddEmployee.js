import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddEmployee() {
  const navigate = useNavigate();
  const { id } = useParams(); // 👈 get id for edit

  const [form, setForm] = useState({
    full_name: "",
    job_title: "",
    country: "",
    salary: ""
  });

  // ✅ Fetch employee data if editing
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3000/employees/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setForm({
            full_name: data.full_name || "",
            job_title: data.job_title || "",
            country: data.country || "",
            salary: data.salary || ""
          });
        })
        .catch((err) => console.error(err));
    }
  }, [id]);

  // ✅ Handle submit (Create + Update)
  const handleSubmit = (e) => {
    e.preventDefault();

    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:3000/employees/${id}`
      : "http://localhost:3000/employees";

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ employee: form })
    })
      .then(() => {
        alert(id ? "Employee updated!" : "Employee added!");
        navigate("/");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>{id ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full Name"
          value={form.full_name}
          onChange={(e) =>
            setForm({ ...form, full_name: e.target.value })
          }
        />
        <br /><br />

        <input
          placeholder="Job Title"
          value={form.job_title}
          onChange={(e) =>
            setForm({ ...form, job_title: e.target.value })
          }
        />
        <br /><br />

        <input
          placeholder="Country"
          value={form.country}
          onChange={(e) =>
            setForm({ ...form, country: e.target.value })
          }
        />
        <br /><br />

        <input
          type="number"
          placeholder="Salary"
          value={form.salary}
          onChange={(e) =>
            setForm({ ...form, salary: e.target.value })
          }
        />
        <br /><br />

        <button type="submit">
          {id ? "Update Employee" : "Create Employee"}
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;