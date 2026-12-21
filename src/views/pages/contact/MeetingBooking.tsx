import { type CSSProperties, type FormEvent, useMemo, useState } from "react";
import { meeting } from "../../../models/content";
import { meetingMailto, sendMeetingRequest, type MeetingRequest } from "../../../controllers/meetingRequest";
import "./MeetingBooking.css";

/* ───────── dates and slots (all in the office time zone) ───────── */

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const atMidnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** "now" as wall-clock time in the office time zone */
function officeNow() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: meeting.timeZone }));
}

const clock = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};

/** bookable start times (minutes after midnight) on a day, skipping times too close to now */
function slotsFor(day: Date, now: Date): number[] {
  const hours = meeting.hours[day.getDay()];
  if (!hours) return [];
  const [open, close] = hours;
  const earliest = keyOf(day) === keyOf(now) ? now.getHours() * 60 + now.getMinutes() + meeting.minNoticeMinutes : -1;
  const slots: number[] = [];
  for (let t = open * 60; t + meeting.slotMinutes <= close * 60; t += meeting.slotMinutes) {
    if (t >= earliest) slots.push(t);
  }
  return slots;
}

const longDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ───────── calendar ───────── */

function Calendar({ selected, onSelect, now }: { selected: Date | null; onSelect: (d: Date) => void; now: Date }) {
  const today = atMidnight(now);
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() + meeting.daysAhead);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7; // weeks start on Monday
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
    ];
  }, [view]);

  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= last;
  const move = (step: number) => setView((v) => new Date(v.getFullYear(), v.getMonth() + step, 1));

  return (
    <div className="mb-cal">
      <div className="mb-cal-head">
        <button type="button" onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous month">‹</button>
        <strong key={keyOf(view)}>{view.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</strong>
        <button type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Next month">›</button>
      </div>
      <div className="mb-cal-grid" role="grid" key={`g${keyOf(view)}`}>
        {WEEKDAYS.map((w) => (
          <span className="mb-cal-wd" key={w}>{w}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const open = d >= today && d <= last && slotsFor(d, now).length > 0;
          const isSel = selected && keyOf(d) === keyOf(selected);
          return (
            <button
              type="button"
              key={keyOf(d)}
              className={`mb-day${isSel ? " is-selected" : ""}${keyOf(d) === keyOf(today) ? " is-today" : ""}`}
              disabled={!open}
              onClick={() => onSelect(d)}
              aria-pressed={!!isSel}
              aria-label={longDate(d)}
              style={{ "--i": i } as CSSProperties}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="mb-zone">Times are in {meeting.zoneLabel}.</p>
    </div>
  );
}

/* ───────── booking ───────── */

type Status = "idle" | "sending" | "sent" | "failed";

export default function MeetingBooking() {
  const now = useMemo(officeNow, []);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const slots = day ? slotsFor(day, now) : [];
  const step = !day ? 1 : slot === null ? 2 : 3;
  const request: MeetingRequest | null =
    day && slot !== null ? { email: email.trim(), purpose: purpose.trim(), dateLabel: longDate(day), timeLabel: clock(slot) } : null;

  const pickDay = (d: Date) => {
    setDay(d);
    setSlot(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!request) return;
    setStatus("sending");
    setError("");
    try {
      await sendMeetingRequest(request);
      setStatus("sent");
    } catch (e) {
      setError(e instanceof Error ? e.message : "The request could not be sent.");
      setStatus("failed");
    }
  };

  const reset = () => {
    setDay(null);
    setSlot(null);
    setPurpose("");
    setStatus("idle");
  };

  return (
    <div className={`mb${status === "sent" ? " is-sent" : ""}`} data-reveal>
      <ol className="mb-steps" aria-label="Booking steps">
        {["Choose a date", "Pick a time", "Your details"].map((label, i) => (
          <li key={label} className={step > i + 1 || status === "sent" ? "is-done" : step === i + 1 ? "is-current" : ""}>
            <b>{i + 1}</b>
            <span>{label}</span>
          </li>
        ))}
        <span className="mb-steps-bar" aria-hidden="true">
          <i style={{ width: status === "sent" ? "100%" : `${((step - 1) / 2) * 100}%` }} />
        </span>
      </ol>

      <div className="mb-body">
        <Calendar selected={day} onSelect={pickDay} now={now} />

        <div className="mb-side">
          {!day && (
            <div className="mb-empty">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <rect x="8" y="12" width="48" height="44" rx="10" />
                <path d="M8 26h48M22 6v12M42 6v12" />
                <circle className="mb-empty-dot" cx="32" cy="41" r="5" />
              </svg>
              <h3>Select a date to see available times</h3>
              <p>Meetings are 30 minutes, during published office hours.</p>
            </div>
          )}

          {day && status !== "sent" && (
            <div className="mb-times" key={keyOf(day)}>
              <p className="mb-label">{longDate(day)}</p>
              <div className="mb-slots">
                {slots.map((t, i) => (
                  <button
                    type="button"
                    key={t}
                    className={`mb-slot${slot === t ? " is-selected" : ""}`}
                    onClick={() => setSlot(t)}
                    aria-pressed={slot === t}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {clock(t)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {request && status !== "sent" && (
            <form className="mb-form" onSubmit={submit}>
              <label>
                <span>Your email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" required />
              </label>
              <label>
                <span>Meeting purpose</span>
                <textarea rows={3} value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="What would you like to discuss?" required />
              </label>
              <button type="submit" className="opx-btn ct-btn mb-submit" disabled={status === "sending"}>
                {status === "sending" ? <i className="mb-spin" aria-hidden="true" /> : null}
                {status === "sending" ? "Sending request…" : `Request ${clock(slot!)} meeting`}
              </button>
              {status === "failed" && (
                <p className="mb-error" role="alert">
                  {error} You can send the same request from your email app:{" "}
                  <a href={meetingMailto(request)}>email the request</a>.
                </p>
              )}
            </form>
          )}

          {status === "sent" && request && (
            <div className="mb-done" role="status">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <circle cx="40" cy="40" r="34" />
                <path d="M25 41l10 10 20-22" />
              </svg>
              <h3>Meeting request sent</h3>
              <p>
                {request.dateLabel} · {request.timeLabel} ({meeting.zoneLabel}).
                <br />
                Our team will confirm by email at <strong>{request.email}</strong>.
              </p>
              <button type="button" className="opx-btn opx-btn--soft" onClick={reset}>Book another meeting</button>
            </div>
          )}
        </div>
      </div>

      {request && (
        <div className="mb-ticket" aria-hidden="true">
          <span className="mb-ticket-icon">
            <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
          </span>
          <div>
            <small>Your meeting</small>
            <strong>{request.dateLabel}</strong>
          </div>
          <div className="mb-ticket-time">
            <small>Time</small>
            <strong>{request.timeLabel}</strong>
          </div>
          <div className="mb-ticket-with">
            <small>With</small>
            <strong>WAEN team</strong>
          </div>
        </div>
      )}
    </div>
  );
}
