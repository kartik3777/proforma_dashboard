import React, { useState } from "react";
import "./App.css";
import Profarma from "./Profarma";
import Y22 from "./Y22";

function App() {
  const [active, setActive] = useState("company"); // default active

  return (
    <>
      <div className="outer">
        <button
          className={`outer-btn ${active === "company" ? "dark" : ""}`}
          onClick={() => setActive("company")}
        >
          Companies Profarma
        </button>

        <button
          className={`outer-btn ${active === "y22" ? "dark" : ""}`}
          onClick={() => setActive("y22")}
        >
          Placements Y22
        </button>
      </div>

      {active === "company" ? <Profarma /> : <Y22 />}
    </>
  );
}

export default App;

