# NextGen Tutors — Implementation & API Guide

## QUICK START

### 1. Installation
```bash
# Copy to WordPress themes directory
cp -r nextgen-tutors-theme /path/to/wp-content/themes/

# Activate theme in WordPress admin
# Install required plugins:
- Amelia (Booking)
- Fluent Forms (Forms)
- Fluent CRM (Email Marketing & Automation)
- AutomatorWP (Workflows)
- MasterStudy LMS (Learning Content)
- WooCommerce (Payments)
- Tutor LMS or MasterStudy (Alternative LMS)

# Run setup script
wp eval-file wordpress/nextgen-tutors-theme/functions-enhanced.php
```

### 2. Configuration

#### FluentCRM Setup
```
1. Install Fluent CRM plugin
2. Create segments:
   - Active Customers
   - Tutor Applicants
   - Verified Tutors
   - Engaged Customers
   - Loyal Customers

3. Create tags:
   - Booking Made
   - Tutor Applicant
   - Verified Tutor
   - Top Rated
   - Inactive

4. Enable integration in NextGen Tutors settings
```

#### Amelia Booking Setup
```
1. Create service categories:
   - Mathematics
   - Physical Sciences
   - English
   - [etc.]

2. Set up service rates (per hour):
   - Define platform fee (default: 15%)
   - Configure payout schedule

3. Enable automated reminders:
   - 24h before session
   - 1h before session

4. Connect payment gateway (PayFast for ZA)
```

#### AutomatorWP Configuration
```
1. Create trigger: "Session Completed"
2. Create actions:
   - "Send Session Summary Email"
   - "Update Tutor Earnings"
   - "Award Achievement"
3. Create trigger: "Rating Submitted"
4. Create actions:
   - "Update Tutor Average Rating"
   - "Trigger Quality Checks"
5. Schedule: Monthly payout processing (1st of month, 2 AM)
```

---

## API ENDPOINTS

### Session Management

#### Create Session
```
POST /wp-json/ngt/v1/sessions
Authorization: Bearer {token}

{
  "tutor_id": 123,
  "student_id": 456,
  "date": "2024-02-15T14:00:00",
  "duration": 60,
  "subject": "Mathematics",
  "rate": 500
}

Response:
{
  "id": 789,
  "status": "scheduled",
  "booking_link": "zoom.us/j/..."
}
```

#### Get Session
```
GET /wp-json/ngt/v1/sessions/{session_id}
Authorization: Bearer {token}

Response:
{
  "id": 789,
  "tutor": { "id": 123, "name": "John Smith" },
  "student": { "id": 456, "name": "Jane Doe" },
  "date": "2024-02-15T14:00:00",
  "status": "completed",
  "recording_url": "s3://...",
  "notes": "..."
}
```

#### Complete Session
```
POST /wp-json/ngt/v1/sessions/{session_id}/complete
Authorization: Bearer {token}

{
  "notes": "Great progress on algebra",
  "recording_url": "https://...",
  "materials_url": "https://...",
  "attendance": "present"
}

Response:
{
  "status": "completed",
  "earnings_recorded": true,
  "amount": 425.00
}
```

### Earnings & Payouts

#### Get Tutor Earnings
```
GET /wp-json/ngt/v1/tutors/{tutor_id}/earnings
?month=2024-02

Authorization: Bearer {token}

Response:
{
  "period": "2024-02",
  "gross_earnings": 8500.00,
  "platform_fee": 1275.00,
  "penalties": 0,
  "bonuses": 500.00,
  "net_earnings": 7725.00,
  "sessions": [
    {
      "id": 1,
      "student": "Jane Doe",
      "date": "2024-02-01",
      "amount": 500.00,
      "status": "completed"
    }
  ]
}
```

#### Process Payout
```
POST /wp-json/ngt/v1/payouts/process
Authorization: Bearer {admin_token}

{
  "month": "2024-02",
  "tutors": [123, 124, 125]
}

Response:
{
  "status": "processing",
  "count": 3,
  "total_amount": 23150.00,
  "reference": "BATCH-2024-02-001"
}
```

### Ratings & Reviews

#### Submit Rating
```
POST /wp-json/ngt/v1/ratings
Authorization: Bearer {token}

{
  "session_id": 789,
  "rating": 5,
  "comment": "Excellent tutor!"
}

Response:
{
  "id": 999,
  "created_at": "2024-02-16T10:30:00",
  "tutor_average_rating": 4.7
}
```

#### Get Tutor Reviews
```
GET /wp-json/ngt/v1/tutors/{tutor_id}/reviews
?limit=10&offset=0

Response:
{
  "total": 47,
  "reviews": [
    {
      "id": 999,
      "student": "Jane Doe",
      "rating": 5,
      "comment": "Excellent tutor!",
      "date": "2024-02-16"
    }
  ]
}
```

### Referrals

#### Generate Referral Link
```
POST /wp-json/ngt/v1/referrals/generate
Authorization: Bearer {token}

Response:
{
  "code": "REF12345ABC",
  "link": "https://nextgentutors.co.za/ref/REF12345ABC",
  "reward": 50
}
```

#### Get Referral Stats
```
GET /wp-json/ngt/v1/referrals/stats
Authorization: Bearer {token}

Response:
{
  "total_referrals": 12,
  "completed_referrals": 8,
  "pending_referrals": 4,
  "total_earnings": 400,
  "referrals": [
    {
      "code": "REF12345ABC",
      "referred": "John Doe",
      "status": "completed",
      "reward": 50
    }
  ]
}
```

### Dashboards

#### Get Dashboard Data
```
GET /wp-json/ngt/v1/dashboard
Authorization: Bearer {token}

# For tutors, returns:
{
  "role": "tutor",
  "earnings_month": 8500,
  "sessions_completed": 15,
  "average_rating": 4.8,
  "review_count": 127,
  "upcoming_sessions": 3,
  "recent_feedback": [...]
}

# For students, returns:
{
  "role": "student",
  "sessions_booked": 10,
  "account_balance": 2500,
  "next_session": {...},
  "tutors_booked": 3,
  "achievements": ["first_session", "quick_learner"]
}

# For admins, returns:
{
  "role": "admin",
  "total_revenue_ytd": 850000,
  "active_customers": 450,
  "verified_tutors": 85,
  "sessions_month": 320,
  "avg_satisfaction": 4.6
}
```

---

## WEBHOOK EVENTS

### Session Completed
```
POST {your_webhook_url}
Authorization: Bearer {webhook_token}

{
  "event": "session.completed",
  "timestamp": "2024-02-15T15:30:00Z",
  "data": {
    "session_id": 789,
    "tutor_id": 123,
    "student_id": 456,
    "date": "2024-02-15T14:00:00",
    "duration": 60,
    "status": "completed"
  }
}
```

### Payment Processed
```
POST {your_webhook_url}

{
  "event": "payment.completed",
  "timestamp": "2024-02-15T10:00:00Z",
  "data": {
    "order_id": 5678,
    "customer_id": 456,
    "amount": 2500,
    "method": "payfast",
    "status": "completed"
  }
}
```

### Rating Submitted
```
POST {your_webhook_url}

{
  "event": "rating.submitted",
  "timestamp": "2024-02-16T10:30:00Z",
  "data": {
    "session_id": 789,
    "rater_id": 456,
    "target_id": 123,
    "rating": 5,
    "comment": "Excellent tutor!"
  }
}
```

### Payout Processed
```
POST {your_webhook_url}

{
  "event": "payout.processed",
  "timestamp": "2024-03-01T02:00:00Z",
  "data": {
    "tutor_id": 123,
    "amount": 7725.00,
    "period": "2024-02",
    "reference": "EFT-1234567890"
  }
}
```

---

## FLUENTCRM AUTOMATION EXAMPLES

### Example 1: Welcome New Parent
```
TRIGGER: Contact added to "Active Customers" list
├─ WAIT: 0 seconds
├─ EMAIL: Welcome email with platform overview
├─ EMAIL DELAY: 3 days
├─ EMAIL: "Here are 3 recommended tutors"
└─ EMAIL DELAY: 7 days
    └─ CONDITIONAL: If no booking
        └─ EMAIL: Special offer (15% off first session)
```

### Example 2: Nurture Tutor Applicant
```
TRIGGER: Contact added to "Tutor Applicants" list
├─ WAIT: 48 hours
├─ CONDITIONAL: If verified
│   └─ EMAIL: Welcome to platform + onboarding course
│   └─ TAG: Verified Tutor
│   └─ MOVE TO: Verified Tutors list
├─ CONDITIONAL: If rejected
│   └─ EMAIL: Thank you + feedback
└─ CONDITIONAL: If still pending
    └─ WAIT: 24 hours
    └─ EMAIL: Verification in progress...
```

### Example 3: Boost Engagement
```
TRIGGER: Contact in "Active Customers" + no booking in 60 days
├─ EMAIL: "We miss you! Here's 15% off your next booking"
├─ WAIT: 7 days
├─ CONDITIONAL: If no action
│   └─ EMAIL: "Your favorite tutor has availability"
│   └─ WAIT: 7 days
│   └─ CONDITIONAL: If still inactive
│       └─ TAG: Inactive
│       └─ REMOVE: From Active Customers list
```

### Example 4: Reward High Performers
```
TRIGGER: Contact is tutor + avg rating >= 4.8 + 50+ reviews
├─ TAG: Top Rated
├─ EMAIL: Featured tutor badge awarded!
├─ INCREASE: Search ranking visibility (admin action)
└─ OFFER: Premium profile upgrade at 50% discount
```

---

## AUTOMATORWP WORKFLOW EXAMPLES

### Example 1: Session Completion Flow
```
TRIGGER: Session Completed (Amelia)
├─ ACTION 1: Record earnings in ngt_earnings table
├─ ACTION 2: Update tutor meta (_ngt_sessions_taught++)
├─ ACTION 3: Send student email: "Rate this session"
├─ ACTION 4: Send tutor email: "Session completed, payment processing"
├─ ACTION 5: Create LMS lesson record
├─ ACTION 6: Check achievements
│   ├─ IF student sessions == 5 → Award "Quick Learner" badge
│   ├─ IF student sessions == 10 → Award "Scholar" badge
│   └─ IF tutor rating >= 4.8 + 50 reviews → Award "Top Rated" badge
└─ ACTION 7: FluentCRM contact update
    └─ SET: last_session_date, sessions_completed++
    └─ IF sessions >= 10 → ADD TAG: Loyal Customer
```

### Example 2: Monthly Payout Flow
```
TRIGGER: Scheduled (1st of month, 2:00 AM)
├─ ACTION 1: Query all tutors with completed sessions
├─ ACTION 2: Calculate earnings for each
│   ├─ Gross: sessions × rate × 0.85
│   ├─ Deductions: no-shows × 50%, low rating × 10%
│   └─ Bonuses: perfect attendance +500, rating >4.8 +5%, 10+ sessions +200
├─ ACTION 3: Process EFT transfers
├─ ACTION 4: Create payout records
├─ ACTION 5: Send tutor payout email
│   └─ Include: earnings breakdown, bank confirmation, tax invoice link
├─ ACTION 6: Update FluentCRM
│   └─ SET: last_payout_date, total_earned += amount
└─ ACTION 7: Send admin report
    └─ Summary: total payouts, tutors processed, any errors
```

### Example 3: Quality Control Flow
```
TRIGGER: Rating Submitted (< 4.0 stars)
├─ ACTION 1: Update tutor average rating meta
├─ ACTION 2: Record rating in ngt_ratings table
├─ ACTION 3: Email tutor feedback
├─ ACTION 4: CONDITIONAL:
│   ├─ IF avg rating < 4.0
│   │   ├─ EMAIL: Performance improvement notice
│   │   ├─ TAG: Review Needed
│   │   ├─ REDUCE: Search ranking visibility (temporary)
│   │   └─ IF avg rating < 3.5
│   │       └─ ADMIN ALERT: Manual review required
│   │
│   └─ IF avg rating >= 4.8
│       ├─ ADD TAG: Top Rated
│       ├─ INCREASE: Search visibility (permanent)
│       └─ IF rating count >= 50
│           └─ AWARD: Popular Tutor badge
│
└─ ACTION 5: FluentCRM contact update
    └─ SET: latest_rating, avg_rating_given
```

---

## DATABASE SCHEMA

### ngt_earnings
```sql
id                  BIGINT PRIMARY KEY
tutor_id            BIGINT (FK to wp_users)
session_id          BIGINT (FK to wp_posts)
amount              DECIMAL(10,2)        -- gross session amount
platform_fee        DECIMAL(10,2)        -- 15% of amount
penalties           DECIMAL(10,2)        -- no-shows, low ratings
bonuses             DECIMAL(10,2)        -- perfect attendance, high rating
net_amount          DECIMAL(10,2)        -- amount - fee - penalties + bonuses
status              VARCHAR(20)          -- pending, completed, disputed
created_at          DATETIME
updated_at          DATETIME
```

### ngt_ratings
```sql
id                  BIGINT PRIMARY KEY
rater_id            BIGINT (FK to wp_users)
rater_type          ENUM('student', 'tutor')
target_id           BIGINT (FK to wp_users)
session_id          BIGINT (FK to wp_posts)
rating              INT (1-5)
comment             TEXT
created_at          DATETIME
updated_at          DATETIME
UNIQUE(rater_id, session_id, rater_type)
```

### ngt_payouts
```sql
id                  BIGINT PRIMARY KEY
tutor_id            BIGINT (FK to wp_users)
payout_date         DATE
amount              DECIMAL(10,2)
status              VARCHAR(20)          -- pending, processing, completed, failed
bank_account        VARCHAR(100)         -- encrypted
reference           VARCHAR(100)         -- EFT reference
notes               TEXT
created_at          DATETIME
UNIQUE(tutor_id, payout_date)
```

### ngt_referrals
```sql
id                  BIGINT PRIMARY KEY
referrer_id         BIGINT (FK to wp_users)
referred_user_id    BIGINT (FK to wp_users, nullable)
referral_code       VARCHAR(50) UNIQUE
reward_amount       DECIMAL(10,2)        -- default 50
reward_status       VARCHAR(20)          -- pending, completed
created_at          DATETIME
```

### ngt_session_logs
```sql
id                  BIGINT PRIMARY KEY
session_id          BIGINT (FK to wp_posts)
tutor_id            BIGINT (FK to wp_users)
student_id          BIGINT (FK to wp_users)
status              VARCHAR(20)          -- completed, no_show, cancelled
notes               TEXT                 -- session notes
recording_url       VARCHAR(255)         -- video recording URL
material_url        VARCHAR(255)         -- lesson materials ZIP
created_at          DATETIME
```

---

## CUSTOM USER META FIELDS

### Tutors
```
_ngt_verified                 INT (0/1) — Is profile verified
_ngt_average_rating          FLOAT — Average rating (1-5)
_ngt_sessions_taught         INT — Total sessions conducted
_ngt_earnings_YYYY-MM        SERIALIZED ARRAY
  └─ gross, platform_fee, penalties, bonuses, net
_ngt_bank_account            STRING (encrypted) — Bank details for payout
_ngt_badge_*                 INT (timestamp) — Achievement badges
_ngt_achievement_*           INT (timestamp) — Achievements earned
_ngt_last_payout_date        DATETIME — Last successful payout
_ngt_total_earned            DECIMAL — Lifetime earnings
```

### Students
```
_ngt_sessions_completed      INT — Total sessions attended
_ngt_account_balance         DECIMAL — Credit balance
_ngt_last_booking            DATETIME — Last session date
_ngt_achievement_*           INT (timestamp) — Badges earned
_ngt_badge_*                 INT (timestamp) — Achievement badges
_ngt_total_spent             DECIMAL — Total amount spent
_ngt_average_rating_given    FLOAT — Average rating student gives
_ngt_referral_code           VARCHAR — Their personal referral code
```

---

## CONFIGURATION OPTIONS

```php
// In settings or wp-config.php

// Platform fees
define( 'NGT_PLATFORM_FEE', 0.15 );          // 15% fee
define( 'NGT_MIN_PAYOUT', 100 );             // Minimum R100

// Session settings
define( 'NGT_SESSION_REMINDER_HOURS', 24 );  // Reminder 24h before
define( 'NGT_SESSION_RECORDING_DAYS', 30 );  // Keep recordings 30 days

// Quality control
define( 'NGT_LOW_RATING_THRESHOLD', 4.0 );   // Alert if < 4.0
define( 'NGT_TOP_RATING_THRESHOLD', 4.8 );   // Badge if >= 4.8
define( 'NGT_REVIEW_COUNT_BADGE', 50 );      // Badge at 50 reviews

// Payout settings
define( 'NGT_PAYOUT_DAY', 1 );                // 1st of month
define( 'NGT_PAYOUT_HOUR', 2 );               // 2:00 AM

// Referral settings
define( 'NGT_REFERRAL_REWARD', 50 );          // R50 per referral
define( 'NGT_AFFILIATE_PERCENT', 0.10 );      // 10% of tutor earnings
define( 'NGT_AFFILIATE_MONTHS', 6 );          // For first 6 months

// Payment gateways
define( 'NGT_PAYFAST_MERCHANT_ID', '...' );
define( 'NGT_PAYFAST_MERCHANT_KEY', '...' );
define( 'NGT_PEACH_PAYMENTS_KEY', '...' );
```

---

## TESTING & QA

### Unit Tests
```php
// Test earnings calculation
$earnings = ngt_calculate_tutor_earnings( 123, '2024-02' );
assert( $earnings['net'] == expected_value );

// Test rating update
ngt_update_tutor_average_rating( 123 );
assert( get_user_meta( 123, '_ngt_average_rating' ) == 4.8 );

// Test achievement award
ngt_award_achievement( 456, 'quick_learner' );
assert( get_user_meta( 456, '_ngt_achievement_quick_learner' ) );
```

### Integration Tests
```php
// Test complete booking flow
1. Create parent user
2. Create tutor user
3. Create booking via Amelia
4. Verify FluentCRM contact created
5. Mark session completed
6. Verify earnings recorded
7. Submit rating
8. Verify tutor average updated
```

### Load Testing
- Simulate 100+ concurrent bookings
- Test payout processing with 1000+ tutors
- Dashboard queries with year+ of data

---

## TROUBLESHOOTING

### Issue: Payouts not processing
```
1. Check wp-cron is running: wp cron test
2. Verify ngt_monthly_payout_hook is scheduled: wp cron list
3. Check tutor bank accounts are configured: wp user meta get {tutor_id} _ngt_bank_account
4. Verify earnings were recorded: SELECT * FROM wp_ngt_earnings WHERE status = 'pending'
5. Check for PHP errors in error log
```

### Issue: Ratings not updating average
```
1. Verify rating was inserted: SELECT * FROM wp_ngt_ratings WHERE session_id = {id}
2. Check ngt_get_tutor_average_rating returns correct value
3. Verify update_user_meta is working: wp user meta get {tutor_id} _ngt_average_rating
4. Check for SQL errors in debug log
```

### Issue: FluentCRM not syncing
```
1. Verify plugin is installed and activated: wp plugin list | grep fluent
2. Check API is enabled in FluentCRM settings
3. Verify webhook is configured: do_action( 'fluentcrm_contact_added_to_list' )
4. Test with: wp eval-file test-fluent-sync.php
```

---

## SECURITY CHECKLIST

- [ ] All inputs sanitized (sanitize_text_field, sanitize_email, etc.)
- [ ] All outputs escaped (esc_html, esc_attr, wp_kses_post)
- [ ] All database queries use prepared statements ($wpdb->prepare)
- [ ] Bank account data encrypted at rest
- [ ] API endpoints require authentication (Bearer token)
- [ ] Rate limiting on payment endpoints
- [ ] HTTPS enforced for all pages
- [ ] SQL injection prevented via parameterized queries
- [ ] XSS prevented via output escaping
- [ ] CSRF protected via nonces (wp_nonce_field, check_admin_referer)
- [ ] Session data validated on every request
- [ ] Payment data PCI-DSS compliant
- [ ] Audit logs for admin actions
- [ ] Regular security audits (OWASP Top 10)

---

## PERFORMANCE OPTIMIZATION

### Database
```sql
-- Add indices for common queries
CREATE INDEX idx_tutor_rating ON wp_ngt_ratings(target_id);
CREATE INDEX idx_session_tutor ON wp_ngt_earnings(tutor_id, created_at);
CREATE INDEX idx_payout_date ON wp_ngt_payouts(payout_date, status);
```

### Caching
```php
// Cache tutor average rating
wp_cache_set( 'tutor_rating_' . $tutor_id, $avg, 'ngt', 3600 );

// Cache dashboard data (1 hour)
wp_cache_set( 'dashboard_tutor_' . $user_id, $data, 'ngt', 3600 );

// Transient for temporary data
set_transient( 'ngt_payout_processing', true, 300 );
```

### Lazy Loading
- Load dashboard charts via AJAX
- Paginate earnings history (50 per page)
- Load recent feedback via AJAX on scroll

---

## DEPLOYMENT CHECKLIST

- [ ] Database tables created via activation hook
- [ ] All plugins installed and activated
- [ ] FluentCRM segments created
- [ ] Amelia categories configured
- [ ] Payment gateway credentials set
- [ ] Email templates customized
- [ ] Cron jobs verified running
- [ ] SSL certificate installed
- [ ] Backups scheduled (daily)
- [ ] Error logging enabled
- [ ] Performance monitoring in place
- [ ] Admin dashboards tested
- [ ] Parent/tutor flows tested end-to-end
- [ ] Payout system tested (dry run)

---

**End of Implementation Guide**
