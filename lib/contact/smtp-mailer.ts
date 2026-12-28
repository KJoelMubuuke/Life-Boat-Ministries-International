import nodemailer from "nodemailer";
import type { Mailer } from "./send-message";

/** Adapter: sends messages by SMTP, using settings from the environment. */
export function smtpMailer(): Mailer {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_RECIPIENT } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  const port = Number(SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  return {
    async send({ name, email, subject, body }) {
      await transporter.sendMail({
        from: SMTP_FROM || SMTP_USER,
        to: CONTACT_RECIPIENT || SMTP_USER,
        replyTo: email,
        subject: `[Website Contact] ${subject}`,
        text: `New message from the Life Boat Ministries International website\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${body}`,
      });
    },
  };
}
