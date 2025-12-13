import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profarma.css";

const Profarma = () => {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    company_name: "",
    role: "",
    in_hand: "",
    ctc: "",
    skills: "",
  });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


//   const API = "http://localhost:5000"; // your backend URL
  const API = "https://proforma-ivory.vercel.app"; // your backend URL

  // Fetch all companies
const fetchCompanies = async () => {
  try {
    const res = await axios.get(`${API}/data`);
    setCompanies(res.data || []);
  } catch (err) {
    setError("No data to display");
    setCompanies([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Add or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API}/data/${editId}`, formData);
      } else {
        await axios.post(`${API}/add`, formData);
      }
      setFormData({
        company_name: "",
        role: "",
        in_hand: "",
        ctc: "",
        skills: "",
      });
      setEditId(null);
      fetchCompanies();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit mode
  const handleEdit = (company) => {
    setEditId(company._id);
    setFormData(company);
  };

  // Delete record
  const handleDelete = async (id) => {
    await axios.delete(`${API}/data/${id}`);
    fetchCompanies();
  };
   if (loading) {
  return <p className="status-text">Loading...</p>;
}

if (!loading && (error || companies.length === 0)) {
  return <p className="status-text">No data to display</p>;
}

  return (
    <div className="container">
      <h1>📊 Companies Dashboard</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company Name"
          value={formData.company_name}
          onChange={(e) =>
            setFormData({ ...formData, company_name: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Role"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        />
        <input
          type="number"
          placeholder="In-hand Salary"
          value={formData.in_hand}
          onChange={(e) =>
            setFormData({ ...formData, in_hand: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="CTC"
          value={formData.ctc}
          onChange={(e) => setFormData({ ...formData, ctc: e.target.value })}
        />
        <input
          type="text"
          placeholder="Skills"
          value={formData.skills}
          onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
        />
        <button type="submit">{editId ? "Update" : "Add"} Company</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Company</th>
            <th>Role</th>
            <th>In-hand</th>
            <th>CTC</th>
            <th>Skills</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c, index) => (
            <tr key={c._id}>
              <td>{index + 1}</td>
              <td>{c.company_name}</td>
              <td>{c.role}</td>
              <td>₹{c.in_hand?.toLocaleString()}</td>
              <td>₹{c.ctc?.toLocaleString()}</td>
              <td>{c.skills}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(c)}>
                  Edit
                </button>
                <button className="delete" onClick={() => handleDelete(c._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Profarma;
