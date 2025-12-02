# Email Configuration & Setup

## Overview

When students sign up for EduBridge, they automatically receive a professional welcome email with their login credentials:
- **EduBridge ID**: A unique identifier in the format `edu######` (e.g., `edu123456`)
- **Password**: A randomly generated secure password

The email is sent from `seantinashenyakutira@gmail.com` with professional branding including the CairoAI logo.

## Email Service Setup

### Using Resend

This application uses **Resend** as the email service provider.

#### Steps to Configure:

1. **Sign up for Resend**
   - Visit: https://resend.com
   - Create an account and verify your email domain
   - For development, you can use the default sandbox domain

2. **Get Your API Key**
   - Go to https://resend.com/api-keys
   - Create a new API key
   - Copy the key (looks like: `re_xxxxxxxxxxxxxxxxxxxxxxxxxx`)

3. **Add to Environment Variables**
   - Create or update `.env.local` in your project root:
   ```
   RESEND_API_KEY=re_your_api_key_here
   ```

4. **Update Sender Email** (if needed)
   - Edit `/lib/email/sendEmail.ts`
   - Change the `from` field to your verified email

### Without Email Service (Development)

If you don't have Resend configured, the application will:
- ✅ Still create the user account successfully
- ✅ Log credentials to console for development
- ❌ Not send actual emails (this is normal for development)

Credentials will be displayed in your development server logs:
```
Credentials for user@example.com : { eduBridgeId: 'edu123456', password: 'GeneratedPassword123!' }
```

## Email Template

The welcome email includes:

### Header Section
- CairoAI logo (embedded SVG)
- "Welcome to EduBridge" heading
- Professional blue gradient background

### Content Section
- Personalized greeting with student name
- Clear explanation of account creation
- Credentials box with:
  - **EduBridge ID**: Prominently displayed in monospace font
  - **Password**: Highlighted for easy reference
- Security notice about keeping credentials safe
- Call-to-action to login and explore programs

### Footer Section
- "Thank You" message
- "Best regards, Admissions Team" signature
- EduBridge branding
- Automated email disclaimer

## Email Styling Features

✅ **Responsive Design**: Works on mobile and desktop clients
✅ **Professional Layout**: Clean, organized information hierarchy
✅ **Brand Integration**: CairoAI logo and color scheme
✅ **Accessibility**: High contrast colors, clear typography
✅ **Security Messaging**: Emphasizes protecting credentials

## Testing Email Functionality

### In Development

1. **With Resend API Key Set**:
   ```bash
   # Signup will send real emails
   curl -X POST http://localhost:3000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{
       "firstName": "John",
       "lastName": "Doe",
       "email": "student@example.com",
       "password": "Test123!",
       "department": "Computer Science"
     }'
   ```

2. **Without API Key**:
   - Check server logs for credentials
   - Credentials appear in terminal output

### Email Content Verification

The email template is generated in `/lib/email/sendEmail.ts` with:
- Static HTML/CSS for maximum compatibility
- Inline styles (no external stylesheets)
- Embedded logo (no external image URLs)
- Monospace font for credentials

## Troubleshooting

### Email Not Sending

**Issue**: "Error: Missing API key"
- **Solution**: Ensure `RESEND_API_KEY` is set in `.env.local`

**Issue**: Email goes to spam
- **Solution**: Verify sender domain in Resend console
- Add SPF/DKIM records for your domain

**Issue**: Email appears with broken styling
- **Solution**: Most email clients use CSS - verify in Resend dashboard preview

### API Errors

If signup API returns an error but account was created:
- Check if email service is configured properly
- Verify network connectivity
- Check Resend API key validity

## File Structure

```
lib/
  email/
    sendEmail.ts          # Email service and template generation
  utils/
    eduBridgeId.ts        # ID generation utility
  
app/
  api/
    auth/
      signup/
        route.ts          # Signup endpoint (sends email)
```

## Related Files

- **Email Service**: `/lib/email/sendEmail.ts`
- **Signup API**: `/app/api/auth/signup/route.ts`
- **ID Generator**: `/lib/utils/eduBridgeId.ts`
- **Prisma Schema**: `/prisma/schema.prisma` (User model)

## Future Enhancements

Possible improvements:
- [ ] Email template customization via admin panel
- [ ] Sender email customization per institution
- [ ] Email logo upload in admin settings
- [ ] Welcome email scheduling/delay options
- [ ] Email unsubscribe functionality
- [ ] Password reset email template
- [ ] Account confirmation email

## Security Notes

⚠️ **Important Considerations**:

1. **Passwords**: Randomly generated and hashed with bcryptjs before storage
2. **Email Verification**: Currently auto-verified on signup (can add SMTP verification)
3. **Credentials in Email**: Safe practice for automated systems with strong password generation
4. **API Key**: Never commit `RESEND_API_KEY` to version control

## Support

For Resend-related issues, visit:
- Documentation: https://resend.com/docs
- Status: https://status.resend.com
- Support: https://resend.com/help
