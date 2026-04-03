import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const { name, email, phone, services, message } = req.body as {
    name?: string;
    email?: string;
    phone?: string;
    services?: string | string[];
    message?: string;
  };

  if (!name || !email) {
    res.status(400).json({ error: "Name and email are required." });
    return;
  }

  const gmailUser = process.env["GMAIL_USER"];
  const gmailPass = process.env["GMAIL_APP_PASSWORD"];

  if (!gmailUser || !gmailPass) {
    logger.warn("Email credentials not configured — GMAIL_USER / GMAIL_APP_PASSWORD missing");
    res.status(503).json({ error: "Email service not configured." });
    return;
  }

  const servicesList = Array.isArray(services)
    ? services.join(", ")
    : services || "Not specified";

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
      <div style="background: #253252; padding: 24px 32px;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px;">New Bid Request from AGP Contractors Website</h1>
      </div>
      <div style="padding: 32px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #253252; width: 160px;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #374151;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #253252;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #374151;"><a href="mailto:${email}" style="color: #BB3726;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #253252;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #374151;">${phone || "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #253252;">Services</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #374151;">${servicesList}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #253252; vertical-align: top;">Message</td>
            <td style="padding: 10px 0; color: #374151; white-space: pre-wrap;">${message || "No message provided"}</td>
          </tr>
        </table>
      </div>
      <div style="background: #f9fafb; padding: 16px 32px; font-size: 12px; color: #9ca3af;">
        Sent from agpcontractors.com contact form
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"AGP Contractors Website" <${gmailUser}>`,
      to: ["agp@agpcontractors.com", "lori.bingham@agpcontractors.com"],
      replyTo: email,
      subject: `New Bid Request from ${name}`,
      html,
    });

    logger.info({ name, email }, "Contact form submitted successfully");
    res.json({ success: true });
  } catch (err) {
    logger.error({ err }, "Failed to send contact form email");
    res.status(500).json({ error: "Failed to send email. Please try again." });
  }
});

router.post("/bid", async (req, res) => {
  const { firstName, lastName, company, email, phone, services, location, units, timeline, notes } = req.body as {
    firstName?: string;
    lastName?: string;
    company?: string;
    email?: string;
    phone?: string;
    services?: string[];
    location?: string;
    units?: string;
    timeline?: string;
    notes?: string;
  };

  if (!firstName || !email || !phone || !company) {
    res.status(400).json({ error: "First name, company, email, and phone are required." });
    return;
  }

  const gmailUser = process.env["GMAIL_USER"];
  const gmailPass = process.env["GMAIL_APP_PASSWORD"];

  if (!gmailUser || !gmailPass) {
    logger.warn("Email credentials not configured — GMAIL_USER / GMAIL_APP_PASSWORD missing");
    res.status(503).json({ error: "Email service not configured." });
    return;
  }

  const fullName = `${firstName} ${lastName || ""}`.trim();
  const servicesList = services && services.length > 0 ? services.join(", ") : "Not specified";

  const unitLabels: Record<string, string> = {
    "1-5": "1–5 homes",
    "6-20": "6–20 homes",
    "21-50": "21–50 homes",
    "50+": "50+ homes",
  };
  const timelineLabels: Record<string, string> = {
    asap: "ASAP — ready to start",
    "1-3mo": "1–3 months",
    "3-6mo": "3–6 months",
    "6mo+": "6+ months out",
  };

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;font-weight:bold;color:#253252;width:180px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#374151;">${value}</td>
    </tr>`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
      <div style="background:#253252;padding:24px 32px;">
        <h1 style="color:#ffffff;margin:0;font-size:20px;">New Bid Request — AGP Contractors</h1>
      </div>
      <div style="padding:32px;">
        <table style="width:100%;border-collapse:collapse;">
          ${row("Name", fullName)}
          ${row("Company / Builder", company)}
          ${row("Email", `<a href="mailto:${email}" style="color:#BB3726;">${email}</a>`)}
          ${row("Phone", phone)}
          ${row("Services Needed", servicesList)}
          ${row("Project Location", location || "Not specified")}
          ${row("Number of Homes", units ? (unitLabels[units] ?? units) : "Not specified")}
          ${row("Estimated Timeline", timeline ? (timelineLabels[timeline] ?? timeline) : "Not specified")}
          <tr>
            <td style="padding:10px 0;font-weight:bold;color:#253252;vertical-align:top;">Additional Notes</td>
            <td style="padding:10px 0;color:#374151;white-space:pre-wrap;">${notes || "None"}</td>
          </tr>
        </table>
      </div>
      <div style="background:#f9fafb;padding:16px 32px;font-size:12px;color:#9ca3af;">
        Submitted via the Bid Request form on agpcontractors.com
      </div>
    </div>
  `;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPass },
  });

  try {
    await transporter.sendMail({
      from: `"AGP Contractors Website" <${gmailUser}>`,
      to: ["agp@agpcontractors.com", "lori.bingham@agpcontractors.com"],
      replyTo: email,
      subject: `Bid Request — ${fullName} at ${company}`,
      html,
    });
    logger.info({ fullName, company, email }, "Bid request submitted successfully");
    res.json({ success: true });
  } catch (err) {
    logger.error({ err }, "Failed to send bid request email");
    res.status(500).json({ error: "Failed to send email. Please try again." });
  }
});

export default router;
