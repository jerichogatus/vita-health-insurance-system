import React, { useEffect, useState } from "react";

const defaultForm = {
  insuranceId: "",
  lastName: "",
  firstName: "",
  middleName: "",
  birthdate: "",
  age: "",
  sex: "",
  address: "",
  email: "",
  contactNo: "",
  membershipPlan: "Basic",
};

export default function MemberForm({ onAdd, onUpdate, selected, clearSelection }) {
  const [form, setForm] = useState(defaultForm);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (selected) {
      setForm(selected);
      setIsEdit(true);
    } else {
      setForm(defaultForm);
      setIsEdit(false);
    }
  }, [selected]);

  // auto-compute age if birthdate changes
  useEffect(() => {
    if (form.birthdate) {
      const age = computeAge(form.birthdate);
      setForm((f) => ({ ...f, age: String(age) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.birthdate]);

  function computeAge(birth) {
    const bd = new Date(birth);
    if (isNaN(bd)) return "";
    const diff = Date.now() - bd.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    // basic validation
    if (!form.insuranceId || !form.lastName || !form.firstName) {
      alert("Please fill at least Insurance ID, Last Name, and First Name.");
      return;
    }
    if (onAdd(form)) {
      setForm(defaultForm);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!form.insuranceId) {
      alert("Insurance ID missing.");
      return;
    }
    onUpdate(form);
  };

  const handleCancel = () => {
    clearSelection();
    setForm(defaultForm);
  };

  return (
    <div className="card">
      <h2>{isEdit ? "Edit Member" : "Add Member"}</h2>
      <form className="member-form" onSubmit={isEdit ? handleUpdate : handleAdd}>
        <div className="row">
          <label>Insurance ID</label>
          <input
            name="insuranceId"
            value={form.insuranceId}
            onChange={handleChange}
            placeholder="e.g., VITA-0001"
            disabled={isEdit}
          />
        </div>

        <div className="row three">
          <div>
            <label>Last Name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} />
          </div>
          <div>
            <label>First Name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} />
          </div>
          <div>
            <label>Middle Name</label>
            <input name="middleName" value={form.middleName} onChange={handleChange} />
          </div>
        </div>

        <div className="row three">
          <div>
            <label>Birthdate</label>
            <input type="date" name="birthdate" value={form.birthdate} onChange={handleChange} />
          </div>
          <div>
            <label>Age</label>
            <input name="age" value={form.age} onChange={handleChange} />
          </div>
          <div>
            <label>Sex</label>
            <select name="sex" value={form.sex} onChange={handleChange}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="row">
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />
        </div>

        <div className="row three">
          <div>
            <label>Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label>Contact No.</label>
            <input name="contactNo" value={form.contactNo} onChange={handleChange} />
          </div>
          <div>
            <label>Membership Plan</label>
            <select name="membershipPlan" value={form.membershipPlan} onChange={handleChange}>
              <option>Basic</option>
              <option>Silver</option>
              <option>Gold</option>
              <option>Platinum</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          {!isEdit ? (
            <button className="btn primary" type="submit">Add Member</button>
          ) : (
            <>
              <button className="btn primary" type="submit">Update</button>
              <button className="btn" type="button" onClick={handleCancel}>Cancel</button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
