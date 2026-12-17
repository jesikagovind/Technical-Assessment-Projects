
import React, { useEffect, useState } from "react";
import "../styles/UserIssueManagement.css";

function UserIssueManagement({ email = "Guest User" }) {
  const [category, setCategory] = useState("Electrical");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState("");
  const [issues, setIssues] = useState([]);

  // Load saved complaints from localStorage
  useEffect(() => {
    const savedIssues = JSON.parse(
      localStorage.getItem("guestHouseIssues") || "[]"
    );

    setIssues(
      savedIssues.filter((issue) => issue.email === email)
    );
  }, [email]);

  const handlePhotoChange = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    const newIssue = {
      id: Date.now(),
      name: email === "Guest User" ? "Guest User" : email.split("@")[0],
      email,
      category,
      title,
      description,
      photo,
      dateTime: new Date().toLocaleString(),
      status: "Submitted",
      hrResponse: "",
      resolution: ""
    };

    const savedIssues = JSON.parse(
      localStorage.getItem("guestHouseIssues") || "[]"
    );

    const updatedIssues = [newIssue, ...savedIssues];

    localStorage.setItem(
      "guestHouseIssues",
      JSON.stringify(updatedIssues)
    );

    setIssues((previous) => [newIssue, ...previous]);

    setCategory("Electrical");
    setTitle("");
    setDescription("");
    setPhoto("");

    alert("Issue submitted successfully!");
  };

  return (
    <div className="issue-container">
      <h2>Issue / Complaint Management</h2>
      <p>Report guest house maintenance issues and track their status.</p>

      <div className="issue-form-card">
        <h3>Submit a New Issue</h3>

        <form onSubmit={handleSubmit}>
          <label>Issue Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Electrical</option>
            <option>Plumbing</option>
            <option>Cleaning</option>
            <option>Furniture</option>
            <option>Washing Machine</option>
            <option>Other</option>
          </select>

          <label>Issue Title</label>
          <input
            type="text"
            placeholder="Enter issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Describe your issue..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            required
          />

          <label>Upload Issue Photo (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handlePhotoChange(e.target.files[0])}
          />

          {photo && (
            <img
              src={photo}
              alt="Issue preview"
              className="issue-photo-preview"
            />
          )}

          <button type="submit">Submit Issue</button>
        </form>
      </div>

      <div className="issue-history">
        <h3>My Issue History</h3>

        {issues.length === 0 ? (
          <p>No issues submitted yet.</p>
        ) : (
          issues.map((issue) => (
            <div className="issue-history-card" key={issue.id}>
              <h4>{issue.title}</h4>
              <p><strong>Category:</strong> {issue.category}</p>
              <p><strong>Description:</strong> {issue.description}</p>
              <p><strong>Submitted:</strong> {issue.dateTime}</p>

              <p>
                <strong>Status:</strong>
                <span className="issue-status">{issue.status}</span>
              </p>

              {issue.hrResponse && (
                <p><strong>HR Response:</strong> {issue.hrResponse}</p>
              )}

              {issue.resolution && (
                <p><strong>Resolution:</strong> {issue.resolution}</p>
              )}

              {issue.photo && (
                <img
                  src={issue.photo}
                  alt="Submitted issue"
                  className="issue-history-photo"
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserIssueManagement;
