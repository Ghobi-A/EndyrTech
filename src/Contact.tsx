import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { services, plans } from "./content";
const key = import.meta.env.VITE_TURNSTILE_SITE_KEY;
// Only expose a business inbox configured after ownership and delivery are verified.
export const contactAddress = (import.meta.env.VITE_CONTACT_EMAIL || "").trim();
const address = contactAddress;
const mailto = (brief: string) =>
  `mailto:${address}?subject=${encodeURIComponent("Corefen project enquiry")}&body=${encodeURIComponent(brief.replace(/\r?\n/g, "\r\n"))}`;
declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}
export default function Contact({
  topic,
  quote,
  privacy,
}: {
  topic: string;
  quote: (s: string) => void;
  privacy: () => void;
}) {
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const result = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (!key) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.head.append(script);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const brief = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${data.service || "Help me choose"}`,
      data.message,
    ].join("\n\n");
    if (!key) {
      setDraft(brief);
      setMessage(
        address
          ? "Your email app should open with your enquiry. Press send there to finish."
          : "Your brief is ready to copy. Our business inbox is not yet available; nothing has been sent.",
      );
      if (address) window.location.href = mailto(brief);
      return;
    }
    if (!data["cf-turnstile-response"]) {
      setMessage("Complete the security check or share your brief directly.");
      setDraft(brief);
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (!r.ok || !(await r.json()).ok) throw Error();
      form.reset();
      quote("");
      setMessage("Thank you. Your enquiry has been submitted.");
    } catch {
      setMessage(
        "Delivery unconfirmed. You can share the brief directly below.",
      );
      setDraft(brief);
    } finally {
      setBusy(false);
      window.turnstile?.reset();
    }
  }
  return (
    <section id="contact">
      <div className="wrap space split">
        <div>
          <span className="kicker">Contact</span>
          <h2>
            Tell us about
            <br />
            your project.
          </h2>
          <p>
            Share the problem you want to solve, your timeline and a rough
            budget. The initial consultation is free.
          </p>
          {address ? (
            <p>
              <a href={`mailto:${address}`} className="textlink">
                {address}
              </a>
            </p>
          ) : !key ? (
            <p className="fine">
              Our business inbox is being set up. You can prepare and copy a
              project brief below, but enquiries cannot be sent from this page yet.
            </p>
          ) : null}
        </div>
        <form
          onSubmit={submit}
          onChange={() => {
            setDraft("");
            setMessage("");
          }}
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <label>
              Name
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={90}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Work email
              <input
                type="email"
                required
                name="email"
                autoComplete="email"
                maxLength={240}
              />
            </label>
          </div>
          <label>
            Service
            <select
              name="service"
              value={topic}
              onChange={(e) => quote(e.target.value)}
            >
              <option value="">Help me choose</option>
              {[
                ...services.map((s) => s.name),
                ...plans.map((p) => p[0] + " website"),
                "Ongoing support",
                "Technical consultancy",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Project details
            <textarea
              required
              name="message"
              minLength={10}
              maxLength={3000}
              rows={4}
            />
          </label>
          <p className="fine">
            {!key &&
              (address
                ? "This opens your email app with your enquiry filled in, ready to send. "
                : "This prepares a local draft only; nothing is submitted. ")}
            <button type="button" className="underline" onClick={privacy}>
              Privacy notice
            </button>
          </p>
          {key && (
            <div
              className="cf-turnstile"
              data-sitekey={key}
              data-size="flexible"
            />
          )}
          <button disabled={busy} className="btn">
            {busy
              ? "Submitting…"
              : key
                ? "Send enquiry"
                : address
                  ? "Email my enquiry"
                  : "Prepare project brief"}{" "}
            <ArrowUpRight />
          </button>
          <div role="status">{message}</div>
          {draft && (
            <div>
              <label>
                {address
                  ? "Copy this brief and send it to " + address
                  : "Copy your project brief for later"}
                <textarea ref={result} readOnly value={draft} />
              </label>
              <div className="flex flex-wrap gap-5">
                <button
                  type="button"
                  className="textlink"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(draft);
                      setMessage("Brief copied. Paste it into your message.");
                    } catch {
                      result.current?.select();
                      setMessage("Use your device’s copy command.");
                    }
                  }}
                >
                  Copy brief <Copy size={18} />
                </button>
                {address && (
                  <a className="textlink" href={mailto(draft)}>
                    Open email app <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
