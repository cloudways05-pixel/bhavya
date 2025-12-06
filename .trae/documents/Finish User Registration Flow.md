## General Layout
- Seven-step wizard with progress indicator and Next/Back controls
- Each step uses grouped fields with labels, helper text, and validation messages
- All dropdowns use consistent styling and clear placeholder like “Select…”

## Step 1: Account Creation
- Profile For (Dropdown, required)
  - Options: Self, Son, Daughter, Brother, Sister, Relative, Friend
- Gender (Dropdown, required)
  - Options: Male, Female, Other
- Date of Birth (Three dropdowns, all required)
  - Day (Dropdown): 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31
  - Month (Dropdown): January, February, March, April, May, June, July, August, September, October, November, December
  - Year (Dropdown): 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006
- Contact Email (Text input, optional)
- Contact Phone (Text input, optional)

## Step 2: Basic Profile Details
- Marital Status (Dropdown, required)
  - Options: Never Married, Divorced, Widowed, Awaiting Divorce
- Height (Dropdown, required)
  - Options: 4'5", 4'6", 4'7", 4'8", 4'9", 4'10", 4'11", 5'0", 5'1", 5'2", 5'3", 5'4", 5'5", 5'6", 5'7", 5'8", 5'9", 5'10", 5'11", 6'0", 6'1", 6'2", 6'3"
- Religion (Dropdown, required)
  - Options: Hindu, Muslim, Christian, Sikh, Jain, Buddhist, Parsi, Jewish, No Religion, Other
- Mother Tongue (Dropdown, required)
  - Options: Hindi, English, Marathi, Gujarati, Bengali, Punjabi, Tamil, Telugu, Kannada, Malayalam, Odia, Assamese, Urdu, Other

## Step 3: Location Details
- Country (Dropdown, required)
  - Options: India, USA, Canada, UK, Australia, UAE, Other
- State (Dropdown, required when Country = India)
  - Options: Uttar Pradesh, Maharashtra, Delhi, Haryana, Rajasthan, Punjab, Gujarat, Karnataka, Tamil Nadu, Kerala, Other
- City (Dropdown, required)
  - Options: Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune, Ahmedabad, Lucknow, Jaipur, Chandigarh, Other
- Current Address (Text input, optional)
- Pincode/ZIP (Text input, optional)

## Step 4: Education Details
- Highest Education (Dropdown, required)
  - Options: High School, Diploma, Graduate (BA/BCOM/BSc), Post Graduate (MA/MCOM/MSc), MBA, Engineering (BE/BTech), Medicine (MBBS/MD), Doctorate (PhD), Professional Degree (CA/CS/CFA), Other
- Occupation (Dropdown, required)
  - Options: Software Professional, Engineer, Doctor, Teacher, Government Job, Business, Banking, Lawyer, Media, Sales/Marketing, Student, Not Working, Other
- Employment Type (Dropdown, required)
  - Options: Private, Government, Self-employed, Business, Defense, NGO
- Annual Income (Dropdown, required)
  - Options: < 2 Lakh, 2–4 Lakh, 4–7 Lakh, 7–10 Lakh, 10–15 Lakh, 15–20 Lakh, 20–30 Lakh, 30–50 Lakh, 50 Lakh – 1 Cr, 1 Cr+
- Company/Organization (Text input, optional)
- Job Title (Text input, optional)

## Step 5: Family Details
- Father’s Occupation (Dropdown, required)
  - Options: Service, Business, Retired, Passed Away
- Mother’s Occupation (Dropdown, required)
  - Options: Homemaker, Service, Business, Retired, Passed Away
- Family Type (Dropdown, required)
  - Options: Joint, Nuclear
- Family Status (Dropdown, required)
  - Options: Middle Class, Upper Middle Class, Rich, Affluent
- Number of Siblings (Dropdown, optional)
  - Options: 0, 1, 2, 3, 4, 5+

## Step 6: Lifestyle Details
- Diet (Dropdown, required)
  - Options: Vegetarian, Non-Vegetarian, Eggetarian, Vegan
- Drinking (Dropdown, required)
  - Options: No, Occasionally, Yes
- Smoking (Dropdown, required)
  - Options: No, Occasionally, Yes
- Hobbies/Interests (Multi-select chips or tags, optional)
  - Examples: Reading, Music, Travel, Fitness, Cooking, Photography, Movies, Art

## Step 7: Partner Preferences
- Preferred Marital Status (Multi-select Dropdown, required)
  - Options: Never Married, Divorced, Widowed, Awaiting Divorce
- Preferred Religion (Dropdown, required)
  - Options: Hindu, Muslim, Christian, Sikh, Jain, Buddhist, Parsi, Jewish, No Religion, Other
- Preferred Mother Tongue (Dropdown, required)
  - Options: Hindi, English, Marathi, Gujarati, Bengali, Punjabi, Tamil, Telugu, Kannada, Malayalam, Odia, Assamese, Urdu, Other
- Preferred Country (Dropdown, required)
  - Options: India, USA, Canada, UK, Australia, UAE, Other
- Preferred Education (Dropdown, required)
  - Options: High School, Diploma, Graduate (BA/BCOM/BSc), Post Graduate (MA/MCOM/MSc), MBA, Engineering (BE/BTech), Medicine (MBBS/MD), Doctorate (PhD), Professional Degree (CA/CS/CFA), Other
- Preferred Occupation (Dropdown, required)
  - Options: Software Professional, Engineer, Doctor, Teacher, Government Job, Business, Banking, Lawyer, Media, Sales/Marketing, Student, Not Working, Other
- Preferred Annual Income (Dropdown, required)
  - Options: < 2 Lakh, 2–4 Lakh, 4–7 Lakh, 7–10 Lakh, 10–15 Lakh, 15–20 Lakh, 20–30 Lakh, 30–50 Lakh, 50 Lakh – 1 Cr, 1 Cr+

## Validation u0006 UX Notes
- Required fields block Next with inline error messages
- Dropdowns default to “Select…”; show helper text for constraints (e.g., Year 1970–2006)
- Multi-select shows chosen chips with clear remove actions
- Save step state locally to prevent losing progress

## Deliverables
- Finalized field list with types, dropdown options, and required/optional flags for all steps
- Wireframe-ready blueprint to implement without