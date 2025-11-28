import React, { useState } from 'react'

export default function MultiStepForm() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validateStep1 = () => {
    if (!form.name.trim() || !form.email.trim()) {
      alert('Please enter both name and email.')
      return false
    }
    const re = /\S+@\S+\.\S+/
    if (!re.test(form.email)) {
      alert('Please enter a valid email address.')
      return false
    }
    return true
  }

  const next = () => {
    if (step === 1) {
      if (!validateStep1()) return
    }
    setStep(s => Math.min(2, s + 1))
  }

  const back = () => setStep(s => Math.max(1, s - 1))

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Student registered:\nName: ${form.name}\nEmail: ${form.email}`)
    setForm({ name: '', email: '' })
    setStep(1)
  }

  return (
    <div className="multistep-card">
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="step step-1">
            <h2>Step 1 — Student Details</h2>
            <label className="form-field">
              <span>Name</span>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </label>
            <div className="buttons">
              <button type="button" onClick={next} className="btn primary">Next</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step step-2">
            <h2>Step 2 — Summary</h2>
            <div className="summary">
              <p><strong>Name:</strong> {form.name || '-'}</p>
              <p><strong>Email:</strong> {form.email || '-'}</p>
            </div>
            <div className="buttons">
              <button type="button" onClick={back} className="btn">Back</button>
              <button type="submit" className="btn primary">Submit</button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
