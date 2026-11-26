import { Resend } from 'resend';

function decodeValidatorEntities(value = '') {
  return String(value)
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactEmail(contact) {
  const apiKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.OWNER_EMAIL;
  const mailFrom = process.env.MAIL_FROM || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.');
  }

  if (!ownerEmail) {
    throw new Error('OWNER_EMAIL is not configured.');
  }

  const resend = new Resend(apiKey);

  const plainName = decodeValidatorEntities(contact.name);
  const plainEmail = decodeValidatorEntities(contact.email);
  const plainSubject = decodeValidatorEntities(contact.subject);
  const plainMessage = decodeValidatorEntities(contact.message);
  const timestamp = (contact.createdAt ? new Date(contact.createdAt) : new Date()).toISOString();

  const safeName = escapeHtml(plainName);
  const safeEmail = escapeHtml(plainEmail);
  const safeSubject = escapeHtml(plainSubject);
  const safeMessage = escapeHtml(plainMessage).replace(/\r?\n/g, '<br />');
  const safeTimestamp = escapeHtml(timestamp);

  const html = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #060b14; color: #f1f5f9; padding: 24px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #0c1424; border: 1px solid #1b2840; border-radius: 12px; padding: 24px;">
        <p style="margin: 0 0 8px 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #38bdf8;">
          Portfolio Contact Form
        </p>
        <h2 style="margin: 0 0 20px 0; font-size: 20px; color: #f1f5f9;">
          ${safeSubject}
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; width: 96px; vertical-align: top;">Name</td>
            <td style="padding: 8px 0; color: #f1f5f9;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">Email</td>
            <td style="padding: 8px 0; color: #38bdf8;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">Timestamp</td>
            <td style="padding: 8px 0; color: #94a3b8; font-family: monospace;">${safeTimestamp}</td>
          </tr>
        </table>
        <div style="border-top: 1px solid #1b2840; padding-top: 16px;">
          <p style="margin: 0 0 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8;">
            Message
          </p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #f1f5f9;">
            ${safeMessage}
          </p>
        </div>
      </div>
    </div>
  `.trim();

  const text = [
    'New Portfolio Contact Message',
    `Name: ${plainName}`,
    `Email: ${plainEmail}`,
    `Subject: ${plainSubject}`,
    `Timestamp: ${timestamp}`,
    '',
    'Message:',
    plainMessage,
  ].join('\n');

  const { data, error } = await resend.emails.send({
    from: mailFrom,
    to: ownerEmail,
    replyTo: plainEmail,
    subject: `New portfolio message: ${plainSubject}`,
    html,
    text,
  });

  if (error) {
    throw new Error(error.message || 'Resend API request failed.');
  }

  return data;
}
