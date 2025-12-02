# Quick Test Guide - Password Management Features

## Test Servers Running
✅ Server is running at `http://localhost:3000`

## Feature 1: Password Visibility Toggle

### Where to Test:
- **Signup Page**: `http://localhost:3000/signup`
- **Reset Password**: `http://localhost:3000/reset-password`

### How to Test:
1. Navigate to `/signup`
2. Scroll to the password field
3. You'll see an **eye icon** 👁️ on the right side of the password input
4. Click the eye icon to show/hide your password as you type
5. Click again to hide it
6. Same feature works on the "Confirm Password" field
7. Works independently (can show one password and hide the other)

### Expected Behavior:
- ✅ Shows eye icon for "view password"
- ✅ Shows eye with slash through it for "hide password"
- ✅ Password visibility toggles on click
- ✅ Icon changes to indicate current state

---

## Feature 2: Security Questions During Signup

### Where to Test:
`http://localhost:3000/signup`

### How to Test:
1. Go to signup page
2. Scroll down to **"Security Questions (for password reset)"** section (green box)
3. See 3 questions to answer:
   - Question 1 (default: "What was the name of your primary school?")
   - Question 2 (default: "What is your mother's maiden name?")
   - Question 3 (default: "What was the name of your first pet?")
4. For each question:
   - Can click dropdown to select a different question from 8 options
   - Must provide an answer in the text field
5. All 3 answers are **required** to create account
6. Fill in all form fields and submit

### Available Questions to Choose From:
- What was the name of your primary school?
- What is your mother's maiden name?
- What was the name of your first pet?
- How old were you when you got your first boyfriend/girlfriend?
- What is your favorite book?
- What city were you born in?
- What is your favorite color?
- What was your first car?

### Expected Behavior:
- ✅ Can select different questions from dropdown
- ✅ All 3 answers are required
- ✅ Error if you try to submit without answers
- ✅ Questions are saved with the account

---

## Feature 3: Password Reset Flow

### Where to Test:
`http://localhost:3000/reset-password`

### Test Scenario:
1. Create a test account at `/signup` with security answers
2. Remember the email and security answers
3. Now test reset password

### Step-by-Step Test:

#### Step 1: Enter Email
```
1. Go to http://localhost:3000/reset-password
2. Enter the email you registered with
3. Click "Continue"
```
✅ Expected: Page shows your 3 security questions

#### Step 2: Answer Security Questions
```
1. Answer all 3 questions with the answers you provided during signup
2. Answers are CASE-INSENSITIVE (e.g., "Lincoln" = "lincoln" = "LINCOLN")
3. Answers are TRIMMED (extra spaces removed)
4. Click "Verify Answers"
```
✅ Expected: Moves to Step 3 (reset password)
❌ If wrong: Shows error "One or more answers are incorrect"

#### Step 3: Set New Password
```
1. Enter new password that meets requirements:
   - At least 8 characters
   - Contains uppercase letters (A-Z)
   - Contains lowercase letters (a-z)
   - Contains numbers (0-9)
2. Use password visibility toggle to verify
3. Confirm password by re-entering it
4. Click "Reset Password"
```
✅ Expected: Success message and button to go to login

#### Success Screen
```
1. Shows "Password reset successfully!"
2. Can click "Go to Login" button
3. Login with new password to verify it works
```

### Testing Invalid Answers:
```
1. Get to Step 2 (security questions)
2. Deliberately answer ONE question incorrectly
3. Click "Verify Answers"
```
❌ Expected: Error message "One or more answers are incorrect"
✅ Can click "Use different email" to start over

### Testing Password Requirements:
Try entering invalid passwords in Step 3:
- ❌ "short" - Too short (needs 8+ chars)
- ❌ "alllowercase123" - Missing uppercase
- ❌ "ALLUPPERCASE123" - Missing lowercase
- ❌ "NoNumbers" - Missing numbers
- ✅ "ValidPass123" - This works!

### Password Visibility Toggle in Reset:
```
1. In Step 3, you'll see eye icon next to password field
2. Click it to show/hide password
3. Works for both fields independently
4. Helps verify you didn't make typos
```

---

## Feature 4: Forgot Password Link on Login

### Where to Test:
`http://localhost:3000/login`

### How to Test:
```
1. Go to login page
2. Select "Student" login type (tab at top)
3. Scroll down under "Sign In" button
4. See link: "Forgot your password?"
5. Click it
6. Should redirect to /reset-password
```
✅ Expected: Link only shows for Student login type
❌ Link does NOT show for Staff or Admin

---

## Complete Test Scenario (End-to-End)

### Test 1: Full Signup with Security Questions
```
1. Go to /signup
2. Fill in:
   First Name: John
   Last Name: Doe
   Email: john.reset.test@example.com
   Password: TestPassword123 (use eye icon to verify)
   Confirm Password: TestPassword123
   ... fill all other required fields ...
   
3. Scroll to "Security Questions" section
4. For each of the 3 questions:
   - Keep default or select different question
   - Answer: "myschool", "mymothers", "mydog"

5. Click "Create Student Account"
6. Should see success message
```

### Test 2: Forgot Password
```
1. Go to /login as Student
2. Click "Forgot your password?"
3. Enter: john.reset.test@example.com
4. Click "Continue"
5. See your 3 security questions
6. Answer: "myschool", "mymothers", "mydog"
7. Click "Verify Answers"
8. Enter new password: NewSecure456
9. Confirm: NewSecure456
10. Click "Reset Password"
11. Click "Go to Login"
12. Login with email and new password
```
✅ Expected: Login successful with new password

---

## Edge Cases to Test

### Case Insensitivity:
```
1. During signup answer: "MySchool"
2. During reset answer: "myschool"
3. Should still match ✅
```

### Answer with Spaces:
```
1. During signup answer: "  Lincoln High School  "
2. During reset answer: "lincoln high school"
3. Should match after trimming ✅
```

### Wrong Email:
```
1. Enter email that doesn't exist
2. Should see: "Email not found"
```

### Wrong Password Format:
```
1. Try password: "short"
2. Should see validation error
3. Try password: "NoNumbers"
4. Should see validation error
```

### Back Navigation:
```
1. Get to Step 2 (security questions)
2. Click "Use different email"
3. Should go back to Step 1
4. Can enter different email
```

---

## Verification Checklist

- [ ] Password eye icon shows on signup
- [ ] Password eye icon shows on reset password
- [ ] Eye icon toggles visibility correctly
- [ ] Security questions appear on signup (green box)
- [ ] Can select different questions from dropdown
- [ ] All 3 answers required to signup
- [ ] Reset password link shows on student login
- [ ] Reset password page has 3 steps
- [ ] Email verification works
- [ ] Security questions must be answered correctly
- [ ] Case-insensitive answer matching works
- [ ] Password requirements enforced
- [ ] Confirmation passwords must match
- [ ] Success message shows after reset
- [ ] Can login with new password

---

## What's New vs Before

| Feature | Before | After |
|---------|--------|-------|
| Password Visibility | ❌ Hidden always | ✅ Toggle icon |
| Security Questions | ❌ None | ✅ 3 questions required |
| Password Reset | ❌ Not available | ✅ Full flow with security questions |
| Forgot Password Link | ❌ Not available | ✅ On login page |

---

## Quick Links

- **Signup**: http://localhost:3000/signup
- **Login**: http://localhost:3000/login  
- **Reset Password**: http://localhost:3000/reset-password
- **Server**: Running at http://localhost:3000

---

## Troubleshooting

**Password visibility icon doesn't work:**
- Refresh the page
- Check browser console for errors
- Make sure JavaScript is enabled

**Reset password says "Email not found":**
- Verify you registered with that email at signup
- Check spelling of email (case-insensitive)

**Security answers rejected:**
- Answers are case-insensitive but must match exactly (ignoring case)
- Spaces at start/end are trimmed
- Check spelling carefully
- Try "Use different email" to start over

**New password doesn't work after reset:**
- Make sure password meets all requirements
- Confirm passwords matched
- Try resetting again
- Check you're using correct email

---

**Ready to test? Start at http://localhost:3000/signup!** 🎉
