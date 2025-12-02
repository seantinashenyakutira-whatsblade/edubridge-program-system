# EduBridge

EduBridge is a comprehensive educational institution application platform built with Next.js 14+, TypeScript, and modern web technologies.

## Features

### 🎓 Core Features
- **Student Signup & Application**: Streamlined student registration with department selection
- **4-Step Application Workflow**: Department selection → Document upload → Q&A → Course selection
- **100+ Courses**: Across 8 different departments
- **Role-Based Dashboards**: Separate interfaces for Students, Lecturers, Finance, HOD, and Admin
- **Admin Control Panel**: Manage staff, teachers, and system settings
- **Staff & Teacher Management**: Admin-controlled onboarding with unique EduBridge IDs

### 📧 Email System
- **Automated Welcome Emails**: Professional emails with credentials sent upon signup
- **EduBridge ID Generation**: Unique identifiers in format `edu######` (e.g., `edu123456`)
- **Professional Templates**: Branded emails with CairoAI logo and company styling
- **Resend Integration**: Reliable email delivery service

### 🔐 Authentication
- **Student Login**: Email-based authentication with password
- **Admin Login**: Special admin panel with credentials (edu123456)
- **Staff Login**: EduBridge ID and password authentication
- **NextAuth.js**: Secure session management
- **Password Security**: bcryptjs hashing for all passwords

### 🎨 Technical Stack
- **Next.js 14.0.0**: App Router with server/client components
- **TypeScript 5.0.0**: Full type safety
- **Tailwind CSS 3.3.0**: Blue and white theme
- **Prisma 5.13.0**: PostgreSQL ORM
- **NextAuth.js 4.24.0**: Authentication framework
- **Resend 2.1.0**: Email service
- **React Hook Form**: Form management
- **Zod**: Schema validation
- **bcryptjs**: Password hashing

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Resend account (optional, for email functionality)

### Installation

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `RESEND_API_KEY`: From https://resend.com/api-keys
   - `NEXTAUTH_SECRET`: Generate with: `openssl rand -base64 32`
   - `NEXTAUTH_URL`: http://localhost:3000 (dev)

3. **Database Setup**
   ```bash
   npm run prisma:generate
   npx prisma migrate dev
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Production build
- `npm start`: Start production server
- `npm run lint`: Run ESLint
- `npm run prisma:generate`: Regenerate Prisma client
- `npm run prisma:migrate`: Run database migrations

## Project Structure

```
app/
  ├── page.tsx                 # Homepage with course showcase
  ├── signup/                  # Student signup page
  ├── login/                   # Student login
  ├── admin/                   # Admin panel
  │   ├── login/              # Admin login
  │   ├── dashboard/          # Admin dashboard
  │   └── staff/add/          # Add staff form
  ├── protected/apply/        # Application workflow (4 steps)
  ├── student/dashboard/      # Student dashboard
  ├── lecturer/dashboard/     # Lecturer dashboard
  ├── finance/dashboard/      # Finance dashboard
  ├── hod/dashboard/          # HOD dashboard
  └── api/
      ├── auth/
      │   ├── [...nextauth]/  # NextAuth endpoints
      │   └── signup/         # Signup API with email
      └── applications/       # Applications management

lib/
  ├── auth/                   # Authentication logic
  ├── data/                   # Course data (100 courses)
  ├── db/                     # Prisma client
  ├── email/                  # Email service & templates
  ├── utils/                  # Utilities (ID generation, etc.)
  └── validations/            # Zod schemas

components/
  ├── ui/                     # Reusable UI components
  └── forms/                  # Form components

prisma/
  └── schema.prisma           # Database schema
```

## User Roles & Flows

### Student Flow
1. **Signup** → Receive EduBridge ID & password via email
2. **Login** → Access dashboard
3. **Browse Programs** → View 100 courses across 8 departments
4. **Apply** → 4-step application process
5. **Track** → Monitor application status

### Admin Flow
1. **Login** → edu123456 / Admin2025@cairo
2. **Dashboard** → Manage system
3. **Add Staff** → Generate EduBridge IDs for teachers/staff
4. **Manage Users** → Edit roles and permissions

### Staff/Teacher Flow
1. **Login** → Use generated EduBridge ID
2. **Dashboard** → View assigned courses/students
3. **Manage** → Grade, communicate, resources

## Email Configuration

Students receive a professional welcome email upon signup containing:
- ✅ EduBridge ID (unique identifier)
- ✅ Generated password
- ✅ Security guidelines
- ✅ Call-to-action for account access

For detailed email setup, see [EMAIL_SETUP.md](./EMAIL_SETUP.md)

## Database Schema

### User Model
- Email-based identification
- EduBridge ID for admin/staff
- Hashed passwords
- Role-based access (STUDENT, LECTURER, ADMIN, FINANCE, HOD)
- Department assignment for students
- Profile information

### Course Model
- Title, description, department
- Duration, tuition, capacity
- Associated programs

### Application Model
- Student applications
- Document uploads
- Questionnaire responses
- Course selections

See [prisma/schema.prisma](./prisma/schema.prisma) for full schema.

## Admin Credentials

**Default Admin Login**
- **Username/ID**: `edu123456`
- **Password**: `Admin2025@cairo`

⚠️ Change these credentials in production!

## Security Considerations

✅ **Implemented**:
- Password hashing with bcryptjs
- Secure session management with NextAuth
- Role-based access control
- Type-safe database queries with Prisma
- Environment variable protection

⚠️ **TODO**:
- Email verification for new accounts
- Two-factor authentication
- Rate limiting on authentication endpoints
- CSRF protection
- SQL injection prevention (handled by Prisma)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx lsof -ti:3000 | xargs kill -9
```

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check database name and credentials

### Email Not Sending
- Verify `RESEND_API_KEY` is set
- Check Resend dashboard for API status
- Test with Resend's test email endpoint

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables on platform
4. Run migrations: `npx prisma migrate deploy`

## Documentation

- [EMAIL_SETUP.md](./EMAIL_SETUP.md) - Email configuration guide
- [AUTHENTICATION.md](./AUTHENTICATION.md) - Authentication details
- [Prisma Docs](https://www.prisma.io/docs/)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Contributing

Contributions welcome! Please follow the existing code style and add tests for new features.

## License

MIT
