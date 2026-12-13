// Contact form handler. Cloudflare serves every other request straight from ./public
// (assets.run_worker_first in wrangler.jsonc sends only /api/* here), so this code
// runs only when someone submits the form.
//
// Flow: check the fields, verify the Turnstile token, then email the message to
// CONTACT_TO through the Email Service binding, with Reply-To set to the sender.
// Sending to a verified destination address is free on every plan.

const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return reply(request, 405, { ok: false, error: "Use the form on /contact/." });
      }
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleContact(request, env) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, { ok: false, error: "Could not read the form." });
  }

  // Honeypot: a field real visitors never see. Bots that fill it get a fake success.
  if ((form.get("website") || "").toString().trim()) {
    return reply(request, 200, { ok: true });
  }

  const name = (form.get("name") || "").toString().trim();
  const email = (form.get("email") || "").toString().trim();
  const message = (form.get("message") || "").toString().trim();
  const token = (form.get("cf-turnstile-response") || "").toString();

  if (!name || !email || !message) {
    return reply(request, 400, { ok: false, error: "Please fill in your name, email and message." });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return reply(request, 400, { ok: false, error: "That's a bit long. Please shorten your message." });
  }
  if (!EMAIL_RE.test(email)) {
    return reply(request, 400, { ok: false, error: "That email address doesn't look right." });
  }
  if (!token) {
    return reply(request, 400, { ok: false, error: "Please complete the check above the Send button." });
  }

  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: token,
      remoteip: request.headers.get("CF-Connecting-IP") || "",
    }),
  }).then((r) => r.json()).catch(() => ({ success: false }));
  if (!verify.success) {
    return reply(request, 403, { ok: false, error: "The spam check failed. Please reload the page and try again." });
  }

  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM, name: "abhishekdp.com contact form" },
      to: env.CONTACT_TO,
      replyTo: { email, name },
      subject: `Contact form: ${name.replace(/[\r\n]+/g, " ")}`,
      text: `From: ${name} <${email}>\n\n${message}\n\n--\nSent from the contact form on abhishekdp.com. Reply to this email to answer ${name}.`,
    });
  } catch (err) {
    console.error("contact email failed", err);
    return reply(request, 502, { ok: false, error: "Your message couldn't be sent just now. Please try again later." });
  }

  return reply(request, 200, { ok: true });
}

// JSON for the page's script; a redirect back to the page when JavaScript is off.
function reply(request, status, body) {
  const wantsJson = (request.headers.get("Accept") || "").includes("application/json");
  if (wantsJson) {
    return Response.json(body, {
      status,
      headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    });
  }
  const target = body.ok ? "/contact/?sent=1" : `/contact/?error=${encodeURIComponent(body.error)}`;
  return new Response(null, { status: 303, headers: { Location: target, "Cache-Control": "no-store" } });
}
