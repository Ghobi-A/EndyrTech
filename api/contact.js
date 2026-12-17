// Vercel Node function. Only the site key belongs in the browser.
export default async function contact(req, res) {
  const finish = (status) => res.status(status).json({ ok: status === 200 });
  if (req.method !== "POST") return finish(405);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    return finish(415);
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, TURNSTILE_SECRET_KEY } =
    process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO || !TURNSTILE_SECRET_KEY)
    return finish(503);
  const {
    name,
    email,
    message,
    service,
    "cf-turnstile-response": token,
  } = req.body || {};
  if (
    ![name, email, message, service, token].every(
      (v) => typeof v === "string",
    ) ||
    !name.trim() ||
    name.length > 90 ||
    email.length > 240 ||
    service.length > 80 ||
    !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email) ||
    message.trim().length < 10 ||
    message.length > 3000 ||
    !token ||
    token.length > 2048
  )
    return finish(400);
  try {
    const challenge = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: TURNSTILE_SECRET_KEY,
          response: token,
        }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!challenge.ok || !(await challenge.json()).success) return finish(403);
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        subject: "Endyr Tech project enquiry",
        reply_to: email,
        text: [name, email, service || "General enquiry", message].join("\n\n"),
      }),
      signal: AbortSignal.timeout(6500),
    });
    return finish(result.ok && (await result.json()).id ? 200 : 502);
  } catch {
    return finish(502);
  }
}
