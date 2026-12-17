
import React, { useState, useEffect } from "react";

function Employees() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    if (savedEmployees) {
      return JSON.parse(savedEmployees);
    }

    return [
      {
        id: 1,
        name: "Arun Kumar",
        employeeId: "EMP001",
        department: "IT",
        rfid: "RFID1001",
        deviceId: "DEV001",
        deviceName: "Main Door",
        accessStatus: "Allowed",
      },
      {
        id: 2,
        name: "Priya",
        employeeId: "EMP002",
        department: "HR",
        rfid: "RFID1002",
        deviceId: "DEV002",
        deviceName: "Office Door",
        accessStatus: "Not Allowed",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const emptyForm = {
    name: "",
    employeeId: "",
    department: "",
    rfid: "",
    deviceId: "",
    deviceName: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update employee
  const handleSubmit = (e) => {
    e.preventDefault();

    const employeeDetails = {
      ...formData,
      name: formData.name.trim(),
      employeeId: formData.employeeId.trim(),
      department: formData.department.trim(),
      rfid: formData.rfid.trim(),
      deviceId: formData.deviceId.trim(),
      deviceName: formData.deviceName.trim(),
    };

    // Check duplicate Employee ID
    const duplicateEmployee = employees.some(
      (emp) =>
        emp.employeeId.trim().toLowerCase() ===
          employeeDetails.employeeId.toLowerCase() &&
        emp.id !== editingId
    );

    // Check duplicate RFID
    const duplicateRfid = employees.some(
      (emp) =>
        emp.rfid.trim().toLowerCase() ===
          employeeDetails.rfid.toLowerCase() &&
        emp.id !== editingId
    );

    if (duplicateEmployee) {
      setError("Employee ID already exists!");
      setSuccess("");
      return;
    }

    if (duplicateRfid) {
      setError("RFID number already exists!");
      setSuccess("");
      return;
    }

    if (editingId !== null) {
      // Update existing employee
      setEmployees((previousEmployees) =>
        previousEmployees.map((emp) =>
          emp.id === editingId
            ? { ...emp, ...employeeDetails }
            : emp
        )
      );

      setSuccess("Employee updated successfully!");
    } else {
      // Add new employee
      const newEmployee = {
        id: Date.now(),
        ...employeeDetails,
        accessStatus: "Allowed",
      };

      setEmployees((previousEmployees) => [
        ...previousEmployees,
        newEmployee,
      ]);

      setSuccess("Employee added successfully!");
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  // Open edit form
  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setFormData({
      name: employee.name,
      employeeId: employee.employeeId,
      department: employee.department,
      rfid: employee.rfid,
      deviceId: employee.deviceId,
      deviceName: employee.deviceName,
    });

    setShowForm(true);
    setError("");
    setSuccess("");
  };

  // Allow or deny employee access and record history
  const handleAccessToggle = (id) => {
    const employee = employees.find((emp) => emp.id === id);

    if (!employee) return;

    const newStatus =
      employee.accessStatus === "Allowed"
        ? "Not Allowed"
        : "Allowed";

    const historyRecord = {
      id: Date.now(),
      employeeId: employee.employeeId,
      name: employee.name,
      accessStatus: newStatus,
      dateTime: new Date().toLocaleString(),
    };

    const previousHistory = JSON.parse(
      localStorage.getItem("accessHistory") || "[]"
    );

    localStorage.setItem(
      "accessHistory",
      JSON.stringify([historyRecord, ...previousHistory])
    );

    setEmployees((previousEmployees) =>
      previousEmployees.map((emp) =>
        emp.id === id
          ? { ...emp, accessStatus: newStatus }
          : emp
      )
    );

    setSuccess("Employee access status updated successfully!");
    setError("");
  };

  // Delete employee
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    setEmployees((previousEmployees) =>
      previousEmployees.filter((emp) => emp.id !== id)
    );

    setSuccess("Employee deleted successfully!");
    setError("");
  };

  // Close form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
  };

  // Search and filter employees
  const filteredEmployees = employees.filter((employee) => {
    const searchMatch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(search.toLowerCase());

    const departmentMatch =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    const statusMatch =
      statusFilter === "All" ||
      employee.accessStatus === statusFilter;

    return searchMatch && departmentMatch && statusMatch;
  });

  return (
    <div className="dashboard-main">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <h1>Employee Management</h1>
          <p>View and manage employee door access details.</p>
        </div>

        <button
          className="add-employee-button"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData(emptyForm);
            setError("");
            setSuccess("");
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* Success Message */}
      {success && <p className="success-message">{success}</p>}

      {/* Employee Form */}
      {showForm && (
        <div className="employee-form-container">
          <h2>
            {editingId !== null ? "Edit Employee" : "Add New Employee"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="employee-form-grid">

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

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Sales">Sales</option>
                <option value="Admin">Admin</option>
              </select>

              <input
                name="rfid"
                placeholder="RFID Number"
                value={formData.rfid}
                onChange={handleChange}
                required
              />

              <input
                name="deviceId"
                placeholder="Device ID"
                value={formData.deviceId}
                onChange={handleChange}
                required
              />

              <input
                name="deviceName"
                placeholder="Device Name"
                value={formData.deviceName}
                onChange={handleChange}
                required
              />

            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="save-button">
              {editingId !== null ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Search and Filters */}
      <div className="employee-filters">

        <input
          type="text"
          placeholder="Search by employee name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Admin">Admin</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Access Status</option>
          <option value="Allowed">Allowed</option>
          <option value="Not Allowed">Not Allowed</option>
        </select>

      </div>

      {/* Employee Table */}
      <div className="employee-table-container">
        <table className="employee-table">

          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>RFID</th>
              <th>Device ID</th>
              <th>Device Name</th>
              <th>Access Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.employeeId}</td>
                  <td>{employee.name}</td>
                  <td>{employee.department}</td>
                  <td>{employee.rfid}</td>
                  <td>{employee.deviceId}</td>
                  <td>{employee.deviceName}</td>

                  <td>
                    <span
                      className={
                        employee.accessStatus === "Allowed"
                          ? "status-allowed"
                          : "status-denied"
                      }
                    >
                      {employee.accessStatus}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit-button"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="access-button"
                      onClick={() => handleAccessToggle(employee.id)}
                    >
                      {employee.accessStatus === "Allowed"
                        ? "Deny"
                        : "Allow"}
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Employees;
