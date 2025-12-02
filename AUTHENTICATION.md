# EduBridge - Authentication & Role-Based Access System

## Overview
EduBridge now includes a complete authentication and authorization system with role-based access control for different user types: Students, Lecturers, Finance Department, Heads of Department, and Admins.

## Features Implemented

### 1. **Logo Integration**
- Professional SVG logo added to `/public/logo.svg`
- Logo displayed in header on all pages

### 2. **Multi-Role Authentication System**

#### User Roles
- **STUDENT** - Browse programs, apply to courses, track applications
- **LECTURER** - Manage courses, review applications, grade students
- **FINANCE** - Manage payments, invoicing, financial records
- **HEAD_OF_DEPARTMENT** - Oversee department operations and staff
- **ADMIN** - Full system access

#### Authentication Methods
- **Email/Password** - Traditional signup with bcrypt password hashing
- **Google OAuth** - Sign up/login with Google account (requires Google credentials)

### 3. **Comprehensive Signup Form**

The signup process includes:

**Step 1: Role Selection**
- Visual cards for each role with descriptions
- Clear icon for each role type

**Step 2: Role-Based Form**
Collects personal information:
- First & Last Name
- Email & Password
- Date of Birth
- Gender
- Phone Number
- Nationality
- Full Address (Street, City, State, Postal Code)

Role-Specific Fields:
- **STUDENT**: Department field
- **LECTURER**: Specialization and Qualifications

### 4. **Role-Based Dashboards**

#### Student Dashboard (`/student/dashboard`)
- View active applications and status
- Track acceptance/rejection status
- Browse saved programs
- View application activity

#### Lecturer Dashboard (`/lecturer/dashboard`)
- Manage multiple courses
- View enrolled students
- Review student applications
- Submit grades
- Send announcements

#### Finance Dashboard (`/finance/dashboard`)
- Financial overview and revenue tracking
- Invoice management
- Payment tracking
- Handle refunds and overdue payments

#### Head of Department Dashboard (`/hod/dashboard`)
- Faculty management
- Student records overview
- Course management
- Department analytics
- Generate reports

### 5. **Access Control & Security**

**Middleware Protection** (`middleware.ts`)
- Route-based access control
- Automatic redirection for unauthorized users
- Role validation on protected routes

**Protected Routes**
- `/dashboard` - All authenticated users
- `/student/*` - Students only
- `/lecturer/*` - Lecturers only
- `/finance/*` - Finance department only
- `/hod/*` - Department heads only
- `/admin/*` - Admins only

## Database Schema

### User Model (Extended)
```
- id, email, password, googleId (unique)
- Personal Info: firstName, lastName, dateOfBirth, gender, phoneNumber, nationality, address, city, state, postalCode
- Academic: department (for students), studentId
- Professional: employeeId (for lecturers), specialization, qualifications
- Profile: profileImage, bio
- Role: STUDENT, LECTURER, FINANCE, HEAD_OF_DEPARTMENT, ADMIN
```

## Environment Variables Required

Create a `.env.local` file with:

```
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/edubridge"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# Google OAuth (Optional, for Google sign-in)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
npm install bcryptjs
```

### 2. Setup Database
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate
```

### 3. Generate NEXTAUTH_SECRET
```bash
openssl rand -base64 32
# Copy the output to your .env.local
```

### 4. Configure Google OAuth (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Create OAuth 2.0 credentials (Web Application)
4. Add authorized redirect URIs:
   - http://localhost:3000/api/auth/callback/google
   - https://yourdomain.com/api/auth/callback/google
5. Copy Client ID and Client Secret to .env.local

### 5. Start Development Server
```bash
npm run dev
```

## User Flow

### Signup Flow
1. Visit `/signup`
2. Select your role (Student, Lecturer, Finance, HOD)
3. Fill in personal information
4. Complete role-specific fields
5. Accept terms and conditions
6. Account created → Redirected to dashboard

### Login Flow
1. Visit `/login`
2. Enter email & password OR click "Google"
3. Upon success → Redirected to role-specific dashboard

### First-Time Google Login
- Account automatically created with selected role
- User redirected to dashboard
- Can complete profile later

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/[...nextauth]` - NextAuth routes (login, logout, sessions)
- `GET /api/auth/session` - Get current session

## Security Features

1. **Password Hashing** - bcryptjs with salt rounds
2. **Session Management** - NextAuth.js secure sessions
3. **OAuth Support** - Google OAuth 2.0
4. **Middleware Protection** - Role-based route guards
5. **CSRF Protection** - Built-in NextAuth.js protection

## Testing Signup

### With Email
1. Go to `/signup`
2. Select "Student" role
3. Fill all fields
4. Use password: `Test@12345`
5. Create account

### With Google
1. Go to `/login`
2. Click "Google"
3. Follow Google OAuth flow
4. Account auto-created as STUDENT role

## Next Steps (Not Yet Implemented)

- Email verification for email signups
- 2FA (Two-Factor Authentication)
- Password reset functionality
- Role change requests/approval workflow
- Audit logging
- API rate limiting
- Admin panel for user management

## File Structure

```
app/
├── api/auth/
│   ├── [...]nextauth/route.ts     # NextAuth handler
│   ├── signup/route.ts             # Signup API
├── login/page.tsx                  # Login page
├── signup/page.tsx                 # Signup with role selection
├── dashboard/page.tsx              # Role redirector
├── student/dashboard/page.tsx      # Student dashboard
├── lecturer/dashboard/page.tsx     # Lecturer dashboard
├── finance/dashboard/page.tsx      # Finance dashboard
├── hod/dashboard/page.tsx          # HOD dashboard
├── unauthorized/page.tsx           # Access denied page

lib/
├── auth/
│   ├── authOptions.ts              # NextAuth configuration
│   ├── types.ts                    # Type definitions

middleware.ts                        # Role-based route protection
public/
├── logo.svg                        # Brand logo
```

## Troubleshooting

### "Module not found" errors
- Run `npm install` to ensure all packages installed
- Verify tsconfig.json has proper path aliases

### Authentication not working
- Check `.env.local` has all required variables
- Run `npm run prisma:generate` to regenerate Prisma client
- Ensure database is running and DATABASE_URL is correct

### Google OAuth errors
- Verify Google credentials in Google Cloud Console
- Check redirect URIs match exactly

## Support

For issues or questions:
- Email: support@edubridge.com
- Documentation: [Full docs link]
