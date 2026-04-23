

## AIMploy Background Verification Portal

A responsive, frontend-only candidate verification portal with 9 steps, styled with the AIMploy purple gradient brand colors (purple to violet, matching the logo).

### Design System
- **Primary gradient**: Purple (#7C3AED) → Violet (#A855F7) matching the AIMploy logo
- **Active sidebar items & accents** use the gradient
- **Clean white cards** with subtle borders and shadows
- **Responsive**: sidebar collapses to top nav on mobile, cards stack vertically
- **Logo**: AIMploy wordmark in the header

### Layout
- **Header**: AIMploy logo + "Background Verification" title + completion % progress bar
- **Sidebar** (left): 9 verification steps with icons, active/completed/pending states
- **Main content** (right): Current step's form/upload cards
- **Footer nav**: Back / Next buttons with gradient styling

### 9 Verification Steps

1. **Identity Verification** — Primary IDs (Aadhaar, PAN, Passport, Voter ID — any 1 required) + Secondary ID (Driving Licence — optional). Each card shows: document name, required/optional badge, AI checks list, upload status, drag & drop zone.

2. **Address Verification** — Current & permanent address forms with proof upload (utility bill, bank statement, rent agreement).

3. **Education Verification** — Degree/diploma uploads with institution name, year, and document upload cards.

4. **Employment Verification** — Previous employer details with offer letter, experience letter, payslip uploads.

5. **Financial Verification** — Bank statements, salary slips, tax returns uploads.

6. **Photo Verification** — Passport-size photo upload with guidelines (face visible, white background, etc.).

7. **Background Check** — Consent form checkbox + criminal record declaration.

8. **Additional Documents** — Free-form document upload section for any extra documents.

9. **Review & Submit** — Summary of all uploaded documents across steps with status indicators, edit links back to each step, and a Submit button.

### Key UX Features
- Step completion tracking with visual progress (checkmarks, progress bar)
- Drag & drop file upload zones with click-to-browse fallback
- File preview after upload (filename, size, remove button)
- Required vs optional document badges
- "AI Checks" labels showing what will be verified per document
- Toast notifications on upload success/errors
- Form state persisted in React state across step navigation
- Mobile-responsive: sidebar becomes horizontal scrollable step indicator

