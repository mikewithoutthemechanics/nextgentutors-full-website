# NextGen Tutors - Plugin Integration Guide

## Installed Plugins Analysis

Based on your plugin list, here's how to integrate the HTML designs with your WordPress setup:

---

## 🎨 **Page Builder Recommendation**

You have both **Elementor** and **WPBakery Page Builder** installed. For optimal results:

### **Use Elementor** (Recommended)
- Modern, intuitive interface
- Better performance
- Active development & support
- Easier to recreate the HTML designs

**OR**

### **Use WPBakery**
- If already using it extensively
- Works with ThemeREX Addons you have installed

---

## 📦 **Key Plugins to Use for Each Feature**

### **Hero Sliders** (Homepage)
**Plugin:** Slider Revolution
- Create 3 slides matching the homepage hero
- Use layer animations for text fade-ins
- Set auto-advance to 5 seconds
- Add gradient overlays over images

**Alternative:** Essential Grid (more flexible)

---

### **Animations** (All Pages)
**Plugins to Use:**
1. **Animate It!** - For scroll-triggered animations
   - Apply to cards, sections as they enter viewport
   - Use "fadeInUp" for cards
   - Use "slideInLeft" for hero content

2. **Animation Addons** - Enhanced animation library
   - 3D transforms for card hovers
   - Parallax effects

3. **Animations for Blocks** - If using Gutenberg blocks

**CSS Animations:** The HTML already includes custom CSS animations - these can be added to your theme's custom CSS or child theme.

---

### **Booking & Tutoring Platform**
**Plugin:** Amelia
- **Find a Tutor page:** Create "employees" for each tutor
- **Booking system:** Enable calendar booking
- **Tutor profiles:** Use Amelia's employee profiles
- **Session packages:** Configure service packages (10-session, monthly)

**Plugin:** MasterStudy LMS WordPress Plugin
- **Course integration:** If offering video courses alongside tutoring
- **Tutor profiles:** Extended profiles with qualifications
- **Progress tracking:** Student dashboards

---

### **Contact Forms**
**Plugin:** Contact Form 7 (Simple)
- Create form for Contact page
- Style to match design

**Plugin:** Fluent Forms (Advanced - Recommended)
- Better UI/UX than CF7
- Conditional logic
- Multi-step forms for tutor applications
- Integrates with FluentCRM

---

### **CRM & Email Marketing**
**Plugin:** FluentCRM
- Capture leads from contact forms
- Segment: Parents, Tutors, Students
- Automated email sequences

**Plugin:** MC4WP: Mailchimp
- Newsletter signups
- Sync with Mailchimp lists

---

### **E-Commerce** (Pricing Packages)
**Plugin:** WooCommerce
- Create products for:
  - Pay As You Go (R400/hour)
  - 10 Session Package (R3,600)
  - Monthly Unlimited (R5,500)
- Use WooCommerce Bookings extension with Amelia

---

### **Popups & CTAs**
**Plugin:** Popup Maker
- Exit-intent popup: "Get 10% off first session"
- Timed popup after 30 seconds
- Targeted to new visitors

**Plugin:** Bolt CTA Button
- Floating "Book Now" button
- Sticky header CTA

---

### **SEO**
**Plugin:** SEO Engine
- Configure meta titles/descriptions
- Schema markup for tutor profiles
- Local SEO for SA targeting

---

### **Performance**
**Plugin:** LiteSpeed Cache
- Enable page caching
- Image optimization
- Minify CSS/JS
- CDN integration

---

### **Galleries & Portfolios**
**Plugin:** Visual Portfolio
- Create tutor gallery grid on Find a Tutor page
- Filterable by subject/grade
- Hover effects

---

### **Automation**
**Plugin:** AutomatorWP
- Automate: When user books → Add to FluentCRM
- When tutor applies → Send to review queue
- When package purchased → Create booking credits

---

## 🔧 **Implementation Steps**

### **Step 1: Choose Your Page Builder**
```
Elementor (recommended) OR WPBakery
```

### **Step 2: Create Pages**
1. Homepage - Import slider from Slider Revolution
2. Find a Tutor - Build with Amelia booking + Visual Portfolio
3. Become a Tutor - Fluent Forms for application
4. Pricing - WooCommerce products + custom HTML
5. Contact - Fluent Forms + contact info
6. About Us - Standard page with stats

### **Step 3: Configure Amelia**
```
Settings > Employees = Tutors
Settings > Services = Tutoring Sessions
Settings > Packages = 10-session, Monthly plans
Customize > Match brand colors (#0066CC, #00C896)
```

### **Step 4: Setup Slider Revolution**
```
Import HTML hero content as 3 slides
Add gradient overlay layers
Configure animations (slideInLeft for text)
Set 5-second auto-advance
```

### **Step 5: Add Custom CSS**
Copy animations and styles from HTML files to:
```
Appearance > Customize > Additional CSS
```
OR create a child theme

### **Step 6: Configure Forms**
```
Fluent Forms > Create:
- Contact Form (Contact page)
- Tutor Application Form (Become a Tutor)
- Quick Find Tutor Form (Homepage widget)
```

### **Step 7: WooCommerce Products**
```
Products > Add New:
1. "Hourly Session" - R400 (simple product)
2. "10 Session Package" - R3,600 (simple product with 10% badge)
3. "Monthly Unlimited" - R5,500 (subscription if using WooCommerce Subscriptions)
```

### **Step 8: Animations**
```
Animate It! > Settings:
- Enable scroll-triggered animations
- Apply to sections with class "animate-on-scroll"
- Use fadeInUp, slideInLeft effects
```

---

## 🎯 **Page-by-Page Plugin Mapping**

| Page | Primary Plugins | Secondary Plugins |
|------|----------------|-------------------|
| **Homepage** | Slider Revolution, Elementor | Animate It!, Popup Maker |
| **Find a Tutor** | Amelia, Visual Portfolio | Animate It!, Fluent Forms |
| **Become a Tutor** | Fluent Forms, Elementor | Animate It! |
| **Pricing** | WooCommerce, Elementor | Animate It! |
| **Contact** | Fluent Forms, Elementor | None |
| **About Us** | Elementor | Animate It! |

---

## 📋 **Custom Code Needed**

Some features from the HTML need custom code:

### **Earnings Calculator** (Become a Tutor page)
Add JavaScript to theme or use HTML widget:
```javascript
// Already in become-a-tutor.html
// Copy the calculator section and JS
```

### **Parallax Hero Backgrounds**
Add to theme's functions.php or custom JS:
```javascript
// Already in all HTML files
// Scroll-based transform for .hero-bg elements
```

### **3D Card Hover Effects**
Add to custom CSS:
```css
/* Already in HTML files */
/* Copy the .tutor-card:hover and transform styles */
```

---

## 🚀 **Recommended Workflow**

1. **Deactivate unused plugins** to improve performance:
   - Keep ONE page builder (Elementor OR WPBakery, not both)
   - If not using Tutor LMS, deactivate (you have MasterStudy)

2. **Start with Homepage**
   - Build in Elementor
   - Import Slider Revolution slider
   - Add Amelia booking widget

3. **Configure Amelia First**
   - Add 3-5 sample tutors
   - Configure services and pricing
   - Test booking flow

4. **Then build remaining pages**
   - Use HTML as design reference
   - Recreate layouts in Elementor
   - Style with custom CSS

5. **Add animations last**
   - Install Animate It!
   - Apply to elements
   - Test scroll triggers

---

## ⚠️ **Plugin Conflicts to Watch**

- **Elementor + WPBakery** - Choose one
- **Multiple animation plugins** - May cause JS conflicts
- **Multiple form plugins** - Fluent Forms is most powerful
- **Tutor Plugin + MasterStudy** - Choose one LMS

---

## 💡 **Pro Tips**

1. **Use Elementor Templates** - Save sections as templates for reuse
2. **Lazy Load Images** - LiteSpeed Cache handles this
3. **Mobile Optimization** - Test all pages on mobile view
4. **Form Integrations** - Connect Fluent Forms to FluentCRM for automation
5. **A/B Testing** - Use Popup Maker for conversion optimization

---

## 📞 **Need Help?**

The HTML files contain all the design, copy, and functionality. Use them as:
- **Visual reference** for building in Elementor/WPBakery
- **Code source** for custom CSS/JS
- **Content guide** for all copy and messaging

All animations, interactions, and styles can be recreated using your installed plugins + custom CSS.
