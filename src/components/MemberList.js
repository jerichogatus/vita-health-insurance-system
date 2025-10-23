import React from "react";

export default function MemberList({ members, onEdit, onDelete }) {
  if (!members || members.length === 0) {
    return <div className="empty">No records to show.</div>;
  }

  return (
    <div className="card list-card">
      <table className="member-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Birthdate</th>
            <th>Age</th>
            <th>Sex</th>
            <th>Plan</th>
            <th>Contact</th>
            <th>Email</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.insuranceId}>
              <td>{m.insuranceId}</td>
              <td>{`${m.lastName}, ${m.firstName} ${m.middleName || ""}`}</td>
              <td>{m.birthdate}</td>
              <td>{m.age}</td>
              <td>{m.sex}</td>
              <td>{m.membershipPlan}</td>
              <td>{m.contactNo}</td>
              <td>{m.email}</td>
              <td className="actions-col">
                <button className="btn small" onClick={() => onEdit(m)}>Edit</button>
                <button className="btn danger small" onClick={() => onDelete(m.insuranceId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
