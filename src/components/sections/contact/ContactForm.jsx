"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSyncExternalStore, useRef, useState } from "react";

const draftKey = "husnix.enquiry";
const blank = { name: "", email: "", company: "", projectType: "", budget: "", timeline: "", description: "" };

let memoryDraft = null;
let memoryOnly = false;
function subscribe(listener) {
  window.addEventListener(draftKey, listener);
  return () => window.removeEventListener(draftKey, listener);
}
function readDraft() {
  if (memoryOnly) return memoryDraft;
  try { return sessionStorage.getItem(draftKey); }
  catch { return memoryDraft; }
}
function restore(raw, initial) {
  const values = { ...blank, projectType: initial };
  try {
    const draft = JSON.parse(raw);
    if (!draft) return values;
    for (const key of Object.keys(blank)) {
      if (typeof draft[key] === "string") values[key] = draft[key];
    }
    if (initial && draft.source !== initial) values.projectType = initial;
  } catch {
    // Ignore invalid storage data.
  }
  return values;
}

function storeDraft(draft) {
  memoryDraft = draft ? JSON.stringify(draft) : null;
  try {
    if (draft) sessionStorage.setItem(draftKey, memoryDraft);
    else sessionStorage.removeItem(draftKey);
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(draftKey));
}

export default function ContactForm({ options }) {
  const slug = useSearchParams().get("service");
  const initial = options.find(([id]) => id === slug)?.[1] || "";
  return <Enquiry key={slug} options={options} initial={initial}/>;
}

function Enquiry({ options, initial }) {
  const pending = useRef(false);
  const router = useRouter();
  const raw = useSyncExternalStore(subscribe, readDraft, () => null);
  const values = restore(raw, initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(event) {
    setErrors({ ...errors, [event.target.name]: undefined });
    const next = { ...values, [event.target.name]: event.target.value };
    storeDraft({ ...next, source: initial });
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current || event.currentTarget.elements.website.value) return;
    setStatus("idle");
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Please enter a valid email.";
    if (!values.projectType) nextErrors.projectType = "Please select a project type.";
    if (values.description.trim().length < 20) nextErrors.description = "Please describe the project in at least 20 characters.";
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      event.currentTarget.elements.namedItem(first)?.focus();
      return;
    }
    pending.current = true;
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    for (const [key, value] of Object.entries(values)) formData.set(key, value.trim());
    try {
      const response = await fetch("/forms.html", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        body: new URLSearchParams(formData),
      });
      if (!response.ok) throw new Error("Submission failed");
      if (readDraft() === raw) storeDraft(null);
      pending.current = false;
      setStatus("idle");
      router.replace("/thank-you");
    } catch {
      pending.current = false;
      setStatus("error");
    }
  }

  return (
    <form name="project-enquiry" method="post" action="/forms.html" onSubmit={submit} noValidate>
      <input type="hidden" name="form-name" value="project-enquiry" />
      <fieldset className="form-grid" disabled={status === "loading"}>
        <div className="form-field full" aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-field"><label htmlFor="name">Name *</label><input className="input" id="name" name="name" autoComplete="name" value={values.name} onChange={update} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <span id="name-error" className="error" role="alert">{errors.name}</span>}</div>
        <div className="form-field"><label htmlFor="email">Email *</label><input className="input" id="email" name="email" autoComplete="email" type="email" value={values.email} onChange={update} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <span id="email-error" className="error" role="alert">{errors.email}</span>}</div>
        <div className="form-field"><label htmlFor="company">Company</label><input className="input" id="company" name="company" autoComplete="organization" value={values.company} onChange={update} /></div>
        <div className="form-field"><label htmlFor="projectType">Project type *</label><select className="select" id="projectType" name="projectType" value={values.projectType} onChange={update} required aria-invalid={Boolean(errors.projectType)} aria-describedby={errors.projectType ? "project-type-error" : undefined}><option value="">Select one</option>{options.map(([id, label]) => <option key={id}>{label}</option>)}<option>Not sure / other</option></select>{errors.projectType && <span id="project-type-error" className="error" role="alert">{errors.projectType}</span>}</div>
        <div className="form-field"><label htmlFor="budget">Budget (USD)</label><select className="select" id="budget" name="budget" value={values.budget} onChange={update}><option value="">Select a range</option><option>Under $5k</option><option>$5k–$15k</option><option>$15k–$50k</option><option>$50k+</option><option>Not sure yet</option></select></div>
        <div className="form-field"><label htmlFor="timeline">Timeline</label><select className="select" id="timeline" name="timeline" value={values.timeline} onChange={update}><option value="">Select a timeline</option><option>1–2 months</option><option>3–6 months</option><option>6+ months</option><option>Flexible</option></select></div>
        <div className="form-field full"><label htmlFor="description">Project description *</label><textarea minLength={20} placeholder="Describe your project in at least 20 characters" className="textarea" id="description" name="description" value={values.description} onChange={update} required aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "description-count description-error" : "description-count"} /><small id="description-count">{values.description.trim().length} characters · minimum 20</small>{errors.description && <span id="description-error" className="error" role="alert">{errors.description}</span>}</div>
        <div className="form-field full">
          <div className="send-row">
            <button className="btn" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send enquiry"} <ArrowUpRight size={17}/>
            </button>
            <Link href="/privacy-policy">Privacy policy</Link>
          </div>
          <span role="status" className="sr-only">{status === "loading" ? "Sending enquiry" : ""}</span>
          {status === "error" && <p role="alert" className="error">I couldn’t confirm your submission. Your details are still here. Try again or contact me by email or WhatsApp.</p>}
          <button type="button" className="clear-draft" disabled={status === "loading"} onClick={() => {
            if (!window.confirm("Clear your enquiry draft?")) return;
            storeDraft(null);
            setErrors({});
            setStatus("idle");
          }}>Clear draft</button>
          <small>This tab keeps your draft until you send or clear it. Netlify Forms stores submitted briefs. Leave out passwords and confidential information.</small>
        </div>
      </fieldset>
    </form>
  );
}
