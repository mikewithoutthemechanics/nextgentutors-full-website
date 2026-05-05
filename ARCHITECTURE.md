# NextGen Tutors — Enterprise Architecture

## System Overview
A fully automated, data-driven tutoring platform with real-time synchronization, intelligent workflows, and comprehensive dashboarding.

---

## 1. USER WORKFLOWS & JOURNEYS

### 1.1 PARENT/STUDENT JOURNEY
```
1. Discovery
   ├─ Browse website → View tutor profiles
   ├─ Filter by subject, grade, province
   └─ Read reviews & ratings

2. Booking
   ├─ Select tutor → Check availability
   ├─ Choose session type (pay-as-you-go, package, monthly)
   ├─ Complete payment (PayFast/Peach Payments)
   ├─ Receive confirmation + calendar invite
   └─ [TRIGGER: Parent added to FluentCRM "Active Customers" segment]

3. Pre-Session
   ├─ Receive SMS/email 24h before (AutomatorWP)
   ├─ Join Zoom/Teams link provided
   ├─ Review session materials (via MasterStudy LMS)
   └─ [TRIGGER: Add to "Session Upcoming" segment]

4. During Session
   ├─ Live tutor lesson via video conference
   ├─ Tutor marks attendance & notes in Amelia
   ├─ Optional: Record session (stored in LMS)
   └─ Post-session: Auto-generate lesson summary

5. Post-Session
   ├─ Receive session recording + notes (LMS)
   ├─ Rate & review tutor (1-5 stars + comments)
   ├─ Track progress dashboard
   ├─ Invoice/receipt via WooCommerce
   └─ [TRIGGER: Rating received → Update tutor score → Send tutor feedback email]

6. Ongoing
   ├─ Access learning materials (MasterStudy)
   ├─ View progress reports (custom dashboard)
   ├─ Manage billing & packages
   └─ Re-book sessions automatically
```

### 1.2 TUTOR JOURNEY
```
1. Application
   ├─ Submit application form (Fluent Forms)
   ├─ Upload qualifications, ID, CV
   ├─ [TRIGGER: Application received → Add to FluentCRM "Applicants" list]
   ├─ Automated email: "Thanks for applying, we'll review within 48h"
   └─ Background check initiated

2. Verification
   ├─ ID verification (manual + API check)
   ├─ SACE registration check
   ├─ Background screening
   ├─ [TRIGGER: Verification passed → Move to "Verified Tutors" segment → Send welcome email]
   └─ [TRIGGER: Verification failed → Send rejection email → Move to "Inactive" segment]

3. Onboarding
   ├─ Complete platform training (MasterStudy LMS course)
   ├─ Set hourly rate, availability, subjects
   ├─ Upload profile photo
   ├─ Link payment account (EFT for payouts)
   └─ Go live → Appear in tutor directory

4. Teaching
   ├─ Receive booking notifications
   ├─ Prepare session materials
   ├─ Conduct video sessions
   ├─ Mark attendance, add notes
   ├─ [TRIGGER: Session completed → Create earnings record → Update balance]
   └─ View student feedback

5. Performance
   ├─ Monitor ratings (avg, trend)
   ├─ Track student retention
   ├─ Access earnings reports
   ├─ [TRIGGER: Rating drops below 4.0 → Send performance alert email]
   ├─ [TRIGGER: Reaches 50 reviews → Badge "Popular Tutor" → Featured placement]
   └─ [TRIGGER: Month ends → Calculate payout → Send payout email]

6. Payout
   ├─ Monthly earnings calculated (completed sessions × rate - platform fee)
   ├─ Deductions: no-shows, low ratings (threshold penalties)
   ├─ Automatic EFT transfer on 1st of month
   ├─ [TRIGGER: Payout processed → Send payout email with receipt]
   └─ View payout history in dashboard
```

### 1.3 ADMIN JOURNEY
```
1. Monitoring
   ├─ Real-time dashboard: new bookings, revenue, signups
   ├─ Verify tutors (review applications)
   ├─ Flag low-rated tutors for review
   ├─ [TRIGGER: Revenue threshold reached → Alert email]

2. Management
   ├─ Manage tutor verifications
   ├─ Review disputes/complaints
   ├─ Approve/reject refunds
   ├─ Generate payouts
   ├─ [TRIGGER: Payout created → Send admin confirmation]

3. Reporting
   ├─ Financial dashboards (revenue, payouts, fees)
   ├─ Tutor performance metrics
   ├─ Student satisfaction trends
   ├─ Province/subject analytics
   └─ Monthly business reports
```

---

## 2. FLUENTCRM AUTOMATION WORKFLOWS

### 2.1 PARENT/STUDENT FUNNEL
```
TRIGGER: Contact Form Submission (find-a-tutor inquiry)
├─ CREATE: New contact in FluentCRM
├─ TAG: "Lead", "Prospective Parent"
├─ ADD TO LIST: "2024 Leads"
├─ EMAIL: Auto-responder "Thanks for your inquiry..."
├─ SET CUSTOM FIELD: source=website, inquiry_type=find_tutor
└─ WAIT: 24 hours → If no booking, send: "Here are 3 recommended tutors"

TRIGGER: Booking Created (WooCommerce/Amelia)
├─ UPDATE: Contact status to "Active Customer"
├─ REMOVE TAG: "Lead"
├─ ADD TAG: "Active Customer"
├─ ADD TO LIST: "Active Customers"
├─ CUSTOM FIELD: first_booking_date, first_tutor_name
├─ EMAIL: Booking confirmation + calendar invite
├─ SMS: "Your tutoring session is booked for [DATE]. Here's the link: [URL]"
└─ WAIT: 72 hours → Add to "Engaged Customers" list

TRIGGER: Session Completed (Amelia attendance marked)
├─ CUSTOM FIELD: last_session_date, sessions_count++
├─ CONDITIONAL:
│  ├─ IF sessions_count == 1 → Email: "How was your first session?"
│  ├─ IF sessions_count == 5 → Email: "Get 10% off your next package"
│  └─ IF sessions_count == 10 → ADD TAG: "Loyal Customer"
└─ AUTO-ADD: Next session reminder (if booked)

TRIGGER: Rating/Review Submitted
├─ CUSTOM FIELD: latest_rating, avg_rating_given
├─ CONDITIONAL:
│  ├─ IF rating >= 5 → Email: "Love the service? Tell your friends!"
│  └─ IF rating < 4 → Email: "We'd love to help! [Support contact]"
└─ TAG: "Satisfied" or "Needs Support"

TRIGGER: Payment Failed (WooCommerce)
├─ ADD TAG: "Payment Failed"
├─ EMAIL: "Your payment couldn't be processed. [Retry link]"
├─ WAIT: 48h → If unresolved, send: "We've paused your bookings"
└─ CONDITIONAL: IF no action → Remove from active customers

TRIGGER: Inactivity (60 days without booking)
├─ ADD TAG: "Inactive"
├─ EMAIL: "We miss you! [Special offer]"
├─ WAIT: 30 days → If still inactive: Remove from active lists
```

### 2.2 TUTOR FUNNEL
```
TRIGGER: Tutor Application Submitted
├─ CREATE: New contact in FluentCRM (tutor_type="tutor")
├─ TAG: "Tutor Applicant"
├─ ADD TO LIST: "Tutor Applicants 2024"
├─ CUSTOM FIELD: application_date, qualifications, provinces
├─ EMAIL: "Thanks for applying! We verify within 48 hours."
└─ ASSIGN: Assign to admin for review

TRIGGER: Tutor Verified (WordPress admin action)
├─ UPDATE: Contact status to "Verified Tutor"
├─ REMOVE TAG: "Applicant"
├─ ADD TAG: "Verified", "Active Tutor"
├─ ADD TO LIST: "Verified Tutors"
├─ CUSTOM FIELD: verification_date, sace_verified=yes, bg_check=yes
├─ EMAIL: "Welcome to NextGen Tutors! Your profile is live."
├─ SMS: "Your profile is live. Start accepting bookings!"
└─ CREATE COURSE: Auto-enroll in "Tutor Platform Training" (MasterStudy)

TRIGGER: Tutor Rejected
├─ TAG: "Application Rejected"
├─ EMAIL: "Thank you for applying. Unfortunately..."
└─ ARCHIVE: Move to inactive

TRIGGER: Booking Received (tutor notified)
├─ CUSTOM FIELD: bookings_count++, last_booking_date
├─ CONDITIONAL:
│  ├─ IF bookings_count == 1 → Email: "Your first booking! Tips for success"
│  ├─ IF bookings_count == 10 → Add TAG: "Active Tutor"
│  └─ IF bookings_count == 50 → Add TAG: "Popular", send "Popular Tutor Badge"
├─ SMS: "New booking! [Student name] booked [DATE]. Accept by [TIME]"
└─ WAIT: Create reminder 24h before session

TRIGGER: Session Completed & Paid
├─ CUSTOM FIELD: completed_sessions++, total_earnings += amount
├─ ADD TO SEGMENT: "Earning Tutors"
├─ CONDITIONAL:
│  ├─ IF completed_sessions == 100 → Email: "100 sessions milestone!"
│  └─ IF avg_rating >= 4.8 → TAG: "Top Rated", place in "Featured" search
├─ EMAIL: "Session marked complete. Payment will arrive on [payout_date]"
```

### 2.3 ENGAGEMENT CAMPAIGNS
```
CAMPAIGN: "Boost Your Earnings"
├─ TRIGGER: Tutor with <5 bookings in last month
├─ EMAIL 1: "Complete your profile to attract more students"
├─ EMAIL 2 (Day 5): "3 ways to increase your booking rate"
├─ EMAIL 3 (Day 10): "Special: Featured tutor placement 50% off this week"
└─ CONDITIONAL: If no action → Reduce search visibility slightly

CAMPAIGN: "Retention"
├─ TRIGGER: Parent with <2 bookings and 7+ days since last session
├─ EMAIL 1: "[Tutor name] has availability this week!"
├─ EMAIL 2 (Day 4): "15% off if you book 5 more sessions"
├─ EMAIL 3 (Day 8): "Your student's progress report is ready"
└─ CONDITIONAL: If re-books → Move to "Loyal Customers"
```

---

## 3. MASTERSTUDY LMS INTEGRATION

### 3.1 TUTOR ONBOARDING COURSE
```
Course: "NextGen Tutors Platform Training"
├─ ENROLLMENT: Auto-enroll when tutor verified
├─ MODULES:
│  ├─ Module 1: Platform Overview (15 min)
│  ├─ Module 2: How to Use Amelia Booking (10 min)
│  ├─ Module 3: Best Teaching Practices (20 min)
│  ├─ Module 4: Managing Student Expectations (15 min)
│  └─ Module 5: Earning & Payouts Explained (10 min)
├─ QUIZZES: Completion required
└─ COMPLETION: Award "Certified NextGen Tutor" badge
```

### 3.2 STUDENT LEARNING MATERIALS
```
PER SESSION:
├─ Auto-create lesson in LMS
├─ Upload: lesson notes, worksheets, recordings
├─ AVAILABILITY: Student + Parent can access
└─ ANALYTICS: Track engagement (views, time spent)

COURSE STRUCTURE (By Subject):
├─ Mathematics (Grade 10-12)
│  ├─ Algebra modules
│  ├─ Calculus modules
│  ├─ Practice problem sets
│  └─ Past exam papers (with solutions)
│
├─ Physical Sciences (Grade 10-12)
│  ├─ Physics modules
│  ├─ Chemistry modules
│  └─ Lab recordings
│
└─ [Similar for all subjects]

STUDENT PROGRESS TRACKING:
├─ Lessons attended
├─ Materials accessed
├─ Quiz performance
├─ Overall engagement score
└─ Reports visible to parent + student
```

### 3.3 ACHIEVEMENT SYSTEM
```
BADGES:
├─ "Quick Learner" — Completed 5 sessions with >90% engagement
├─ "Consistent" — Booked sessions for 8+ weeks
├─ "Master" — Completed entire course for a subject
└─ "Test Ready" — Completed exam prep course + scored >80%

PROGRESS DASHBOARD:
├─ Total sessions attended
├─ Subjects mastered
├─ Time to next milestone
├─ Recommended next courses
└─ Performance vs. cohort (anonymous)
```

---

## 4. AUTOMATORWP RULES & WORKFLOWS

### 4.1 BOOKING AUTOMATION
```
RULE: Session Created (Amelia trigger)
├─ ACTION 1: Create calendar event (Google Calendar/Outlook)
├─ ACTION 2: Send SMS reminder (24h before)
├─ ACTION 3: Post to tutor dashboard
├─ ACTION 4: Update FluentCRM contact (custom field)
└─ ACTION 5: Log event for analytics

RULE: Session Completed (Amelia trigger)
├─ ACTION 1: Mark as "Completed" in Amelia
├─ ACTION 2: Update tutor earnings in custom table
├─ ACTION 3: Send "please rate this session" email to student
├─ ACTION 4: Create LMS lesson record
├─ ACTION 5: Check if conditions met for badges/achievements
└─ ACTION 6: Update tutor stats (sessions_completed++)

RULE: Session Cancelled (Amelia trigger)
├─ ACTION 1: Refund to student wallet/account
├─ ACTION 2: Free up tutor calendar
├─ ACTION 3: Notify both parties
├─ ACTION 4: Log cancellation reason
└─ ACTION 5: If tutor cancels >3x/month → Add TAG "Unreliable", reduce visibility
```

### 4.2 PAYMENT AUTOMATION
```
RULE: Payment Processed (WooCommerce trigger)
├─ ACTION 1: Create session booking in Amelia
├─ ACTION 2: Send confirmation to both parties
├─ ACTION 3: Update customer ledger
├─ ACTION 4: Award loyalty points (if applicable)
├─ ACTION 5: Update FluentCRM (custom field: last_payment_date)
└─ ACTION 6: Check package expiry rules

RULE: Payment Failed (WooCommerce trigger)
├─ ACTION 1: Send alert to customer
├─ ACTION 2: Pause pending bookings
├─ ACTION 3: Send retry link
├─ ACTION 4: If >2 failures → Restrict account
└─ ACTION 5: Log for admin review

RULE: Refund Issued (WooCommerce trigger)
├─ ACTION 1: Reverse tutor payment (if applicable)
├─ ACTION 2: Update ledgers
├─ ACTION 3: Add to refund report
├─ ACTION 4: Send confirmation emails
└─ ACTION 5: Log reason for analysis
```

### 4.3 RATING & QUALITY AUTOMATION
```
RULE: Rating Submitted (Custom trigger)
├─ ACTION 1: Update tutor average rating
├─ ACTION 2: Send tutor the feedback email
├─ ACTION 3: CONDITIONAL:
│  ├─ IF rating >= 5 → Add to "Top Rated" segment, increase visibility
│  ├─ IF rating < 3 → Add TAG "Review Needed", notify admin
│  └─ IF rating < 2 → Trigger admin review for tutor status
├─ ACTION 4: Update student's review count
├─ ACTION 5: Add badge if threshold reached (e.g., 50 reviews → "Highly Reviewed")
└─ ACTION 6: Send incentive email to student if rated

RULE: Low Rating Received (rating < 3)
├─ ACTION 1: Alert tutor: "A student left feedback that needs attention"
├─ ACTION 2: Send detailed feedback to tutor
├─ ACTION 3: If tutor rating drops <4.0 → Send "performance improvement" email
├─ ACTION 4: If tutor rating <3.5 → Admin alert + manual review triggered
└─ ACTION 5: Reduce search ranking temporarily
```

### 4.4 NO-SHOW & ATTENDANCE
```
RULE: Tutor No-Show (Amelia trigger)
├─ ACTION 1: Mark as "No-Show" in database
├─ ACTION 2: Refund student (automatic)
├─ ACTION 3: Deduct from tutor payout (50% penalty)
├─ ACTION 4: Add strike to tutor record (1 strike)
├─ ACTION 5: Send tutor alert email
├─ ACTION 6: If strikes >= 3 → Suspend tutor temporarily
└─ ACTION 7: Log for admin review

RULE: Student No-Show (Amelia trigger)
├─ ACTION 1: Mark as "No-Show"
├─ ACTION 2: CONDITIONAL:
│  ├─ IF package customer → Credit next session
│  └─ IF pay-as-you-go → Keep payment (warning issued)
├─ ACTION 3: Send student warning email (if repeat)
├─ ACTION 4: If >2 no-shows → Require prepayment
└─ ACTION 5: Notify tutor: "Student didn't show (no refund issued)"
```

### 4.5 MONTHLY PAYOUT AUTOMATION
```
RULE: Monthly Payout Processing (Scheduled 1st of month, 2 AM)
├─ ACTION 1: Query completed sessions for tutor (last month)
├─ ACTION 2: Calculate: (sessions × hourly_rate) - platform_fee - penalties
│  ├─ Platform fee: 15% of earnings
│  ├─ No-show penalty: -50% of session rate
│  └─ Low rating penalty: -10% if avg < 4.0
├─ ACTION 3: Check: No active disputes or chargebacks
├─ ACTION 4: Process EFT transfer to tutor bank account
├─ ACTION 5: Create payout record in database
├─ ACTION 6: Send tutor payout email with breakdown
├─ ACTION 7: Send admin payout report
├─ ACTION 8: Update FluentCRM (custom field: last_payout_date, total_earned)
├─ ACTION 9: Log all transactions for tax compliance
└─ ACTION 10: Generate invoice for tutor (if applicable for tax)
```

### 4.6 REVIEW REQUESTS & FEEDBACK
```
RULE: Session End + 2 Hours (Scheduled trigger)
├─ ACTION 1: Send student email: "How was your session?"
├─ ACTION 2: Include quick rating link (1-5 stars)
├─ ACTION 3: Include text feedback form
├─ ACTION 4: CONDITIONAL:
│  ├─ IF rated 5 stars → Incentivize: "Rate more sessions, earn points!"
│  └─ IF rated <4 stars → Offer support: "Let's improve your next session"
└─ ACTION 5: Tutor gets notified of feedback (if provided)
```

---

## 5. DATA SYNCHRONIZATION (Real-Time)

### 5.1 ARCHITECTURE
```
SYSTEM INTEGRATION MAP:

[WordPress] ←→ [Amelia Bookings] ←→ [PayFast/Peach] (payments)
    ↓                ↓
[FluentCRM] ←→ [AutomatorWP] ←→ [MasterStudy LMS]
    ↓                                    ↓
[Custom DB Tables] ←→ [Dashboards] ←→ [Reports]
    ↓
[Email/SMS] ← Mailchimp, Twilio
```

### 5.2 REAL-TIME SYNC POINTS
```
1. BOOKING CREATED
   Amelia → WordPress CPT → Custom table → FluentCRM → AutomatorWP → Email/SMS
   Latency: <2 seconds

2. PAYMENT PROCESSED
   WooCommerce → Amelia (booking) → Custom earnings table → FluentCRM → Dashboard
   Latency: <5 seconds

3. SESSION COMPLETED
   Amelia → Custom table (log) → Tutor earnings → FluentCRM → LMS (create lesson) → Dashboard
   Latency: <10 seconds

4. RATING SUBMITTED
   Custom form → Database → Update tutor meta → Amelia profile → FluentCRM → Automated email
   Latency: <5 seconds

5. PAYOUT PROCESSED
   Scheduled (monthly) → Calculate all earnings → Process EFT → FluentCRM → Email → Dashboard
   Latency: 1-5 minutes
```

### 5.3 WEBHOOK IMPLEMENTATIONS
```
WEBHOOK 1: Amelia → Custom Endpoints
POST /wp-json/ngt/v1/session-completed
├─ Receives: session_id, tutor_id, student_id, completed_timestamp
├─ Actions: Log earnings, update stats, trigger automations
└─ Returns: 200 OK with transaction_id

WEBHOOK 2: WooCommerce → Amelia
POST /wp-json/ngt/v1/payment-processed
├─ Receives: order_id, customer_id, product_id, amount
├─ Actions: Create Amelia booking, send confirmation
└─ Returns: 200 OK with booking_id

WEBHOOK 3: FluentCRM → WordPress
POST /wp-json/ngt/v1/contact-updated
├─ Receives: contact_id, tags, lists, custom_fields
├─ Actions: Update user meta, trigger campaigns
└─ Returns: 200 OK

WEBHOOK 4: Rating Submitted → All Systems
POST /wp-json/ngt/v1/rating-submitted
├─ Receives: tutor_id, student_id, rating, comments
├─ Actions: Update tutor average, trigger quality checks, send notifications
└─ Returns: 200 OK
```

---

## 6. REPORTING & DASHBOARDS

### 6.1 PARENT DASHBOARD
```
URL: /my-account/dashboard/

WIDGETS:
├─ [Active Sessions] "Next session: [Tutor] on [DATE]"
├─ [Balance] "Account balance: R2,500 (5 sessions remaining in package)"
├─ [Recent Activity] Recent sessions, ratings given, materials accessed
├─ [Progress Chart] Sessions attended over time (line chart)
├─ [Tutor Performance] Average rating of booked tutors (card grid)
├─ [Learning Progress] Subject mastery % (progress bars)
├─ [Billing] Recent invoices & receipts (table)
├─ [Recommendations] "Recommended tutors based on your history"
└─ [Support] Quick links: contact support, FAQ

FEATURES:
├─ Session history with attendee notes & recordings
├─ Lesson materials library (per session)
├─ Progress reports (downloadable PDF)
├─ Manage recurring bookings
├─ Cancel/reschedule sessions
└─ Download invoices & tax documents
```

### 6.2 TUTOR DASHBOARD
```
URL: /tutor-dashboard/

WIDGETS:
├─ [Earnings] "This month: R8,400 (12 sessions completed)"
├─ [Next Session] "John Smith - Mathematics - 2pm Today"
├─ [Rating] "Your average rating: 4.8 ⭐ (127 reviews)"
├─ [Bookings] Upcoming sessions (next 7 days)
├─ [Income Chart] Monthly earnings over last 12 months
├─ [Student Feedback] Recent reviews & comments
├─ [Performance] Sessions completed, no-show rate, cancellation rate
├─ [Profile Views] How many students viewed your profile this month
└─ [Payout Status] "Next payout: 1 Jan - R8,400 via EFT"

FEATURES:
├─ Manage availability (calendar)
├─ View all bookings with student info
├─ Accept/decline bookings
├─ Post session notes & materials
├─ Manage rates & packages
├─ View student progress (if enrolled in courses)
├─ Request support/flag issues
├─ Download payout receipts & tax documents
└─ Earnings breakdown by subject/student
```

### 6.3 ADMIN DASHBOARD
```
URL: /wp-admin/ngt-dashboard/

OVERVIEW SECTION:
├─ [KPIs] 
│  ├─ Total Revenue (YTD)
│  ├─ Active Customers
│  ├─ Verified Tutors
│  ├─ Sessions Completed (Month)
│  └─ Average Student Satisfaction (%)
├─ [Revenue Chart] Monthly revenue trend (bar chart)
├─ [User Growth] New signups by type (line chart)
└─ [Top Metrics] Bookings, payouts, churn rate

TUTORS SECTION:
├─ [Tutor List] Sortable table
│  ├─ Name, Subjects, Avg Rating, Sessions, Earnings
│  ├─ Status (Verified/Pending/Suspended)
│  ├─ Actions: View profile, suspend, message, view payouts
│  └─ Filters: Rating, status, subject, province
├─ [Performance Monitoring]
│  ├─ Low-rated tutors (< 4.0) — Alert list
│  ├─ High earners (top 10%)
│  ├─ Inactive tutors (no sessions in 30 days)
│  └─ No-show rate (flagged if >10%)
├─ [Verifications Pending]
│  ├─ New applications to review
│  ├─ Background check results
│  ├─ SACE verification results
│  └─ Approve/Reject actions
└─ [Payouts]
   ├─ Payout history
   ├─ Schedule next payout
   ├─ View payout breakdown per tutor
   └─ Dispute resolution

STUDENTS SECTION:
├─ [Student List] Sortable, searchable
│  ├─ Name, Email, Sessions Booked, Spent, Last Booking
│  ├─ Satisfaction Rating
│  └─ Filters: Activity, spending, status
├─ [Churn Analysis]
│  ├─ Inactive students (no booking >60 days)
│  ├─ Cancellation rate
│  ├─ Refund requests
│  └─ Re-engagement recommendations
├─ [Feedback & Ratings]
│  ├─ All reviews given by students
│  ├─ Flag inappropriate reviews
│  └─ Respond to reviews
└─ [Payment Issues]
   ├─ Failed payments
   ├─ Chargebacks
   ├─ Refund requests
   └─ Approval workflow

FINANCIAL SECTION:
├─ [Revenue Breakdown]
│  ├─ By source: Pay-as-you-go, packages, monthly subscriptions
│  ├─ By tutor
│  ├─ By subject
│  └─ By province
├─ [Expenses]
│  ├─ Tutor payouts (total, by tutor)
│  ├─ Platform fees collected
│  ├─ Payment processing fees
│  └─ Refunds issued
├─ [Profit Margins]
│  ├─ Overall margin
│  ├─ Margin by subject
│  └─ Margin trend
├─ [Tax Reports]
│  ├─ Monthly revenue report
│  ├─ Tutor payment report (for SARS)
│  └─ Download as PDF/CSV
└─ [Invoice Generator]
   ├─ Generate client invoices
   ├─ Generate tutor invoices
   └─ Send via email

ANALYTICS SECTION:
├─ [Conversion Funnel]
│  ├─ Website visitors → Lead inquiries → Bookings
│  ├─ Lead source attribution
│  └─ Conversion rate by source
├─ [Growth Metrics]
│  ├─ New tutors per month
│  ├─ New students per month
│  ├─ Month-over-month growth %
│  └─ Trending subjects (demand)
├─ [Quality Metrics]
│  ├─ Average student satisfaction
│  ├─ Average tutor rating
│  ├─ No-show rate
│  ├─ Cancellation rate
│  └─ Session completion rate
├─ [Geographic Analysis]
│  ├─ Bookings by province
│  ├─ Tutors by province
│  ├─ Revenue by province
│  └─ Gaps/opportunities map
└─ [Subject Analysis]
   ├─ Most popular subjects
   ├─ Highest-rated subjects
   ├─ Demand vs. supply by subject
   └─ Pricing trends

SETTINGS & REPORTS:
├─ [Email Templates] Customize all auto-emails
├─ [SMS Templates] Customize SMS messages
├─ [Rate Configuration] Set platform fees, payout rules
├─ [Generate Reports]
│  ├─ Monthly business report (PDF)
│  ├─ Tax summary (PDF)
│  ├─ Student satisfaction report
│  ├─ Tutor performance report
│  ├─ Export data (CSV) for analysis
│  └─ Schedule recurring reports to email
├─ [Logs & Audits]
│  ├─ Transaction log (all payments)
│  ├─ User login log
│  ├─ Tutor verification log
│  ├─ Refund/dispute log
│  └─ Admin action log
└─ [System Health]
   ├─ API status (Amelia, PayFast, etc.)
   ├─ Email delivery status
   ├─ Database backups
   └─ Error logs
```

---

## 7. BILLABLE & PAYOUT SYSTEM

### 7.1 PRICING MODEL
```
SESSION RATES:
├─ Parent pays: R400–R600/hour (tutor sets rate)
├─ Platform fee: 15% of tutor rate
├─ Tutor receives: 85% of tutor rate

PACKAGE DISCOUNTS:
├─ 10-session package: 10% discount (effective tutor rate: 76.5% of standard)
├─ Monthly unlimited: 20% discount (effective tutor rate: 68% of standard)

SPECIAL OFFERS:
├─ First-time parent: 15% off first session
├─ Referral bonus: R50 credit for each successful referral
├─ Loyalty rewards: 1 point per R10 spent, redeemable for R1 credit per point
```

### 7.2 TUTOR PAYOUT CALCULATION
```
Monthly Payout Formula:
TOTAL_EARNED = (Sessions_Completed × Hourly_Rate × 0.85) - Penalties + Bonuses

PENALTIES:
├─ No-show by tutor: -50% of session rate
├─ Low rating (<3.0): -10% of all monthly earnings
├─ Cancellation (>3 in month): -R100 per cancellation beyond 3
└─ Late or inaccurate materials: -R50 per incident

BONUSES:
├─ Perfect attendance (0 no-shows): +R500 bonus
├─ Rating >4.8: +5% bonus on earnings
├─ 10+ sessions in month: +R200 bonus
├─ New tutor referral successful: +R1,000 per referral
└─ Top performer of month: +R2,000

EXAMPLE:
Sessions: 15 × R400 × 0.85 = R5,100
No-show penalties: 1 × (R400 × 0.5) = -R200
Bonus (rating >4.8): R5,100 × 0.05 = +R255
TOTAL PAYOUT: R5,155 (via EFT on 1st of month)
```

### 7.3 PAYMENT PROCESSING
```
PARENT PAYS:
├─ Via: PayFast (South African credit/debit cards)
├─ Via: Peach Payments (international cards)
├─ Via: Bank transfer (for bulk purchases)
├─ Receipt: Sent via WooCommerce order confirmation

TUTOR RECEIVES:
├─ Method: Automatic EFT to registered bank account
├─ Frequency: Monthly on 1st
├─ Minimum payout: R100 (if less, held until next month)
├─ Statement: Email with detailed breakdown
├─ Tax: Platform provides T-invoice for tax purposes
```

### 7.4 DISPUTE RESOLUTION
```
PARENT DISPUTE: "Session quality was poor"
├─ WITHIN 24H:
│  ├─ Contact support with evidence
│  ├─ Admin reviews: tutor notes, recording, feedback
│  ├─ Offer: Partial refund OR free re-session
│  └─ If >10% of sessions disputed → Flag tutor
├─ AFTER 24H: No refunds (encourages prompt action)

TUTOR DISPUTE: "Payment not received"
├─ Check: EFT transfer status
├─ Verify: Bank account details correct
├─ Action: Re-send or manually transfer + compensation
└─ Investigation: Determine root cause

CHARGEBACKS:
├─ Parent initiates chargeback with bank
├─ Platform receives notification from PayFast
├─ Action: Immediately refund & reverse tutor payout
├─ Tutor: Flagged for investigation, communication required
└─ Result: Tutor liable for chargeback fee + suspension
```

---

## 8. ADVANCED FEATURES & ENHANCEMENTS

### 8.1 GAMIFICATION
```
STUDENT BADGES:
├─ 🥉 Beginner — First session completed
├─ 🏃 Quick Learner — 5 sessions in first month
├─ 🎓 Scholar — Completed 25 sessions
├─ 🏆 Master — Completed 100 sessions
├─ 📈 Improver — Rating increased by 10% month-over-month
└─ 👥 Influencer — Referred 3 successful students

TUTOR BADGES:
├─ ✨ Verified — Passed all verification checks
├─ 🌟 Highly Rated — Average rating ≥4.8
├─ 🔥 Popular — ≥50 student reviews
├─ 🎯 Specialist — ≥30 sessions in single subject
├─ 👑 Top Performer — Top 10% earner (monthly)
├─ 🚀 Rising Star — New tutor with >4.5 rating after 10 sessions
└─ 💰 Elite Earner — >R100,000 lifetime earnings

LEADERBOARDS (Monthly):
├─ Most sessions completed
├─ Highest rated tutors
├─ Highest earning tutors
├─ Most engaged students
└─ Most improved students (rating gain)
```

### 8.2 INTELLIGENT MATCHING ENGINE
```
WHEN PARENT SEARCHES:
├─ Rank tutors by:
│  ├─ Exact subject match
│  ├─ Grade level match
│  ├─ Availability overlap
│  ├─ Average rating (4.5+ preferred)
│  ├─ Responsive rate (accepts within 1h)
│  ├─ Proximity (prefer same province)
│  ├─ Recent activity (prefer active tutors)
│  ├─ Repeat bookings (bonus for established relationships)
│  └─ Price (show budget-friendly options first)
├─ PERSONALIZATION:
│  ├─ If student is visual learner → Recommend tutors with videos
│  ├─ If student struggled with prior tutor → Recommend different style
│  ├─ If student is in exam prep → Recommend tutors with exam focus
│  └─ If student has budget → Filter by rate
└─ A/B TEST: Try different ranking algorithms, measure conversion

ADMIN MATCHING:
├─ If no suitable tutors available → Offer: "We'll contact you within 24h with options"
├─ Behind scenes: Send alert to matching queue
├─ Manually match qualified tutors → Send them the opportunity
└─ Track success rate
```

### 8.3 AI-POWERED FEATURES
```
LESSON SUMMARY AI:
├─ Tutor submits: audio notes or written notes
├─ AI generates: key points, homework recommendations, next lesson suggestions
├─ Student sees: polished summary without extra work

PERFORMANCE PREDICTION:
├─ ML model analyzes: student engagement, attendance, test scores
├─ Predicts: likelihood of meeting exam goals
├─ Alerts: parent if trajectory is off-track
├─ Recommends: "Increase to 2x/week sessions" or "Try different tutor style"

SMART SCHEDULING:
├─ AI recommends: optimal session frequency based on subject difficulty
├─ Predicts: when student will be ready for next level
├─ Auto-books: recurring sessions if parent allows
└─ Reschedules: if cancellations detected

CHATBOT SUPPORT:
├─ 24/7 FAQ response (WhatsApp, website)
├─ Route complex issues to human support
├─ Learn from interactions to improve
└─ Reduce support ticket volume by 40%
```

### 8.4 REFERRAL & AFFILIATE PROGRAM
```
FOR PARENTS:
├─ Referral link: /ref/[unique_code]
├─ Reward: R50 credit for each successful referral
├─ Tracking: Auto-apply code to friend's first booking
├─ Viral: Share to WhatsApp, Facebook, email
└─ Leaderboard: Top referrers get featured

FOR TUTORS:
├─ Affiliate program: Earn 10% of referred tutor's first 6 months
├─ Commission cap: Max R5,000 per referral
├─ Marketing assets: Ready-made templates to share
├─ Dedicated portal: Track referrals, earnings, payouts
└─ Monthly payout: Separate from session earnings

MECHANICS:
├─ Track source: fluentcrm_source = "referral_code_abc123"
├─ Verification: Referred person must complete first session
├─ Payment: AutomatorWP triggers affiliate payout
└─ Recurring revenue: Bonuses for long-term retention
```

### 8.5 MOBILE APP INTEGRATION
```
PUSH NOTIFICATIONS:
├─ "New booking from John Smith - Mathematics - 2pm today"
├─ "Your session recording is ready"
├─ "Rate your tutor & earn bonus points"
├─ "You earned a new badge!"
├─ "Your payout of R8,400 is being processed"
└─ "Special offer: 20% off 10-session package (ends soon)"

OFFLINE CAPABILITY:
├─ Download lesson materials (PDF, video)
├─ Access offline: notes, flashcards, practice questions
├─ Sync when online: session ratings, homework completion
└─ Works on: iOS (App Store) & Android (Play Store)

APP FEATURES:
├─ Book sessions in-app
├─ Video calls (with Zoom/Teams integration)
├─ View session recordings
├─ Access learning materials
├─ Track progress
├─ Manage billing & refunds
├─ Rate tutors & give feedback
└─ In-app support chat
```

### 8.6 COMPLIANCE & SECURITY
```
DATA PROTECTION:
├─ SSL/TLS encryption for all data in transit
├─ Encrypted student data in database (names, contact info)
├─ GDPR compliance (if international students)
├─ POPIA compliance (South African Privacy Act)
├─ Session recordings: Encrypted, auto-delete after 30 days
├─ Backup: Automated daily, encrypted, secure storage
└─ Audit log: All admin actions logged for compliance

VERIFICATION CHECKLIST:
├─ ID verification: Manual + API check (ZA ID numbers)
├─ SACE registration: Query official SACE database
├─ Background check: Third-party screening service
├─ Employment history: Verify previous employers
├─ Educational credentials: Confirm qualifications
└─ Criminal history: Police clearance (where applicable)

CONTENT MODERATION:
├─ Auto-flag: Inappropriate session content
├─ Review: Student reviews flagged for language/threats
├─ Remove: Violating content within 24h
├─ Ban: Repeat offenders (tutors & students)
└─ Report: Serious issues to authorities
```

---

## 9. SUMMARY DIAGRAM

```
PARENT/STUDENT FLOW:
Website → Browse Tutors → Book Session → PayFast → Amelia Confirmation
    ↓                                                      ↓
FluentCRM (add to active customers) ← AutomatorWP ← WooCommerce Order
    ↓                                                      ↓
Email + SMS reminder (24h before) ← Mailchimp/Twilio ← FluentCRM Automation
    ↓
Video Session → Session Completed → Rate Tutor → LMS Lesson Created
    ↓                                    ↓
FluentCRM updated → Dashboard updated → Payout calculated


TUTOR FLOW:
Application → Verify → Onboarding (LMS) → Go Live → Receive Bookings
    ↓                      ↓                           ↓
FluentCRM → AutomatorWP → Auto-enroll training → SMS alerts
    ↓
Teach Session → Mark Complete → Earnings Recorded → Rating Received
    ↓                               ↓
Dashboard updated → Payout calculated (monthly) → EFT Transfer
    ↓
Email confirmation → FluentCRM updated → Next cycle


ADMIN FLOW:
Applications → Verify → Approve/Reject → Monitor Performance
    ↓                                         ↓
FluentCRM campaigns → Track outcomes → Review disputes
    ↓
Monthly: Calculate all payouts → Process EFT → Generate reports → Analyze metrics
    ↓
Dashboard shows all KPIs in real-time
```

---

## 10. IMPLEMENTATION ROADMAP

### PHASE 1 (WEEKS 1-2): CORE SETUP
- [ ] Install & configure Amelia, Fluent Forms, Fluent CRM
- [ ] Create CPT for tutors, earnings, ratings
- [ ] Basic theme setup + pages
- [ ] WooCommerce products (pricing packages)
- [ ] Email templates

### PHASE 2 (WEEKS 3-4): AUTOMATION
- [ ] Set up FluentCRM workflows (parent & tutor funnels)
- [ ] Configure AutomatorWP rules (bookings, payments, payouts)
- [ ] Implement webhooks for real-time sync
- [ ] Create dashboards (basic version)

### PHASE 3 (WEEKS 5-6): LMS & ADVANCED
- [ ] MasterStudy courses (tutor training, subject materials)
- [ ] Achievement system & badges
- [ ] Enhanced dashboards (parent, tutor, admin)
- [ ] Referral program setup

### PHASE 4 (WEEKS 7-8): REFINEMENT
- [ ] Mobile app integration prep
- [ ] AI features (if budget allows)
- [ ] Compliance & security hardening
- [ ] Full testing, bug fixes
- [ ] Go-live support

---

**End of Architecture Document**
