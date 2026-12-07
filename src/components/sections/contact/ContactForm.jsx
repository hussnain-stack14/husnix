"use client";

import { useState } from "react";

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", description: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Please enter a valid email.";
    if (!values.projectType) nextErrors.projectType = "Please select a project type.";
    if (values.description.trim().length < 20) nextErrors.description = "Please describe the project in at least 20 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const payload = {
      ...values,
      website: formData.get("website") || "",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed.");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="form-field full" aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-field"><label htmlFor="name">Name</label><input className="input" id="name" name="name" value={values.name} onChange={update} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <span id="name-error" className="error" role="alert">{errors.name}</span>}</div>
        <div className="form-field"><label htmlFor="email">Email</label><input className="input" id="email" name="email" type="email" value={values.email} onChange={update} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <span id="email-error" className="error" role="alert">{errors.email}</span>}</div>
        <div className="form-field"><label htmlFor="company">Company</label><input className="input" id="company" name="company" value={values.company} onChange={update} /></div>
        <div className="form-field"><label htmlFor="projectType">Project type</label><select className="select" id="projectType" name="projectType" value={values.projectType} onChange={update} required aria-invalid={Boolean(errors.projectType)} aria-describedby={errors.projectType ? "project-type-error" : undefined}><option value="">Select one</option><option>Custom Software</option><option>Web Application</option><option>SaaS Development</option><option>AI & Automation</option><option>Cloud & DevOps</option></select>{errors.projectType && <span id="project-type-error" className="error" role="alert">{errors.projectType}</span>}</div>
        <div className="form-field"><label htmlFor="budget">Budget</label><select className="select" id="budget" name="budget" value={values.budget} onChange={update}><option value="">Select a range</option><option>$5k–$15k</option><option>$15k–$50k</option><option>$50k+</option><option>Not sure yet</option></select></div>
        <div className="form-field"><label htmlFor="timeline">Timeline</label><select className="select" id="timeline" name="timeline" value={values.timeline} onChange={update}><option value="">Select a timeline</option><option>1–2 months</option><option>3–6 months</option><option>6+ months</option><option>Flexible</option></select></div>
        <div className="form-field full"><label htmlFor="description">Project description</label><textarea className="textarea" id="description" name="description" value={values.description} onChange={update} required aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "description-error" : undefined} />{errors.description && <span id="description-error" className="error" role="alert">{errors.description}</span>}</div>
        <div className="form-field full">
          <button className="btn" type="submit" disabled={status === "loading"}>{status === "loading" ? "Submitting…" : "Send Inquiry"}</button>
          <div aria-live="polite">
            {status === "error" && <p role="alert" className="error">Submission is unavailable because no verified form backend is configured.</p>}
            {status === "success" && <p role="status" style={{ color: "var(--color-secondary)" }}>Your inquiry was submitted successfully.</p>}
          </div>
          <p className="muted" style={{ fontSize: 13 }}>This form uses local validation and is not connected to an email or backend service.</p>
        </div>
      </div>
    </form>
  );
}
