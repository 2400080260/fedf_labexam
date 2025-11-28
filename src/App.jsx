import React, { useState } from "react";
import { students } from "./data";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    if (!q) return true; // show all when query is empty
    const nameMatch = String(student.name).toLowerCase().includes(q);
    const idMatch = String(student.id).includes(q);
    return nameMatch || idMatch;
  });

  return (
    <div className="container">
      <h1>Live Search Browser</h1>

      <input
        type="text"
        placeholder="Search by name or roll number…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search students"
        autoFocus
      />

      <div className="results-meta">
        {q && (
          <span>
            {filteredStudents.length} result{filteredStudents.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      <ul>
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <li key={student.id}>
              <span className="id">{student.id}</span> — <span className="name">{student.name}</span>
            </li>
          ))
        ) : (
          <li className="no-results">No results found</li>
        )}
      </ul>
    </div>
  );
}
