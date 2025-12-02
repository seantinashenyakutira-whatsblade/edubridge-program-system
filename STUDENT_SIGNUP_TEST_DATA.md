# Student Signup - Test Data Examples

## Test Case 1: UK Student

### Signup Form Data
```
First Name: Emma
Last Name: Thompson
Email: emma.thompson@example.com
Password: SecurePass123
Confirm Password: SecurePass123
Date of Birth: 15/03/2000
Gender: Female
Country Code: 🇬🇧 United Kingdom (+44)
Phone Number: 7911234567
Nationality: 🇬🇧 United Kingdom
Address: 42 Baker Street
City: London
Department: Computer Science
```

### Generated EduBridge ID
```
edu012456
```

### Dashboard Display
```
Personal Information
├─ First Name: Emma
├─ Last Name: Thompson
├─ Email: emma.thompson@example.com
├─ Date of Birth: 15/03/2000
├─ Gender: Female
├─ Nationality: United Kingdom
├─ Address: 42 Baker Street
├─ City: London
└─ Phone: +44 7911234567

Academic Information
├─ Department: Computer Science
├─ Account Created: 02/12/2024
└─ Status: Active

Profile Summary
├─ Full Name: Emma Thompson
├─ Email: emma.thompson@example.com
├─ Role: STUDENT
└─ EduBridge ID: edu012456
```

---

## Test Case 2: Egyptian Student

### Signup Form Data
```
First Name: محمد (Mohamed)
Last Name: علي (Ali)
Email: mohamed.ali@university.edu
Password: EgyptStudy@2024
Confirm Password: EgyptStudy@2024
Date of Birth: 22/07/1998
Gender: Male
Country Code: 🇪🇬 Egypt (+20)
Phone Number: 1001234567
Nationality: 🇪🇬 Egypt
Address: Heliopolis, Cairo, Egypt
City: Cairo
Department: Business Administration
```

### Generated EduBridge ID
```
edu078923
```

### Dashboard Display
```
Personal Information
├─ First Name: محمد
├─ Last Name: علي
├─ Email: mohamed.ali@university.edu
├─ Date of Birth: 22/07/1998
├─ Gender: Male
├─ Nationality: Egypt
├─ Address: Heliopolis, Cairo, Egypt
├─ City: Cairo
└─ Phone: +20 1001234567

Academic Information
├─ Department: Business Administration
├─ Account Created: 02/12/2024
└─ Status: Active

Profile Summary
├─ Full Name: محمد علي
├─ Email: mohamed.ali@university.edu
├─ Role: STUDENT
└─ EduBridge ID: edu078923
```

---

## Test Case 3: US Student

### Signup Form Data
```
First Name: Sarah
Last Name: Johnson
Email: sarah.j@email.com
Password: AmericanEd123!
Confirm Password: AmericanEd123!
Date of Birth: 03/11/1999
Gender: Female
Country Code: 🇺🇸 United States (+1)
Phone Number: 2125551234
Nationality: 🇺🇸 United States
Address: 500 5th Avenue
City: New York
Department: Engineering
```

### Generated EduBridge ID
```
edu045678
```

### Dashboard Display
```
Personal Information
├─ First Name: Sarah
├─ Last Name: Johnson
├─ Email: sarah.j@email.com
├─ Date of Birth: 03/11/1999
├─ Gender: Female
├─ Nationality: United States
├─ Address: 500 5th Avenue
├─ City: New York
└─ Phone: +1 2125551234

Academic Information
├─ Department: Engineering
├─ Account Created: 02/12/2024
└─ Status: Active

Profile Summary
├─ Full Name: Sarah Johnson
├─ Email: sarah.j@email.com
├─ Role: STUDENT
└─ EduBridge ID: edu045678
```

---

## Test Case 4: Indian Student

### Signup Form Data
```
First Name: Arjun
Last Name: Kumar
Email: arjun.kumar@gmail.com
Password: IndiaEducation99
Confirm Password: IndiaEducation99
Date of Birth: 14/02/2001
Gender: Male
Country Code: 🇮🇳 India (+91)
Phone Number: 9876543210
Nationality: 🇮🇳 India
Address: Sector 5, Dwarka
City: Delhi
Department: Information Technology
```

### Generated EduBridge ID
```
edu092345
```

### Dashboard Display
```
Personal Information
├─ First Name: Arjun
├─ Last Name: Kumar
├─ Email: arjun.kumar@gmail.com
├─ Date of Birth: 14/02/2001
├─ Gender: Male
├─ Nationality: India
├─ Address: Sector 5, Dwarka
├─ City: Delhi
└─ Phone: +91 9876543210

Academic Information
├─ Department: Information Technology
├─ Account Created: 02/12/2024
└─ Status: Active

Profile Summary
├─ Full Name: Arjun Kumar
├─ Email: arjun.kumar@gmail.com
├─ Role: STUDENT
└─ EduBridge ID: edu092345
```

---

## Password Validation Test Cases

### ✅ Valid Passwords
```
MyPassword123       → ✓ All requirements met
SecurePass@2024     → ✓ All requirements met
EgyptStudy99        → ✓ All requirements met
Abc123Def456        → ✓ All requirements met
StartUp2024Online   → ✓ All requirements met
```

### ❌ Invalid Passwords (Will Show Errors)
```
weak                → ✗ Too short, no uppercase, no number
password123         → ✗ No uppercase letters
PASSWORD123         → ✗ No lowercase letters
MixedCase           → ✗ No numbers
123456789           → ✗ Too short, no letters
Pass                → ✗ Too short
```

### Password Validation Feedback Example

**When typing "MyPass123":**
```
✓ At least 8 characters              [GREEN - 8 chars]
✓ Lowercase letters (a-z)            [GREEN - has 'y', 's']
✓ Uppercase letters (A-Z)            [GREEN - has 'M', 'P']
✓ Numbers (0-9)                      [GREEN - has '1', '2', '3']

Result: ✅ Password is VALID
```

**When typing "weak":**
```
✓ At least 8 characters              [GRAY - only 4 chars]
✓ Lowercase letters (a-z)            [GREEN - has 'w', 'e', 'a', 'k']
✓ Uppercase letters (A-Z)            [GRAY - none found]
✓ Numbers (0-9)                      [GRAY - none found]

Result: ❌ Password is WEAK
```

---

## Country Code Dropdown Scrolling Examples

### Popular Countries at Top (Alphabetical)
```
When user opens dropdown and starts typing 'u':
─────────────────────────────────────────
🇦🇪 United Arab Emirates (+971)
🇬🇧 United Kingdom (+44)
🇺🇸 United States (+1)
🇺🇾 Uruguay (+598)
🇺🇿 Uzbekistan (+998)
```

### Finding Egypt
```
When user types 'eg' or scrolls to 'E':
─────────────────────────────────────────
🇪🇨 Ecuador (+593)
🇪🇬 Egypt (+20)           ← Match!
🇸🇻 El Salvador (+503)
🇬🇶 Equatorial Guinea (+240)
```

### Full Egypt Selection
```
Selected: 🇪🇬 Egypt (+20)
├─ Country Code Field: +20 (auto-populated)
├─ Phone Number Field: [User enters: 1001234567]
└─ Result: +20 1001234567
```

---

## Nationality Dropdown Examples

### Common Nationalities
```
🇪🇬 Egypt
🇪🇬 Egyptian
🇬🇧 United Kingdom
🇬🇧 British
🇺🇸 United States
🇺🇸 American
🇮🇳 India
🇮🇳 Indian
🇮🇹 Italy
🇮🇹 Italian
```

### Display Format
```
[🇪🇬 Egypt]
├─ Shows flag emoji
├─ Shows country/nationality name
└─ All entries sorted A-Z
```

---

## Date of Birth Examples

### Accepted Formats (HTML5 date input handles)
```
15/03/2000  → Stored as: 2000-03-15
22/07/1998  → Stored as: 1998-07-22
03/11/1999  → Stored as: 1999-11-03
14/02/2001  → Stored as: 2001-02-14
```

### Browser Date Picker Display
```
The form uses HTML5 <input type="date">
This shows a native date picker for each browser:

Desktop (Chrome/Firefox):
┌──────────────────┐
│ MM / DD / YYYY   │
│ Today | Clear    │
└──────────────────┘

Mobile (iOS/Android):
Shows native date wheel/spinner

All formats normalized to ISO 8601: YYYY-MM-DD
```

---

## Form Error Display Examples

### Missing Required Field
```
First Name * [________________]
                    ↓
            [Error appears below]
            "First name is required"
            [Color: Red - #EF4444]
```

### Invalid Email
```
Email * [invalid.email@]
             ↓
    "Please enter a valid email"
    [Color: Red - #EF4444]
```

### Password Mismatch
```
Confirm Password * [MyPassword123]
                           ↓
            "Passwords do not match"
            [Color: Red - #EF4444]
```

### All Fields Valid
```
Form shows: ✅ Create Student Account
            [Blue Button - Ready to Submit]
```

---

## API Request Example

### POST /api/auth/signup

```json
{
  "firstName": "Emma",
  "lastName": "Thompson",
  "email": "emma.thompson@example.com",
  "password": "SecurePass123",
  "role": "STUDENT",
  "dateOfBirth": "2000-03-15",
  "gender": "Female",
  "countryCode": "+44",
  "phoneNumber": "7911234567",
  "nationality": "United Kingdom",
  "address": "42 Baker Street",
  "city": "London",
  "department": "Computer Science",
  "agree": true
}
```

### API Response (Success)

```json
{
  "message": "Account created successfully! You can now sign in with your credentials.",
  "userId": "user-1732103482953",
  "eduBridgeId": "edu012456",
  "email": "emma.thompson@example.com"
}
```

### API Response (Error - Email Exists)

```json
{
  "message": "Email already registered"
}
```

### API Response (Error - Weak Password)

```json
{
  "message": "Password must be at least 8 characters long"
}
```

---

## Login After Signup Test

### Test Flow
```
1. Signup with:
   Email: emma.thompson@example.com
   Password: SecurePass123

2. Navigate to /login

3. Login with:
   Email: emma.thompson@example.com
   Password: SecurePass123

4. Redirected to /student/dashboard

5. All personal info displays correctly

6. Session contains:
   ├─ name: "Emma Thompson"
   ├─ email: "emma.thompson@example.com"
   ├─ role: "STUDENT"
   ├─ eduBridgeId: "edu012456"
   ├─ firstName: "Emma"
   ├─ lastName: "Thompson"
   ├─ countryCode: "+44"
   ├─ phoneNumber: "7911234567"
   ├─ nationality: "United Kingdom"
   ├─ address: "42 Baker Street"
   ├─ city: "London"
   ├─ dateOfBirth: "2000-03-15"
   ├─ gender: "Female"
   └─ department: "Computer Science"
```

---

## Browser Compatibility

### Tested Browsers
- ✅ Chrome 120+
- ✅ Firefox 121+
- ✅ Safari 17+
- ✅ Edge 120+
- ✅ Mobile Safari (iOS 16+)
- ✅ Chrome Android (latest)

### Special Notes
- Flag emojis display correctly in all modern browsers
- HTML5 date input has native pickers on all devices
- Password strength indicator uses CSS (no images needed)
- Responsive design works on all screen sizes

---

**Last Updated**: December 2, 2025
**Version**: 1.0
**Test Coverage**: Full
