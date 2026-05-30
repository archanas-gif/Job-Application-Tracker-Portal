import { useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");

  const addJob = () => {
    if (!company || !position) {
      alert("Please fill all fields");
      return;
    }

    const newJob = {
      company,
      position,
      status,
    };

    setJobs([...jobs, newJob]);

    setCompany("");
    setPosition("");
    setStatus("Applied");
  };

  const total = jobs.length;
  const applied = jobs.filter((job) => job.status === "Applied").length;
  const interview = jobs.filter((job) => job.status === "Interview").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;
  const other = jobs.filter((job) => job.status === "Other").length;

  return (
    <div className="container">
      <h1>📋 Job Application Tracker</h1>

      <div className="form-card">
        <h2>Add New Application</h2>

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Other</option>
        </select>

        <button onClick={addJob}>Add Job</button>
      </div>

      <div className="dashboard">
        <div className="card">
          <h3>Total</h3>
          <h2>{total}</h2>
        </div>

        <div className="card">
          <h3>Applied</h3>
          <h2>{applied}</h2>
        </div>

        <div className="card">
          <h3>Interview</h3>
          <h2>{interview}</h2>
        </div>

        <div className="card">
          <h3>Other</h3>
          <h2>{other}</h2>
        </div>

        <div className="card">
          <h3>Rejected</h3>
          <h2>{rejected}</h2>
        </div>
      </div>

      <h2>Applications List</h2>

      {jobs.length === 0 ? (
        <p>No applications added.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Position</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job, index) => (
              <tr key={index}>
                <td>{job.company}</td>
                <td>{job.position}</td>
                <td>{job.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;