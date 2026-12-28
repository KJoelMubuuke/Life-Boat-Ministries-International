import { readMessage, type ContactMessage } from "./message";

/** Port: delivers a message to the church. Null when email is not set up. */
export type Mailer = { send(message: ContactMessage): Promise<void> } | null;

export type Result = { status: number; ok: boolean; error?: string };

const UNAVAILABLE = "We could not send your message. Please call or email us instead.";

/** Reports success only when the message was really handed to the mail server. */
export async function sendMessage(form: Parameters<typeof readMessage>[0], mailer: Mailer): Promise<Result> {
  const checked = readMessage(form);
  if ("error" in checked) return { status: 400, ok: false, error: checked.error };

  if (!mailer) {
    console.error("Contact form: SMTP_HOST, SMTP_USER and SMTP_PASS are not set.");
    return { status: 503, ok: false, error: UNAVAILABLE };
  }
  try {
    await mailer.send(checked.message);
    return { status: 200, ok: true };
  } catch (error) {
    console.error("Contact form: could not send the message.", error);
    return { status: 502, ok: false, error: UNAVAILABLE };
  }
}
