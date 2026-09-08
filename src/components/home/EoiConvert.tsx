import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { contact } from "../../data/content";
import { useSound } from "../Systems";

function openMail(fields: Record<string, string>) {
  const body = Object.entries(fields)
    .map(([label, value]) => `${label}:\n${value}`)
    .join("\n\n");
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
    "WAEN journey enquiry",
  )}&body=${encodeURIComponent(body)}`;
}

export function EoiConvert() {
  const [mode, setMode] = useState<"schools" | "enquiries" | null>(null);
  const [done, setDone] = useState(false);
  const { playUi } = useSound();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openMail({
      Path: mode === "schools" ? "School / EOI" : "Student / enquiry",
      Name: String(data.get("name") ?? ""),
      Email: String(data.get("email") ?? ""),
      Message: String(data.get("message") ?? ""),
    });
    setDone(true);
    playUi("success");
  };

  return (
    <section className="world-eoi" id="enquire">
      <h2>
        Your journey
        <br />
        starts here.
      </h2>
      <div className="world-eoi-choices">
        <button
          type="button"
          className={mode === "schools" ? "is-on" : undefined}
          data-cursor="OPEN"
          onClick={() => {
            setMode("schools");
            setDone(false);
          }}
        >
          For schools
        </button>
        <button
          type="button"
          className={mode === "enquiries" ? "is-on" : undefined}
          data-cursor="OPEN"
          onClick={() => {
            setMode("enquiries");
            setDone(false);
          }}
        >
          For students / enquiries
        </button>
      </div>
      {mode && !done ? (
        <form className="world-eoi-form" onSubmit={submit}>
          <label>
            <span>Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows={3} required />
          </label>
          <button type="submit" data-magnetic data-cursor="OPEN">
            Send enquiry
          </button>
          {mode === "schools" ? (
            <Link to="/eoi-form/">Or open the full school EOI</Link>
          ) : null}
        </form>
      ) : null}
      {done ? (
        <p className="world-eoi-done">Your email app should now hold a prepared message.</p>
      ) : null}
    </section>
  );
}
