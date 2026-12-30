"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { BOOKING_URL, BOOKING_LABEL, EMAIL, mailto, whatsapp, whatsappHref } from "@/data/contact";

const SERVICES = ["SaaS explainer", "Training videos", "Corporate film", "Motion graphics", "Film & edit", "3D & AI", "Social & UGC", "Decks & design", "Not sure yet"];
const read = (form) => Object.fromEntries(new FormData(form));
const summary = (d) => `Name: ${d.name}\nEmail: ${d.email || "-"}\nService: ${d.service}\nBudget: ${d.budget || "-"}\nDeadline: ${d.deadline || "-"}\n\n${d.details}`;

export default function Enquiry() {
  const [state, setState] = useState("idle"); // idle | sending | sent | mail | whatsapp
  const [link, setLink] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const data = read(e.currentTarget);
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (r.ok) { setState("sent"); return; }
    } catch { /* fall through to email */ }
    // Sending is not set up or failed: hand the same details to the visitor's email app so nothing is lost.
    const href = mailto(`Project enquiry: ${data.service}`, summary(data));
    setLink(href);
    setState("mail");
    window.location.href = href;
  };
  // The visitor's number comes with the WhatsApp message, so here the email address can stay empty.
  const sendOnWhatsApp = (e) => {
    const { form } = e.currentTarget;
    const [name, email, details] = ["name", "email", "details"].map((n) => form.elements.namedItem(n));
    if (![name, details, ...(email.value ? [email] : [])].every((field) => field.reportValidity())) return;
    const href = whatsapp(`Hi MAD Company, I have a project enquiry.\n\n${summary(read(form))}`);
    setLink(href);
    setState("whatsapp");
    window.open(href, "_blank", "noopener");
  };
  return (
    <section id="contact" className="st-sec st-contact" data-tone="light" aria-labelledby="st-contact-t">
      <div className="st-wrap st-contact-grid">
        <div>
          <div><p className="st-eyebrow">Contact</p><h2 id="st-contact-t">What should <em>we make?</em></h2></div>
          <p>Tell us a little and we will reply by email{whatsappHref && " or WhatsApp"}.{BOOKING_URL && " Rather talk? Pick a time and we will call you."}</p>
          {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="st-go st-contact-book">{BOOKING_LABEL} <i><ArrowRight size={16} /></i></a>}
          <ul>
            <li><a href={mailto("Project enquiry")}>{EMAIL}</a></li>
            {whatsappHref && <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>}
          </ul>
        </div>
        {state === "sent" ? <p className="st-done" role="status">Thank you. Your enquiry is with us.</p> : (
          <form onSubmit={submit}>
            <fieldset><legend>Service</legend><div>{SERVICES.map((s, k) => <label key={s}><input type="radio" name="service" value={s} defaultChecked={k === 0} /><span>{s}</span></label>)}</div></fieldset>
            <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
            <label>Budget (a rough range is fine)<input name="budget" maxLength={100} /></label>
            <label>Deadline<input name="deadline" maxLength={100} /></label>
            <label className="wide">Project details<textarea name="details" required rows={4} maxLength={4000} /></label>
            <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="st-trap" />
            <div className="st-send wide">
              <button type="submit" className="st-btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</button>
              {whatsappHref && <button type="button" className="st-btn st-btn-wa" onClick={sendOnWhatsApp}><FaWhatsapp size={20} aria-hidden />Send on WhatsApp</button>}
            </div>
            {state === "mail" && <p role="status">Your email app should have opened with these details, ready to send. If not, <a href={link}>open it here</a> or write to {EMAIL}.</p>}
            {state === "whatsapp" && <p role="status">WhatsApp should have opened with these details. Press send there and they reach us. If it didn&rsquo;t open, <a href={link} target="_blank" rel="noopener noreferrer">open it here</a>.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
