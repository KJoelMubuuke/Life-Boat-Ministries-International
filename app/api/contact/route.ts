import { sendMessage } from "@/lib/contact/send-message";
import { smtpMailer } from "@/lib/contact/smtp-mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return Response.json({ ok: false, error: "Invalid form." }, { status: 400 });

  const { status, ...result } = await sendMessage(form, smtpMailer());
  return Response.json(result, { status });
}
