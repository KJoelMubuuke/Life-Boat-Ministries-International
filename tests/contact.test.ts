import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readMessage } from "../lib/contact/message";
import { sendMessage } from "../lib/contact/send-message";

function form(changes: Record<string, string> = {}) {
  const data = new FormData();
  const values = { name: "Sarah", email: "sarah@example.com", subject: "Visit", message: "Hello", ...changes };
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
}

beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));
afterEach(() => vi.restoreAllMocks());

describe("reading the form", () => {
  it("accepts a complete message and gives it a default subject", () => {
    expect(readMessage(form({ subject: " " }))).toEqual({
      message: { name: "Sarah", email: "sarah@example.com", subject: "Contact from website", body: "Hello" },
    });
  });

  it.each<Record<string, string>>([{ name: "" }, { email: "" }, { message: "  " }, { email: "not-an-email" }, { email: "a@b.com, c@d.com" }, { message: "x".repeat(5001) }])(
    "refuses %o",
    (changes) => expect(readMessage(form(changes))).toHaveProperty("error")
  );

  it("keeps the subject on one line, so extra email headers cannot be added", () => {
    expect(readMessage(form({ subject: "Hi\r\nBcc: x@example.com" }))).toMatchObject({
      message: { subject: "Hi Bcc: x@example.com" },
    });
  });
});

describe("sending", () => {
  it("reports success after the message is sent", async () => {
    const send = vi.fn(async () => {});
    expect(await sendMessage(form(), { send })).toEqual({ status: 200, ok: true });
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ email: "sarah@example.com", body: "Hello" }));
  });

  it("never claims success when email is not set up", async () => {
    expect(await sendMessage(form(), null)).toMatchObject({ status: 503, ok: false });
  });

  it("never claims success when the mail server fails", async () => {
    const send = vi.fn(async () => Promise.reject(new Error("connection refused")));
    expect(await sendMessage(form(), { send })).toMatchObject({ status: 502, ok: false });
  });
});
