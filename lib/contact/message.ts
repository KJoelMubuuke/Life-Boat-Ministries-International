/** A message from the contact form that has been checked. */
export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  body: string;
};

const LIMITS = { name: 100, email: 254, subject: 150, body: 5000 };

type Form = { get(name: string): unknown };

/** Checks the form. Returns the message, or what the visitor should correct. */
export function readMessage(form: Form): { message: ContactMessage } | { error: string } {
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const oneLine = (name: string) => text(name).replace(/\s+/g, " ");

  const message = {
    name: oneLine("name"),
    email: oneLine("email"),
    subject: oneLine("subject") || "Contact from website",
    body: text("message"),
  };

  if (!message.name || !message.email || !message.body) {
    return { error: "Name, email, and message are required." };
  }
  if (!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(message.email)) {
    return { error: "Please enter a valid email address." };
  }
  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).find(
    (field) => message[field].length > LIMITS[field]
  );
  if (tooLong) {
    return { error: `The ${tooLong === "body" ? "message" : tooLong} is too long.` };
  }
  return { message };
}
