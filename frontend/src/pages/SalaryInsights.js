import { useEffect, useState } from "react";

function SalaryInsights() {
  const [country, setCountry] = useState("India");
  const [jobTitle, setJobTitle] = useState("Engineer");

  const [countryData, setCountryData] = useState(null);
  const [jobData, setJobData] = useState(null);

  // Fetch country insights
  useEffect(() => {
    fetch(`http://localhost:3000/insights/country?country=${country}`)
      .then((res) => res.json())
      .then((data) => setCountryData(data))
      .catch((err) => console.error(err));
  }, [country]);

  // Fetch job title insights
  useEffect(() => {
    fetch(
      `http://localhost:3000/insights/job_title?country=${country}&job_title=${jobTitle}`
    )
      .then((res) => res.json())
      .then((data) => setJobData(data))
      .catch((err) => console.error(err));
  }, [country, jobTitle]);

  return (
  <div className="container">
    <h2 className="title">Salary Insights</h2>

    {/* Filters */}
    <div className="card">
      <div className="row">
        <div>
          <label>Country</label>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
          </select>
        </div>

        <div>
          <label>Job Title</label>
          <select
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          >
            <option>Engineer</option>
            <option>Manager</option>
            <option>HR</option>
          </select>
        </div>
      </div>
    </div>

    {/* Country Stats */}
    {countryData && (
      <div className="card">
        <h3>Country Stats</h3>
        <div className="grid">
          <div>Min Salary: <strong>{countryData.min_salary}</strong></div>
          <div>Max Salary: <strong>{countryData.max_salary}</strong></div>
          <div>Avg Salary: <strong>{Math.round(countryData.avg_salary)}</strong></div>
          <div>Total Employees: <strong>{countryData.total_employees}</strong></div>
        </div>
      </div>
    )}

    {/* Job Stats */}
    {jobData && (
      <div className="card">
        <h3>Job Title Stats</h3>
        <p>
          Average Salary: <strong>{Math.round(jobData.avg_salary)}</strong>
        </p>
      </div>
    )}
  </div>
);
}

export default SalaryInsights;