/**
 * Transactional email via Resend's HTTP API (no SDK dependency).
 *
 * Without RESEND_API_KEY the reset link is written to the server log, so the
 * flow stays fully testable locally. RESEND_FROM must be a sender on a domain
 * verified in Resend (the default is Resend's test sender).
 */
export async function sendPasswordResetEmail({
  to,
  url,
  name,
}: {
  to: string;
  url: string;
  name?: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || "GreenBasket <onboarding@resend.dev>";

  if (!apiKey) {
    console.log(`[auth] Password reset link for ${to}: ${url}`);
    return;
  }

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#15182B">
      <h2 style="margin:0 0 12px">Reset your GreenBasket password</h2>
      <p>Hi${name ? ` ${name}` : ""}, we received a request to reset your password.</p>
      <p style="margin:24px 0">
        <a href="${url}" style="background:#FFB81C;color:#15182B;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600">
          Set a new password
        </a>
      </p>
      <p style="font-size:14px;color:#555">If you did not ask for this, you can ignore this email. The link expires after one hour and works once.</p>
      <p style="font-size:12px;color:#777;word-break:break-all">Or paste this link in your browser:<br />${url}</p>
    </div>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: "Reset your GreenBasket password",
        html,
      }),
    });
    if (!response.ok) {
      console.error(
        `[auth] Resend rejected the reset email (${response.status}); link for ${to}: ${url}`,
      );
    }
  } catch (error) {
    console.error(
      `[auth] Could not send the reset email; link for ${to}: ${url}`,
      error,
    );
  }
}
