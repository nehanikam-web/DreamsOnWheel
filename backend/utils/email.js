let transporter;

const isConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

// Sends an email. It NEVER throws: a failed email must not break a booking.
// If SMTP is not configured, the email is only printed in the terminal (demo mode).
async function sendEmail({ to, subject, html }) {
  if (!to) return { skipped: true };

  if (!isConfigured()) {
    console.log(`[email demo mode] To: ${to} | Subject: ${subject}`);
    return { demo: true };
  }

  try {
    if (!transporter) {
      const nodemailer = require('nodemailer'); // loaded only when needed
      const port = Number(process.env.SMTP_PORT || 587);
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
    }
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('Email failed:', err.message);
    return { failed: true };
  }
}

module.exports = { sendEmail, isConfigured };
