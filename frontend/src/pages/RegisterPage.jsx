import React, { useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom"; // Assumes you are using React Router
import "../App.css"; 

// 1. Define the validation rules (Zod Schema)
const registerSchema = z.object({
  name: z.string().min(2, "Name is too short, Princess!"),
  email: z.string().email("That email isn't sweet enough (invalid format)"),
  birthDate: z.string().min(1, "Please pick a date!"),
});

function RegisterPage() {
  // 2. Set up states
  const [formData, setFormData] = useState({ name: "", email: "", birthDate: "" });
  const [errors, setErrors] = useState({});
  const [apiResponse, setApiResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // 3. Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate with Zod
    const result = registerSchema.safeParse(formData);
    
    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((issue) => { 
        fieldErrors[issue.path[0]] = issue.message; 
      });
      setErrors(fieldErrors);
      return;
    }

    // If valid, clear errors and send to your local backend
    setErrors({});
    setIsLoading(true);

    try {
      // NOTE: We send data to /api/users which matches your server.js
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // We only send name and email because that's what your DB table currently has
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setApiResponse(data);
        setFormData({ name: "", email: "", birthDate: "" }); // Reset form
        alert("✨ Princess Registered in Database! ✨");
      } else {
        const errorData = await res.json();
        alert(`❌ Error: ${errorData.error || "Failed to save"}`);
      }
    } catch (err) {
      console.error("Oops! Server error", err);
      alert("❌ Could not connect to the backend server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>✨ Join Us ✨</h1>
        <p>Complete your royal registration</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Princess Name" 
              className={errors.name ? "input-error" : ""}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Sweet Email" 
              className={errors.email ? "input-error" : ""}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          
          <div className="input-group">
            <label style={{ fontSize: "0.8rem", color: "#666" }}>Date of Birth</label>
            <input 
              type="date" 
              className={errors.birthDate ? "input-error" : ""}
              value={formData.birthDate}
              onChange={(e) => setFormData({...formData, birthDate: e.target.value})} 
            />
            {errors.birthDate && <p className="error-text">{errors.birthDate}</p>}
          </div>
          
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "💖 Send Data 💖"}
          </button>
        </form>

        {apiResponse && (
          <div className="response-box">
            <p><strong>Success!</strong> User saved with ID: {apiResponse.id}</p>
            <Link to="/users" className="view-link">View All Registered Users →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegisterPage;