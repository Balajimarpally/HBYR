# H-BY-R - The Bangle Atelier

![H-BY-R Logo](https://img.shields.io/badge/H--BY--R-The%20Bangle%20Atelier-orange?style=for-the-badge)

A premium handmade silk and art bangle atelier website showcasing exquisite handcrafted jewelry. This is a modern, responsive web application built with React, TypeScript, Tailwind CSS, and Supabase.

## 🌟 Features

- **Elegant Homepage**: Hero section with brand story, handcrafted features, and featured designs
- **Design Gallery**: Responsive grid layout showcasing all bangle designs with search functionality
- **Interest Form**: Modal form for capturing customer inquiries with validation
- **Database Integration**: Supabase backend for designs and customer inquiries
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Premium UI/UX**: Silk-inspired aesthetic with smooth animations and transitions
- **SEO Ready**: Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display + Inter)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn package manager
- A Supabase account (free tier works perfectly)

## 🚀 Getting Started

### Step 1: Clone the Repository

\`\`\`bash
git clone <your-repository-url>
cd h-by-r-website
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install all required packages including:
- React and React DOM
- TypeScript
- Tailwind CSS
- Supabase JavaScript client
- Lucide React icons
- Vite and related dev dependencies

### Step 3: Set Up Supabase Database

#### 3.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Fill in your project details:
   - **Name**: H-BY-R (or any name you prefer)
   - **Database Password**: Choose a secure password (save this!)
   - **Region**: Select the region closest to your users
5. Click "Create new project" and wait for setup to complete (1-2 minutes)

#### 3.2 Get Your Supabase Credentials

1. In your Supabase project dashboard, click on "Settings" (gear icon)
2. Navigate to "API" section
3. Copy the following values:
   - **Project URL** (under "Project URL")
   - **Anon/Public Key** (under "Project API keys" → "anon public")

#### 3.3 Configure Environment Variables

1. Open the \`.env\` file in the project root
2. Replace the placeholder values with your actual Supabase credentials:

\`\`\`env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
\`\`\`

**Important**: Never commit the \`.env\` file with real credentials to version control!

#### 3.4 Database Schema Setup

The database tables are already created if you're using this project. The schema includes:

**Tables:**
1. \`designs\` - Stores bangle design information
   - id (uuid, primary key)
   - title (text) - Design name
   - description (text) - Design details
   - image_url (text) - Image URL
   - category (text) - Category name
   - is_featured (boolean) - Show on homepage
   - display_order (integer) - Display sequence
   - created_at (timestamp) - Creation date

2. \`inquiries\` - Stores customer interest submissions
   - id (uuid, primary key)
   - name (text) - Customer name
   - mobile (text) - Customer mobile number
   - email (text) - Customer email
   - design_id (uuid, optional) - Reference to design
   - design_title (text, optional) - Design name
   - source_page (text) - Page origin (Home/Designs)
   - created_at (timestamp) - Submission date

**Row Level Security (RLS):**
- Designs: Public read access, authenticated write access
- Inquiries: Public insert access, authenticated read access

### Step 4: Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

The application will start on \`http://localhost:5173\`

**Note**: The dev server starts automatically. You don't need to run this command manually.

### Step 5: Build for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the \`dist\` folder.

### Step 6: Preview Production Build

\`\`\`bash
npm run preview
\`\`\`

## 📁 Project Structure

\`\`\`
h-by-r-website/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.tsx       # Navigation header with logo and menu
│   │   ├── Footer.tsx       # Footer with contact and social links
│   │   └── InterestModal.tsx # Modal form for inquiries
│   ├── pages/               # Page components
│   │   ├── HomePage.tsx     # Landing page with hero and featured designs
│   │   └── DesignsPage.tsx  # Full gallery with search
│   ├── lib/                 # Utilities and configurations
│   │   └── supabase.ts      # Supabase client setup and types
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and animations
├── supabase/
│   └── migrations/          # Database migration files
├── .env                     # Environment variables (NOT in git)
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.ts           # Vite configuration
└── README.md                # This file
\`\`\`

## 🎨 Customization Guide

### Adding New Designs

#### Option 1: Using Supabase Dashboard (Current Method)

1. Open your Supabase project dashboard
2. Navigate to "Table Editor"
3. Select the \`designs\` table
4. Click "Insert row" button
5. Fill in the design details:
   - **title**: Name of the design
   - **description**: Detailed description
   - **image_url**: Full URL to the image (use stock photos from Pexels or your own hosted images)
   - **category**: Category name (e.g., "Silk Art", "Traditional", "Bridal Collection")
   - **is_featured**: true/false (featured designs appear on homepage)
   - **display_order**: Number for ordering (lower numbers appear first)
6. Click "Save"
7. Refresh your website to see the new design

**Example:**
\`\`\`
title: "Sunset Glow Collection"
description: "Warm orange and golden silk threads woven together..."
image_url: "https://images.pexels.com/photos/123456/..."
category: "Contemporary"
is_featured: false
display_order: 9
\`\`\`

#### Option 2: Programmatically (for bulk imports)

Create a script or use the SQL editor in Supabase:

\`\`\`sql
INSERT INTO designs (title, description, image_url, category, is_featured, display_order)
VALUES (
  'Your Design Title',
  'Detailed description of the design...',
  'https://images.pexels.com/photos/...',
  'Category Name',
  false,
  10
);
\`\`\`

### Changing Images

**Recommended Image Sources:**
1. **Pexels** (Free, high-quality): https://www.pexels.com/search/bangles/
2. **Unsplash** (Free, professional): https://unsplash.com/s/photos/jewelry
3. **Your Own Images**: Host on Supabase Storage or image hosting services

**Image Guidelines:**
- **Resolution**: Minimum 800x800px (square images work best)
- **Format**: JPG or PNG
- **Size**: Optimize to under 500KB for fast loading
- **Aspect Ratio**: 1:1 (square) recommended for consistent gallery display

**To Update an Existing Design's Image:**
1. Go to Supabase Table Editor → \`designs\` table
2. Find the design row
3. Click on the \`image_url\` field
4. Update with new image URL
5. Save

### Updating Contact Information

Edit \`src/components/Footer.tsx\`:

\`\`\`typescript
// Line 21-26: Update email
<a href="mailto:your-email@domain.com">
  <span>your-email@domain.com</span>
</a>

// Line 28-33: Update phone
<a href="tel:+919876543210">
  <span>+91 98765 43210</span>
</a>
\`\`\`

### Changing Social Media Links

Edit \`src/components/Footer.tsx\`:

\`\`\`typescript
// Line 41: Instagram link
<a href="https://instagram.com/your-handle">

// Line 49: Facebook link
<a href="https://facebook.com/your-page">
\`\`\`

### Modifying Colors and Branding

The design uses an amber/gold color scheme. To change:

1. **Primary Colors** - Edit \`tailwind.config.js\`:
\`\`\`javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#fef3c7',   // Lightest
        600: '#d97706',  // Main brand color
        700: '#b45309',  // Darker shade
      }
    }
  }
}
\`\`\`

2. **Gradient Backgrounds** - Search and replace in components:
   - \`from-amber-600\` → \`from-your-color-600\`
   - \`to-amber-700\` → \`to-your-color-700\`

3. **Fonts** - Edit \`src/index.css\`:
\`\`\`css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap');

body {
  font-family: 'Your Font', sans-serif;
}
\`\`\`

## 📊 Viewing Customer Inquiries

### Method 1: Supabase Dashboard

1. Log in to your Supabase project
2. Navigate to "Table Editor"
3. Click on the \`inquiries\` table
4. View all customer submissions with:
   - Customer name, mobile, email
   - Design they're interested in
   - Timestamp of inquiry
   - Source page (Home or Designs)

### Method 2: Export to CSV/Excel

1. In the Supabase Table Editor, click on \`inquiries\` table
2. Use the filter and search features
3. Click the "Export" button to download as CSV
4. Open in Excel or Google Sheets

### Method 3: Create an Admin Dashboard (Future Enhancement)

See "Future Enhancements" section below for admin panel features.

## 🧪 Testing

### Form Validation Testing

The form validates:
- **Name**: Minimum 2 characters required
- **Mobile**: Must be 10-12 digits (numbers only)
- **Email**: Must be valid email format (name@domain.com)

Test cases:
1. Try submitting with empty fields → Should show validation errors
2. Enter invalid mobile (e.g., "123") → Should show mobile error
3. Enter invalid email (e.g., "test@") → Should show email error
4. Submit valid data → Should show success message

### Browser Testing

Test on:
- ✅ Chrome/Edge (Desktop & Mobile)
- ✅ Safari (Desktop & iOS)
- ✅ Firefox (Desktop)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

### Responsive Testing

Check layouts at:
- 📱 Mobile: 375px - 767px
- 📱 Tablet: 768px - 1023px
- 💻 Desktop: 1024px and above

## 🚀 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure build settings:
   - **Build command**: \`npm run build\`
   - **Publish directory**: \`dist\`
6. Add environment variables:
   - \`VITE_SUPABASE_URL\`: Your Supabase URL
   - \`VITE_SUPABASE_ANON_KEY\`: Your Supabase anon key
7. Click "Deploy site"

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: \`npm run build\`
   - **Output Directory**: \`dist\`
6. Add environment variables (same as Netlify)
7. Click "Deploy"

### Custom Domain Setup

After deployment:
1. Purchase a domain (e.g., from Namecheap, GoDaddy)
2. In Netlify/Vercel, go to "Domain settings"
3. Add your custom domain
4. Update DNS records as instructed
5. Wait for DNS propagation (up to 48 hours)

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit \`.env\` to Git
2. **API Keys**: Keep Supabase keys secure, never expose service role key
3. **Row Level Security**: Always enabled on all tables
4. **HTTPS**: Use SSL certificates (automatic on Netlify/Vercel)
5. **Input Validation**: Always validate form inputs on frontend and backend

## 🐛 Troubleshooting

### Images Not Loading
- ✅ Check if image URLs are accessible in browser
- ✅ Verify HTTPS URLs (not HTTP)
- ✅ Ensure images are publicly accessible
- ✅ Check browser console for CORS errors

### Form Not Submitting
- ✅ Verify Supabase credentials in \`.env\`
- ✅ Check browser console for errors
- ✅ Verify RLS policies are correctly set
- ✅ Test database connection in Supabase dashboard

### Build Errors
- ✅ Delete \`node_modules\` and \`package-lock.json\`
- ✅ Run \`npm install\` again
- ✅ Check for TypeScript errors: \`npm run typecheck\`
- ✅ Ensure all imports are correct

### Styling Issues
- ✅ Clear browser cache
- ✅ Check if Tailwind is properly configured
- ✅ Verify custom CSS in \`index.css\`
- ✅ Inspect element to see applied styles

## 📈 Performance Optimization

### Current Optimizations
- ✅ Lazy loading images with \`loading="lazy"\`
- ✅ Optimized fonts with Google Fonts display=swap
- ✅ Minimized bundle size with Vite
- ✅ CSS purging with Tailwind
- ✅ Efficient React re-renders

### Further Optimizations (Optional)
- 🔄 Add image CDN (Cloudinary, ImageKit)
- 🔄 Implement service workers for offline support
- 🔄 Add skeleton loaders for better perceived performance
- 🔄 Use WebP format for images
- 🔄 Enable gzip compression on server

## 🔮 Future Enhancements

The following features are **not included** in the current version but are planned for future releases:

### 1. Admin Dashboard (High Priority)
**Purpose**: Allow business owner to manage designs without touching code

**Features**:
- Login page with Supabase authentication
- Add new designs with image upload
- Edit existing designs
- Delete designs
- View all customer inquiries
- Export inquiries to CSV

**Implementation Steps**:
1. Create protected admin routes
2. Build admin login page
3. Set up Supabase Storage for image uploads
4. Create design management interface
5. Build inquiry management dashboard

**Estimated Effort**: 2-3 weeks

### 2. Email Notifications (Medium Priority)
**Purpose**: Notify admin when new inquiry is submitted

**Features**:
- Automatic email to admin on new inquiry
- Email template with customer details
- Option to reply directly to customer

**Implementation**:
- Use Supabase Edge Functions
- Integrate with SendGrid or Resend
- Set up email templates

**Estimated Effort**: 1 week

### 3. WhatsApp Integration (Medium Priority)
**Purpose**: Allow customers to inquire via WhatsApp

**Features**:
- WhatsApp button on design cards
- Pre-filled message with design details
- Direct link to business WhatsApp number

**Implementation**: Simple - just add WhatsApp link with pre-filled message

**Estimated Effort**: 1 day

### 4. Advanced Features (Low Priority)
- 🔄 Multi-language support (English/Hindi)
- 🔄 Shopping cart and checkout (if selling directly)
- 🔄 Customer testimonials section
- 🔄 Design categories page
- 🔄 Design favorites/wishlist
- 🔄 Advanced search filters (price, color, category)
- 🔄 Newsletter subscription
- 🔄 Blog section for design stories

### 5. Analytics Integration
- 🔄 Google Analytics for visitor tracking
- 🔄 Track which designs get most interest
- 🔄 Conversion rate monitoring
- 🔄 Popular page analytics

## 🎓 Code Comments Guide

All code includes inline comments for clarity:

\`\`\`typescript
// Example from InterestModal.tsx

// Validate form fields before submission
const validateForm = () => {
  const newErrors: Record<string, string> = {};

  // Name must be at least 2 characters
  if (formData.name.trim().length < 2) {
    newErrors.name = 'Name must be at least 2 characters';
  }

  // Mobile must be 10-12 digits
  if (!/^[0-9]{10,12}$/.test(formData.mobile.replace(/\s/g, ''))) {
    newErrors.mobile = 'Please enter a valid 10-12 digit mobile number';
  }

  // Email must be valid format
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email)) {
    newErrors.email = 'Please enter a valid email address';
  }

  return Object.keys(newErrors).length === 0;
};
\`\`\`

## 📞 Support

If you encounter any issues:
1. Check this README thoroughly
2. Review code comments in the files
3. Check browser console for errors
4. Review Supabase dashboard for database issues
5. Check deployment platform logs (Netlify/Vercel)

## 📄 License

This project is created for H-BY-R - The Bangle Atelier. All rights reserved.

---

**Built with ❤️ for H-BY-R - Where every bangle tells a story.**

## 🎨 Design Philosophy

H-BY-R represents the intersection of tradition and modernity. Our design choices reflect:

- **Premium Feel**: Gold/amber color palette inspired by silk and jewelry
- **Elegant Typography**: Playfair Display serif for headings (classic), Inter sans-serif for body (modern readability)
- **Handcrafted Touch**: Smooth animations and micro-interactions that feel organic
- **Minimal Complexity**: Clean layouts that let the designs shine
- **Responsive Excellence**: Every element adapts beautifully across all devices
- **Accessibility First**: High contrast ratios, keyboard navigation, screen reader support

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Author**: H-BY-R Development Team
