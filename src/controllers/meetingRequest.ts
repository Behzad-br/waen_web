/*
 * Sends a meeting request from the contact page by email.
 * The site has no server, so the request goes through FormSubmit (formsubmit.co),
 * which forwards it to the meeting address. The first request to a new address
 * makes FormSubmit email an activation link to that address; requests are
 * delivered once it is confirmed. Until then, the page offers the visitor's own email app.
 */
import { meeting } from "../models/content";

export interface MeetingRequest {
  email: string;
  purpose: string;
  /** e.g. "Monday, 22 December 2026" */
  dateLabel: string;
  /** e.g. "10:30 AM" */
  timeLabel: string;
}

const subjectFor = (r: MeetingRequest) => `Meeting request: ${r.dateLabel}, ${r.timeLabel} (${meeting.zoneLabel})`;

export async function sendMeetingRequest(r: MeetingRequest): Promise<void> {
  const res = await fetch(`https://formsubmit.co/ajax/${meeting.email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: subjectFor(r),
      _replyto: r.email,
      _template: "table",
      _captcha: "false",
      "Visitor email": r.email,
      "Meeting date": r.dateLabel,
      [`Meeting time (${meeting.zoneLabel})`]: r.timeLabel,
      "Meeting purpose": r.purpose,
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (!res.ok || data.success === false || data.success === "false") {
    throw new Error(data.message || "The request could not be sent.");
  }
}

/** The same request as an email the visitor sends from their own mail app (fallback). */
export function meetingMailto(r: MeetingRequest): string {
  const body = [
    `Email: ${r.email}`,
    `Meeting date: ${r.dateLabel}`,
    `Meeting time (${meeting.zoneLabel}): ${r.timeLabel}`,
    "",
    "Meeting purpose:",
    r.purpose,
  ].join("\n");
  return `mailto:${meeting.email}?subject=${encodeURIComponent(subjectFor(r))}&body=${encodeURIComponent(body)}`;
}
