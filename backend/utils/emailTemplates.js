const wrapTemplate = ({ title, intro, ctaLabel, ctaUrl, outro }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; background: #f6f1eb; padding: 32px;">
      <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 18px; padding: 32px; color: #1f2937;">
        <p style="margin: 0 0 12px; font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: #b45309;">
          ALLANTECH
        </p>
        <h1 style="margin: 0 0 16px; font-size: 28px;">${title}</h1>
        <p style="margin: 0 0 24px; line-height: 1.7;">${intro}</p>
        <a href="${ctaUrl}" style="display: inline-block; background: #c2410c; color: #ffffff; text-decoration: none; padding: 14px 22px; border-radius: 999px; font-weight: 700;">
          ${ctaLabel}
        </a>
        <p style="margin: 24px 0 0; line-height: 1.7;">${outro}</p>
      </div>
    </div>
  `;

  const text = `${title}\n\n${intro}\n\n${ctaLabel}: ${ctaUrl}\n\n${outro}`;

  return { html, text };
};

const buildVerificationEmail = ({ username, verificationUrl }) =>
  wrapTemplate({
    title: "Verify your email",
    intro: `Hello ${username}, thanks for joining ALLANTECH. Please verify your email address to activate your account.`,
    ctaLabel: "Verify Email",
    ctaUrl: verificationUrl,
    outro:
      "If you did not create this account, you can safely ignore this email.",
  });

const buildPasswordResetEmail = ({ username, resetUrl }) =>
  wrapTemplate({
    title: "Reset your password",
    intro: `Hello ${username}, we received a request to reset your ALLANTECH password. This link will expire in 30 minutes.`,
    ctaLabel: "Reset Password",
    ctaUrl: resetUrl,
    outro:
      "If you did not request a password reset, you can ignore this email and your password will stay unchanged.",
  });

module.exports = {
  buildVerificationEmail,
  buildPasswordResetEmail,
};
