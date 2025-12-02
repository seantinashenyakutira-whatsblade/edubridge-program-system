import { Resend } from 'resend'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export interface SendSignupEmailProps {
  email: string
  firstName: string
  lastName: string
  eduBridgeId: string
  password: string
}

export async function sendSignupEmail({
  email,
  firstName,
  lastName,
  eduBridgeId,
  password
}: SendSignupEmailProps) {
  // If Resend is not configured, log but don't fail
  if (!resend) {
    console.warn('Resend API key not configured. Email not sent.')
    console.log('Credentials for', email, ':', { eduBridgeId, password })
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const result = await resend.emails.send({
      from: 'seantinashenyakutira@gmail.com',
      to: email,
      subject: 'Welcome to EduBridge - Your Account Credentials',
      html: generateSignupEmailHTML({
        firstName,
        lastName,
        eduBridgeId,
        password
      })
    })

    return { success: true, data: result }
  } catch (error) {
    console.error('Failed to send signup email:', error)
    return { success: false, error }
  }
}

function generateSignupEmailHTML({
  firstName,
  lastName,
  eduBridgeId,
  password
}: Omit<SendSignupEmailProps, 'email'>): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          margin: 0;
          padding: 0;
          background-color: #f9fafb;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
          padding: 30px 20px;
          text-align: center;
          color: white;
        }
        .logo-container {
          margin-bottom: 15px;
        }
        .logo {
          max-width: 150px;
          height: auto;
          display: inline-block;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
        }
        .content {
          padding: 40px 30px;
        }
        .greeting {
          font-size: 16px;
          color: #1f2937;
          margin-bottom: 20px;
        }
        .credentials-section {
          background-color: #f3f4f6;
          border-left: 4px solid #1e40af;
          padding: 20px;
          margin: 25px 0;
          border-radius: 4px;
        }
        .credentials-section h3 {
          margin: 0 0 15px 0;
          color: #1e40af;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }
        .credential-item {
          margin-bottom: 12px;
          display: block;
        }
        .credential-label {
          font-weight: 600;
          color: #4b5563;
          font-size: 13px;
          display: block;
          margin-bottom: 4px;
        }
        .credential-value {
          font-family: 'Courier New', monospace;
          background-color: #ffffff;
          padding: 10px 12px;
          border-radius: 4px;
          color: #1e40af;
          font-size: 14px;
          word-break: break-all;
          border: 1px solid #e5e7eb;
        }
        .info-text {
          background-color: #fef3c7;
          border-left: 4px solid #f59e0b;
          padding: 15px;
          margin: 25px 0;
          border-radius: 4px;
          font-size: 14px;
          color: #92400e;
        }
        .info-text strong {
          color: #d97706;
        }
        .footer {
          background-color: #f9fafb;
          padding: 20px 30px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
        }
        .footer p {
          margin: 0;
          font-size: 13px;
          color: #6b7280;
          line-height: 1.8;
        }
        .footer-message {
          font-size: 14px;
          color: #1f2937;
          margin-bottom: 10px;
          font-weight: 500;
        }
        .signature {
          margin-top: 15px;
          font-style: italic;
          color: #4b5563;
          font-weight: 600;
        }
        .divider {
          height: 1px;
          background-color: #e5e7eb;
          margin: 20px 0;
        }
        a {
          color: #1e40af;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo-container">
            <svg class="logo" width="160" height="40" viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="20" r="4" fill="#FFFFFF"/>
              <rect x="20" y="12" width="8" height="16" rx="4" fill="#FFFFFF"/>
              <rect x="32" y="8" width="8" height="24" rx="4" fill="#E0E7FF"/>
              <text x="50" y="26" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#FFFFFF">
                CairoAI
              </text>
            </svg>
          </div>
          <h1>Welcome to EduBridge</h1>
        </div>

        <div class="content">
          <div class="greeting">
            <p>Hello <strong>${firstName} ${lastName}</strong>,</p>
            <p>Thank you for creating your account with EduBridge! We're excited to have you join our learning community.</p>
          </div>

          <p style="color: #374151; font-size: 15px;">Your account has been successfully created. Below are your login credentials:</p>

          <div class="credentials-section">
            <h3>Your Login Credentials</h3>
            <div class="credential-item">
              <span class="credential-label">EduBridge ID:</span>
              <span class="credential-value">${eduBridgeId}</span>
            </div>
            <div class="credential-item">
              <span class="credential-label">Password:</span>
              <span class="credential-value">${password}</span>
            </div>
          </div>

          <div class="info-text">
            <strong>⚠️ Important:</strong> Please keep your credentials secure. We recommend changing your password after your first login.
          </div>

          <p style="color: #4b5563; font-size: 14px; margin-top: 25px;">
            You can now log in to your account and explore programs, submit applications, and track your progress.
          </p>

          <p style="color: #4b5563; font-size: 14px;">
            If you have any questions or need assistance, please don't hesitate to contact our admissions team.
          </p>
        </div>

        <div class="footer">
          <div class="divider"></div>
          <p class="footer-message">Thank You</p>
          <p class="signature">Best regards,<br><strong>Admissions Team</strong><br>EduBridge</p>
          <p style="margin-top: 15px; font-size: 12px; color: #9ca3af;">
            This is an automated email. Please do not reply directly to this message.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}
