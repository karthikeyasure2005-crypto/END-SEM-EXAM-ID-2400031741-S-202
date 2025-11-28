import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ width: "350px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Student Registration</h2>

      {step === 1 && (
        <div>
          <h3>Step 1: Enter Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />

          <button
            onClick={() => setStep(2)}
            style={{ padding: "8px 14px", background: "blue", color: "#fff" }}
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: Summary</h3>

          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>

          <button
            onClick={() => setStep(1)}
            style={{ padding: "8px 14px", background: "gray", color: "#fff" }}
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
}
