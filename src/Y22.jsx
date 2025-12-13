import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./Y22.css";

const Y22 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // controls
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("ALL");
  const [sortCpi, setSortCpi] = useState(""); // asc | desc
  const [error, setError] = useState("");


useEffect(() => {
  const fetchData = async () => {
    try {
      const API = "https://proforma-ivory.vercel.app";
      const res = await axios.get(`${API}/api/placements/y22`);
      setData(res.data?.data || []);
    } catch (err) {
      setError("No data to display");
      setData([]);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);


  // get unique branches
  const branches = useMemo(() => {
    const set = new Set(data.map(d => d.Branch).filter(Boolean));
    return ["ALL", ...Array.from(set)];
  }, [data]);

  // filter + search + sort
  const filteredData = useMemo(() => {
    let result = [...data];

    // search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(d =>
        d.Name.toLowerCase().includes(q) ||
        d["Roll No"].toLowerCase().includes(q) ||
        d.Company.toLowerCase().includes(q)
      );
    }

    // branch filter
    if (branch !== "ALL") {
      result = result.filter(d => d.Branch === branch);
    }

    // sort by CPI
    if (sortCpi) {
      result.sort((a, b) => {
        const cpiA = parseFloat(a.CPI_after_6th_sem) || -1;
        const cpiB = parseFloat(b.CPI_after_6th_sem) || -1;
        return sortCpi === "asc" ? cpiA - cpiB : cpiB - cpiA;
      });
    }

    return result;
  }, [data, search, branch, sortCpi]);

  if (loading) return <p className="status-text">Loading...</p>;
  if (!loading && (error || data.length === 0)) {
  return <p className="status-text">No data to display</p>;
}


  return (
    <div className="table-wrapper">
      <h2>Placements Y22</h2>

      {/* ---------- CONTROLS ---------- */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search name / roll / company"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={branch} onChange={(e) => setBranch(e.target.value)}>
          {branches.map(b => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <select value={sortCpi} onChange={(e) => setSortCpi(e.target.value)}>
          <option value="">Sort by CPI</option>
          <option value="asc">CPI ↑ Low to High</option>
          <option value="desc">CPI ↓ High to Low</option>
        </select>
      </div>
            <p className="count-text">
        Showing {filteredData.length} of {data.length} records
      </p>

      {/* ---------- TABLE ---------- */}
      <table className="placements-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Branch</th>
            <th>Company</th>
            <th>Profile</th>
            <th>CPI</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={item["Roll No"]}>
              <td>{index + 1}</td>
              <td>{item.Name}</td>
              <td>{item["Roll No"]}</td>
              <td>{item.Branch}</td>
              <td>{item.Company}</td>
              <td>{item.Profile}</td>
              <td>{item.CPI_after_6th_sem || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="count-text">
        Showing {filteredData.length} of {data.length} records
      </p>
    </div>
  );
};

export default Y22;
