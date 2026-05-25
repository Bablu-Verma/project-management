import { config } from "../config/app.config";

const getResendTransport = async () => {
  const { Resend } = await import("resend");
  return new Resend(config.RESEND_API_KEY);
};

const getFromEmail = () => {
  if (config.RESEND_FROM_EMAIL) {
    return `TeamSync <${config.RESEND_FROM_EMAIL}>`;
  }
  return "TeamSync <onboarding@resend.dev>";
};

export const sendResetPasswordEmail = async (
  email: string,
  resetLink: string,
  name: string
) => {
  console.log(`[DEV] Reset password link for ${email}: ${resetLink}`);

  if (!config.RESEND_API_KEY || config.NODE_ENV === "development") {
    return;
  }

  try {
    const resend = await getResendTransport();

    const { error } = await resend.emails.send({
      from: getFromEmail(),
      to: email,
      subject: "Reset Your TeamSync Password",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5; }
            .container { max-width: 480px; margin: 40px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
            .header { background: #000; padding: 32px 24px; text-align: center; }
            .header h1 { color: #fff; margin: 0; font-size: 24px; }
            .body { padding: 32px 24px; }
            .body p { color: #52525b; line-height: 1.6; margin: 0 0 16px; font-size: 15px; }
            .body .name { font-weight: 600; color: #18181b; }
            .btn { display: inline-block; background: #000; color: #fff !important; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 15px; margin: 8px 0 16px; }
            .footer { padding: 24px; text-align: center; border-top: 1px solid #e4e4e7; }
            .footer p { color: #a1a1aa; font-size: 12px; margin: 4px 0; }
            .link-text { color: #a1a1aa; font-size: 13px; word-break: break-all; margin-top: 16px !important; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>TeamSync</h1>
            </div>
            <div class="body">
              <p class="name">Hi ${name},</p>
              <p>We received a request to reset your TeamSync password. Click the button below to set a new password.</p>
              <p style="text-align: center;">
                <a href="${resetLink}" class="btn">Reset Password</a>
              </p>
              <p>If you did not request this, please ignore this email. Your password will remain unchanged.</p>
              <p class="link-text">Or copy this link: ${resetLink}</p>
              <p>This link will expire in 15 minutes.</p>
            </div>
            <div class="footer">
              <p>&copy; 2025 TeamSync. All rights reserved.</p>
              <p>Project Management Platform</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
    }
  } catch (error) {
    console.error("Email service error:", error);
  }
};

export const sendOtpEmail = async (
  email: string,
  otp: string,
  name: string
) => {
  console.log(`[DEV] OTP for ${email}: ${otp}`);

  if (!config.RESEND_API_KEY || config.NODE_ENV === "development") {
    return;
  }

  try {
    const resend = await getResendTransport();

    const { error } = await resend.emails.send({
      from: getFromEmail(),
      to: email,
      subject: "Verify your TeamSync email",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5; }
            .container { max-width: 480px; margin: 40px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
            .header { background: #000; padding: 32px 24px; text-align: center; }
            .header h1 { color: #fff; margin: 0; font-size: 24px; }
            .body { padding: 32px 24px; }
            .body p { color: #52525b; line-height: 1.6; margin: 0 0 16px; font-size: 15px; }
            .otp-box { background: #f4f4f5; border-radius: 8px; padding: 24px; text-align: center; margin: 24px 0; }
            .otp-code { font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #18181b; }
            .footer { padding: 24px; text-align: center; border-top: 1px solid #e4e4e7; }
            .footer p { color: #a1a1aa; font-size: 12px; margin: 4px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>TeamSync</h1>
            </div>
            <div class="body">
              <p class="name">Hi ${name},</p>
              <p>Thank you for signing up! Please use the OTP below to verify your email address.</p>
              <div class="otp-box">
                <div class="otp-code">${otp}</div>
              </div>
              <p>This OTP is valid for 10 minutes. If you did not request this, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>&copy; 2025 TeamSync. All rights reserved.</p>
              <p>Project Management Platform</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
    }
  } catch (error) {
    console.error("Email service error:", error);
  }
};

export const sendInviteEmail = async (
  email: string,
  inviteLink: string,
  workspaceName: string,
  invitedByName: string
) => {
  console.log(`[DEV] Invite email for ${email}: ${inviteLink}`);

  if (!config.RESEND_API_KEY || config.NODE_ENV === "development") {
    return;
  }

  try {
    const resend = await getResendTransport();

    const { error } = await resend.emails.send({
      from: getFromEmail(),
      to: email,
      subject: `${invitedByName} invited you to join ${workspaceName} on TeamSync`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5; }
            .container { max-width: 480px; margin: 40px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
            .header { background: #000; padding: 32px 24px; text-align: center; }
            .header h1 { color: #fff; margin: 0; font-size: 24px; }
            .body { padding: 32px 24px; }
            .body p { color: #52525b; line-height: 1.6; margin: 0 0 16px; font-size: 15px; }
            .btn { display: inline-block; background: #000; color: #fff; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; margin: 16px 0; }
            .footer { padding: 24px; text-align: center; border-top: 1px solid #e4e4e7; }
            .footer p { color: #a1a1aa; font-size: 12px; margin: 4px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>TeamSync</h1>
            </div>
            <div class="body">
              <p>Hi,</p>
              <p><strong>${invitedByName}</strong> invited you to join <strong>${workspaceName}</strong> on TeamSync.</p>
              <p>Click the button below to accept the invitation and join the workspace.</p>
              <div style="text-align: center;">
                <a href="${inviteLink}" class="btn">Accept Invitation</a>
              </div>
              <p>If you did not expect this invitation, you can ignore this email.</p>
            </div>
            <div class="footer">
              <p>&copy; 2025 TeamSync. All rights reserved.</p>
              <p>Project Management Platform</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
    }
  } catch (error) {
    console.error("Email service error:", error);
  }
};
