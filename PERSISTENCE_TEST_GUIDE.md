# Quick Test Guide - Data Persistence

## 🚀 Start Here

The server is **already running** at `http://localhost:3000`

## Test Workflow (5 minutes)

### Step 1: Create Test Student Account (2 min)

1. Open browser → `http://localhost:3000/signup`
2. Fill in form:
   ```
   First Name:    John
   Last Name:     Doe
   Email:         john.doe@test.com
   Password:      TestPassword123
   Country:       United States 🇺🇸
   Phone:         +1234567890
   Nationality:   American
   Address:       123 Main St
   City:          New York
   ```
3. Click "Create Account"
4. ✅ Should see: "Account created successfully!"
5. Note the **EduBridge ID** shown

### Step 2: Login as Student (1 min)

1. Go to `http://localhost:3000/login`
2. Enter credentials:
   - Email: `john.doe@test.com`
   - Password: `TestPassword123`
3. Click "Sign In"
4. ✅ Should see **Student Dashboard** with all your data:
   - Name: John Doe
   - EduBridge ID: (generated)
   - Country Code: US +1
   - Phone: +1234567890
   - Nationality: American
   - Address: 123 Main St
   - City: New York

### Step 3: Submit Application (1 min) - OPTIONAL

1. From student dashboard, click "Apply Now"
2. OR go directly to `http://localhost:3000/protected/apply`
3. Select a program (e.g., "Bachelor of Science in Computer Science")
4. Fill in academic info:
   ```
   Highest Qualification:  High School Diploma
   Institution:            Lincoln High School
   Graduation Year:        2023
   GPA:                    3.8
   ```
5. Click "Submit Application"
6. ✅ Should see success message with Application ID

### Step 4: Login as Admin (1 min)

1. Go to `http://localhost:3000/admin/login`
2. Enter admin credentials:
   ```
   Email:    admin@test.com
   Password: admin123
   ```
3. Click "Sign In"
4. Navigate to **Applications** dashboard
5. ✅ Should see:
   - Your submitted application in the list
   - Status: SUBMITTED
   - Student name: John Doe
   - Program: Bachelor of Science in Computer Science
   - Submitted date: Today

### Step 5: RESTART SERVER & VERIFY PERSISTENCE ⭐

**THIS IS THE KEY TEST**

1. Go to terminal running `npm run dev`
2. Press `Ctrl+C` to stop server
3. Wait 2 seconds
4. Run `npm run dev` again
5. Wait for "✓ Ready in XXms"

### Step 6: Login Again (1 min)

1. Go to `http://localhost:3000/login`
2. Login as student: `john.doe@test.com` / `TestPassword123`
3. ✅ **IMPORTANT**: Your data should STILL BE THERE:
   - Dashboard shows all your profile information
   - Name, country, phone, address, etc. all visible

### Step 7: Check Admin Dashboard (1 min)

1. Logout or open new incognito window
2. Go to `http://localhost:3000/admin/login`
3. Login as admin: `admin@test.com` / `admin123`
4. Go to Applications
5. ✅ **IMPORTANT**: Your application should STILL BE THERE:
   - Application is listed
   - All details preserved
   - Status shows SUBMITTED

## ✅ Success Criteria

If all of the above work, **persistence is working correctly**:

- ✅ Student signup data persists after server restart
- ✅ Application data persists after server restart
- ✅ Admin can always see submitted applications
- ✅ No data loss on server restart

## 🔍 Technical Verification

To verify the database file:

1. Open file explorer
2. Navigate to: `c:\Users\PC\Downloads\edubridge\prisma\`
3. ✅ You should see file: `dev.db` (SQLite database file)
4. File size should be several KB (grows with each signup/application)

## Troubleshooting

### "Email already registered"
- You already signed up with this email
- Use a different email: `john.doe.2@test.com`
- Or clear the database: delete `prisma/dev.db` and restart

### "User not found" on application submit
- Make sure you're logged in as the student
- Page should show your dashboard first
- Then click "Apply Now" from dashboard

### Admin doesn't see application
- Make sure you submitted as student (not created dummy data)
- Logout student, login as admin
- Go to Applications dashboard (not Home)

### Server won't start
- Check if port 3000 is in use: kill any other Next.js processes
- Run: `lsof -i :3000` to check
- Or use different port: `npm run dev -- -p 3001`

## Expected Database Size

- Empty database: ~32 KB
- After 1 signup: ~40 KB
- After 1 application: ~50 KB
- Grows slowly as you add more data

## Demo Admin Account

Pre-configured admin account:
```
Email:    admin@test.com
Password: admin123
Role:     ADMIN
```

## Demo Test Accounts (Create Your Own)

Create as many test accounts as you want:
- Email: `test1@test.com`, password: `TestPass123`
- Email: `test2@test.com`, password: `TestPass123`
- Email: `test3@test.com`, password: `TestPass123`

Each one will be saved to database!

## What's Different Now

| Feature | Before | After |
|---------|--------|-------|
| Storage | In-Memory | SQLite Database |
| Persistence | ❌ Lost on restart | ✅ Survives restart |
| Admin sees apps | ❌ No (lost) | ✅ Yes (persistent) |
| Student data | ❌ Lost on restart | ✅ Survives restart |
| Database file | ❌ No file | ✅ `prisma/dev.db` |

## Next: Try This Yourself!

👉 **Open browser to `http://localhost:3000/signup` and test now!**

Once you've completed the steps above, data persistence is confirmed working! 🎉

