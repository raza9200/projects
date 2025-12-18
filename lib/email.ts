import nodemailer from 'nodemailer';

// Create reusable transporter for Hostinger SMTP
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.hostinger.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // For Hostinger compatibility
  },
});

// Verify transporter configuration
export async function verifyEmailConnection() {
  try {
    await transporter.verify();
    console.log('✅ Email server is ready to send messages');
    return true;
  } catch (error) {
    console.error('❌ Email server connection failed:', error);
    return false;
  }
}

// Send verification email
export async function sendVerificationEmail(email: string, code: string, name?: string) {
  const mailOptions = {
    from: process.env.EMAIL_FROM || 'VOGUE <noreply@vogue.com>',
    to: email,
    subject: 'Verify Your VOGUE Account',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="padding: 40px 40px 20px; text-align: center;">
                      <h1 style="margin: 0; font-size: 32px; font-weight: 700; color: #111827;">VOGUE</h1>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 20px 40px;">
                      <h2 style="margin: 0 0 16px; font-size: 24px; font-weight: 600; color: #111827;">
                        ${name ? `Hi ${name},` : 'Hello,'}
                      </h2>
                      <p style="margin: 0 0 24px; font-size: 16px; line-height: 24px; color: #6b7280;">
                        Thank you for signing up for VOGUE! To complete your registration, please verify your email address using the code below:
                      </p>
                      
                      <!-- Verification Code -->
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td align="center" style="padding: 24px 0;">
                            <div style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); padding: 20px 40px; border-radius: 8px; display: inline-block;">
                              <span style="font-size: 32px; font-weight: 700; color: #ffffff; letter-spacing: 8px; font-family: monospace;">
                                ${code}
                              </span>
                            </div>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 24px 0 0; font-size: 16px; line-height: 24px; color: #6b7280;">
                        This code will expire in 24 hours. If you didn't create an account with VOGUE, you can safely ignore this email.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="padding: 20px 40px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0; font-size: 14px; color: #9ca3af;">
                        © ${new Date().getFullYear()} VOGUE. All rights reserved.
                      </p>
                      <p style="margin: 8px 0 0; font-size: 14px; color: #9ca3af;">
                        Fashion that defines your style
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
    text: `
Hi ${name || 'there'},

Thank you for signing up for VOGUE! To complete your registration, please verify your email address using the code below:

Verification Code: ${code}

This code will expire in 24 hours. If you didn't create an account with VOGUE, you can safely ignore this email.

© ${new Date().getFullYear()} VOGUE. All rights reserved.
Fashion that defines your style
    `.trim(),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Verification email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send verification email:', error);
    return { success: false, error };
  }
}

// Send password reset email
export async function sendPasswordResetEmail(email: string, resetToken: string, name?: string) {
  const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;
  
  const mailOptions = {
    from: process.env.EMAIL_FROM || 'VOGUE <noreply@vogue.com>',
    to: email,
    subject: 'Reset Your VOGUE Password',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="padding: 40px 40px 20px; text-align: center;">
                      <h1 style="margin: 0; font-size: 32px; font-weight: 700; color: #111827;">VOGUE</h1>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 20px 40px;">
                      <h2 style="margin: 0 0 16px; font-size: 24px; font-weight: 600; color: #111827;">
                        ${name ? `Hi ${name},` : 'Hello,'}
                      </h2>
                      <p style="margin: 0 0 24px; font-size: 16px; line-height: 24px; color: #6b7280;">
                        We received a request to reset your password. Click the button below to create a new password:
                      </p>
                      
                      <!-- Reset Button -->
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td align="center" style="padding: 24px 0;">
                            <a href="${resetUrl}" style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); color: #ffffff; padding: 16px 48px; border-radius: 9999px; text-decoration: none; font-size: 16px; font-weight: 600; display: inline-block;">
                              Reset Password
                            </a>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 24px 0 0; font-size: 16px; line-height: 24px; color: #6b7280;">
                        This link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email.
                      </p>
                      
                      <p style="margin: 16px 0 0; font-size: 14px; line-height: 20px; color: #9ca3af;">
                        If the button doesn't work, copy and paste this link into your browser:<br>
                        <a href="${resetUrl}" style="color: #06b6d4; text-decoration: underline;">${resetUrl}</a>
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="padding: 20px 40px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0; font-size: 14px; color: #9ca3af;">
                        © ${new Date().getFullYear()} VOGUE. All rights reserved.
                      </p>
                      <p style="margin: 8px 0 0; font-size: 14px; color: #9ca3af;">
                        Fashion that defines your style
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
    text: `
Hi ${name || 'there'},

We received a request to reset your password. Click the link below to create a new password:

${resetUrl}

This link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email.

© ${new Date().getFullYear()} VOGUE. All rights reserved.
Fashion that defines your style
    `.trim(),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Password reset email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send password reset email:', error);
    return { success: false, error };
  }
}

// Send welcome email (optional)
export async function sendWelcomeEmail(email: string, name?: string) {
  const mailOptions = {
    from: process.env.EMAIL_FROM || 'VOGUE <noreply@vogue.com>',
    to: email,
    subject: 'Welcome to VOGUE!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to VOGUE</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="padding: 40px; text-align: center;">
                      <h1 style="margin: 0 0 24px; font-size: 32px; font-weight: 700; color: #111827;">Welcome to VOGUE!</h1>
                      <p style="margin: 0 0 24px; font-size: 16px; line-height: 24px; color: #6b7280;">
                        ${name ? `Hi ${name},` : 'Hello,'}
                      </p>
                      <p style="margin: 0 0 24px; font-size: 16px; line-height: 24px; color: #6b7280;">
                        Your email has been verified successfully. You're all set to explore our curated collection of timeless fashion pieces.
                      </p>
                      <a href="${process.env.NEXTAUTH_URL}/shop" style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); color: #ffffff; padding: 16px 48px; border-radius: 9999px; text-decoration: none; font-size: 16px; font-weight: 600; display: inline-block; margin: 16px 0;">
                        Start Shopping
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 20px 40px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0; font-size: 14px; color: #9ca3af;">
                        © ${new Date().getFullYear()} VOGUE. All rights reserved.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
    text: `Welcome to VOGUE!

${name ? `Hi ${name},` : 'Hello,'}

Your email has been verified successfully. You're all set to explore our curated collection of timeless fashion pieces.

Visit ${process.env.NEXTAUTH_URL}/shop to start shopping!

© ${new Date().getFullYear()} VOGUE. All rights reserved.`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send welcome email:', error);
    return { success: false, error };
  }
}
