import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MemberForm from "./components/MemberForm";
import MemberList from "./components/MemberList";

const LOCAL_STORAGE_KEY = "vita_members_v1";

export default function App() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null); 
  const [query, setQuery] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) setMembers(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(members));
  }, [members]);

  const addMember = (member) => {

    if (members.some((m) => m.insuranceId === member.insuranceId)) {
      alert("Insurance ID already exists. Use a unique ID.");
      return false;
    }
    setMembers((prev) => [member, ...prev]);
    alert("Record successfully added.");
    return true;
  };

  const updateMember = (updated) => {
    setMembers((prev) =>
      prev.map((m) => (m.insuranceId === updated.insuranceId ? updated : m))
    );
    setSelected(null);
    alert("Record successfully updated.");
  };

  const deleteMember = (insuranceId) => {
    const ok = window.confirm("Are you sure you want to delete this record?");
    if (!ok) return;
    setMembers((prev) => prev.filter((m) => m.insuranceId !== insuranceId));
    alert("Record successfully deleted.");

    if (selected && selected.insuranceId === insuranceId) setSelected(null);
  };

  const handleSearch = (q) => setQuery(q.trim());

  const filtered = query
    ? members.filter((m) =>
        m.insuranceId.toLowerCase().includes(query.toLowerCase())
      )
    : members;

  return (
    <div className="app-container">
      <Header />
      <main className="main-grid">
        <section className="form-section">
          <MemberForm
            onAdd={addMember}
            onUpdate={updateMember}
            selected={selected}
            clearSelection={() => setSelected(null)}
          />
        </section>

        <section className="list-section">
          <div className="list-toolbar">
            <input
              className="search-input"
              placeholder="Search by Insurance ID..."
              onChange={(e) => handleSearch(e.target.value)}
            />
            <div className="count">Records: {filtered.length}</div>
          </div>

          <MemberList
            members={filtered}
            onEdit={(m) => setSelected(m)}
            onDelete={(id) => deleteMember(id)}
          />
        </section>
      </main>
    </div>
  );
}
