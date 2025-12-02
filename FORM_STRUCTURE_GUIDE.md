# Student Signup Form Structure

## Form Layout & Fields

### Section 1: Basic Information (Gray Background)

```
┌─────────────────────────────────────────────────┐
│ Basic Information                               │
├─────────────────────────────────────────────────┤
│                                                 │
│ First Name *              │  Last Name *        │
│ [________________]        │  [________________] │
│                                                 │
│ Email Address *                                │
│ [_________________________________]            │
│                                                 │
│ Password *                                     │
│ [_________________________________]            │
│ ✓ At least 8 characters                        │
│ ✓ Lowercase letters (a-z)                      │
│ ✓ Uppercase letters (A-Z)                      │
│ ✓ Numbers (0-9)                                │
│ [Real-time validation checkmarks]              │
│                                                 │
│ Confirm Password *                             │
│ [_________________________________]            │
│                                                 │
│ Date of Birth (DD/MM/YYYY) * │ Gender *      │
│ [______________]             │ [Select]      │
│                              │ ☐ Male        │
│                              │ ☐ Female      │
│                              │ ☐ Other       │
│                                                 │
│ Country Code *           │ Phone Number *      │
│ [🇺🇸 United States (+1)] │ [Area] [Number]   │
│ [Shows all 250+ countries]  │ [Filled from code]│
│ [Alphabetically sorted]     │                   │
│ [With flag emojis]          │                   │
│                                                 │
│ Nationality *                                  │
│ [🇪🇬 Egypt]                                    │
│ [Shows all 250+ countries]                     │
│ [Alphabetically sorted]                        │
│ [With flag emojis]                             │
│                                                 │
│ Address *                                      │
│ [_________________________________]            │
│                                                 │
│ City *                                         │
│ [_________________________________]            │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Section 2: Academic Information (Blue Background)

```
┌─────────────────────────────────────────────────┐
│ Academic Information                            │
├─────────────────────────────────────────────────┤
│                                                 │
│ Department *                                   │
│ [Select a Department ▼]                        │
│ ☐ Computer Science                             │
│ ☐ Business Administration                      │
│ ☐ Engineering                                  │
│ [etc...]                                       │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Section 3: Terms & Agreement

```
┌─────────────────────────────────────────────────┐
│                                                 │
│ ☐ I agree to the Terms of Service and         │
│   Privacy Policy                               │
│                                                 │
│ [Create Student Account]                       │
│                                                 │
│ Already have an account? Sign in               │
│                                                 │
└─────────────────────────────────────────────────┘
```

## Country Code Dropdown Examples

```
Select country
─────────────────────────────────────────
🇦🇫 Afghanistan (+93)
🇦🇱 Albania (+355)
🇩🇿 Algeria (+213)
...
🇪🇬 Egypt (+20)           ← Most common for users
...
🇬🇧 United Kingdom (+44)
🇺🇸 United States (+1)
🇿🇦 South Africa (+27)
...
🇿🇼 Zimbabwe (+263)
```

**Features:**
- Sorted A-Z by country name
- Flag emoji for visual identification
- Full country name for clarity
- Phone code in parentheses
- Total: 250+ countries

## Nationality Dropdown Examples

```
Select nationality
─────────────────────────────────────────
🇦🇫 Afghanistan
🇦🇱 Albania
🇩🇿 Algeria
...
🇪🇬 Egyptian
...
🇬🇧 United Kingdom
🇺🇸 United States
...
```

**Features:**
- Same sorting and presentation as country code
- Display both country and nationality options
- All 250+ countries available

## Password Validation Example

```
Password: MyPassword123

✓ At least 8 characters         (8 chars = PASS) ✓ green
✓ Lowercase letters (a-z)       (has 'y', 's' = PASS) ✓ green
✓ Uppercase letters (A-Z)       (has 'M', 'P' = PASS) ✓ green
✓ Numbers (0-9)                 (has '1', '2', '3' = PASS) ✓ green

Result: ✓ Valid Password
```

```
Password: weak

✓ At least 8 characters         (4 chars = FAIL) ✗ gray
✓ Lowercase letters (a-z)       (has 'w', 'e', 'a', 'k' = PASS) ✓ green
✓ Uppercase letters (A-Z)       (none = FAIL) ✗ gray
✓ Numbers (0-9)                 (none = FAIL) ✗ gray

Result: ✗ Password Too Weak
```

## Phone Number Input Example

```
Country Code: 🇪🇬 Egypt (+20)  [Locked/Disabled]
Phone Number: [User enters: 1001234567]
Final: +20 1001234567

OR

Country Code: 🇺🇸 United States (+1) [Locked/Disabled]
Phone Number: [User enters: 2125551234]
Final: +1 2125551234
```

## Form Data Stored in Database

After successful signup, the following is saved:

```javascript
{
  id: "user-1732103482953",
  email: "john@example.com",
  firstName: "John",
  lastName: "Doe",
  name: "John Doe",
  role: "STUDENT",
  dateOfBirth: "1998-05-15",
  gender: "Male",
  countryCode: "+20",
  phoneNumber: "1001234567",
  nationality: "Egypt",
  address: "123 Main Street",
  city: "Cairo",
  department: "Computer Science",
  eduBridgeId: "edu012345",
  password: "$2a$10$...", // bcrypt hashed
  createdAt: "2024-12-02T10:00:00Z",
  updatedAt: "2024-12-02T10:00:00Z"
}
```

## Student Dashboard Display

After login, student sees all information in dashboard:

```
┌─────────────────────────────────────────────────────┐
│ Personal Information                               │
├─────────────────────────────────────────────────────┤
│ First Name: John          Last Name: Doe            │
│ Email: john@example.com   Date of Birth: 15/05/1998│
│ Gender: Male              Nationality: Egypt        │
│ Address: 123 Main Street  City: Cairo               │
│ Phone: +20 1001234567                               │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Academic Information                                │
├─────────────────────────────────────────────────────┤
│ Department: Computer Science                        │
│ Account Created: 02/12/2024                         │
│ Status: Active                                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Profile Summary                    👤              │
├─────────────────────────────────────────────────────┤
│ Full Name: John Doe                                 │
│ Email: john@example.com                             │
│ Role: STUDENT                                       │
│ EduBridge ID: edu012345                             │
└─────────────────────────────────────────────────────┘
```
