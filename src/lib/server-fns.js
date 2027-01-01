import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const INBOX = "favoursdesign@gmail.com";

const esc = (value) =>
  String(value ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

// Emails a stored enquiry to Favour's inbox. The recipient is fixed here, never taken from the caller.
export const emailContactMessage = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44().asServiceRole;
    const m = await base44.entities.ContactMessage.get(data.id);
    if (!m) return { sent: false };

    const lines = [
      `Name: ${m.name}`,
      `Email: ${m.email}`,
      `Project: ${m.project_type}`,
      "",
      m.message,
    ];

    await base44.integrations.Core.SendEmail({
      to: INBOX,
      from_name: "Favour's Design",
      subject: `New enquiry from ${m.name} · ${m.project_type}`,
      text: lines.join("\n"),
      html: `<h2>New enquiry</h2>
        <p><strong>Name:</strong> ${esc(m.name)}<br/>
        <strong>Email:</strong> ${esc(m.email)}<br/>
        <strong>Project:</strong> ${esc(m.project_type)}</p>
        <p style="white-space:pre-line">${esc(m.message)}</p>`,
      category: "transactional",
    });

    return { sent: true };
  });