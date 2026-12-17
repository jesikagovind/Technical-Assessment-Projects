
import React, { useEffect, useState } from "react";
import "../styles/UserManagement.css";

const defaultUsers = [
  {
    id: 1,
    name: "Arun Kumar",
    employeeId: "EMP001",
    department: "IT",
    email: "arun@gmail.com",
    mobile: "9876543210",
    status: "Active"
  },
  {
    id: 2,
    name: "Priya",
    employeeId: "EMP002",
    department: "HR",
    email: "priya@gmail.com",
    mobile: "9876543211",
    status: "Active"
  }
];

const emptyForm = {
  name: "",
  employeeId: "",
  department: "",
  email: "",
  mobile: ""
};

function UserManagement() {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("guestHouseUsers");
    return savedUsers ? JSON.parse(savedUsers) : defaultUsers;
  });

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // Save users in LocalStorage
  useEffect(() => {
    localStorage.setItem("guestHouseUsers", JSON.stringify(users));
  }, [users]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedData = {
      name: formData.name.trim(),
      employeeId: formData.employeeId.trim(),
      department: formData.department.trim(),
      email: formData.email.trim().toLowerCase(),
      mobile: formData.mobile.trim()
    };

    const duplicate = users.some(
      (user) =>
        (
          user.employeeId.toLowerCase() ===
            cleanedData.employeeId.toLowerCase() ||
          user.email.toLowerCase() === cleanedData.email
        ) &&
        user.id !== editingId
    );

    if (duplicate) {
      alert("Employee ID or Email already exists!");
      return;
    }

    if (editingId !== null) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingId
            ? { ...user, ...cleanedData }
            : user
        )
      );

      alert("User updated successfully!");
    } else {
      const newUser = {
        id: Date.now(),
        ...cleanedData,
        status: "Active"
      };

      setUsers((previous) => [...previous, newUser]);

      alert("User added successfully!");
    }

    resetForm();
  };

  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      employeeId: user.employeeId,
      department: user.department,
      email: user.email,
      mobile: user.mobile
    });

    setEditingId(user.id);
  };

  const handleToggleStatus = (id) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Inactive"
                  : "Active"
            }
          : user
      )
    );

    alert("User status updated successfully!");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    setUsers((previous) =>
      previous.filter((user) => user.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }

    alert("User deleted successfully!");
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.employeeId.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="user-management">

      <div className="user-page-header">
        <div>
          <h1>User Management</h1>
          <p>Add, view and manage guest house employees.</p>
        </div>
      </div>

      <div className="user-form-card">
        <h2>{editingId !== null ? "Edit User" : "Add New User"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="user-form-grid">

            <input
              name="name"
              placeholder="Employee Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="employeeId"
              placeholder="Employee ID"
              value={formData.employeeId}
              onChange={handleChange}
              required
            />

            <input
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit mobile number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />

          </div>

          <div className="user-form-actions">
            <button type="submit">
              {editingId !== null ? "Update User" : "Add User"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="user-list-card">
        <h2>Employee List</h2>

        <input
          className="user-search"
          placeholder="Search by name, ID, email or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.employeeId}</td>
                    <td>{user.name}</td>
                    <td>{user.department}</td>
                    <td>{user.email}</td>
                    <td>{user.mobile}</td>

                    <td>
                      <span
                        className={
                          user.status === "Active"
                            ? "active-status"
                            : "inactive-status"
                        }
                      >
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>

                        <button
                          className="toggle-btn"
                          onClick={() => handleToggleStatus(user.id)}
                        >
                          {user.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default UserManagement;
