
# 🔍 WhereIsMyStuff

A **modern, futuristic Lost & Found platform** for college campuses with smooth animations, dark theme, and glassmorphism design.

**Live Preview**: http://localhost:5173/ (after running dev server)
**GitHub Repo**: https://github.com/Harsh6465/WhereIsMyStuff.git
**Design Reference**: https://www.figma.com/design/aMoxdvoiGdT9nsZAkrzCrF/WhereIsMyStuff

---

## 📋 Table of Contents
- [Quick Start](#-quick-start)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Available Routes](#-available-routes)
- [Component Guide](#-component-guide)
- [Styling System](#-styling-system)
- [Development](#-development)
- [Deployment](#-deployment)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Harsh6465/WhereIsMyStuff.git
cd WhereIsMyStuff

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:5173/
```

### Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

---

## ✨ Features

### 🏠 Landing Page (Public)
- **Hero Section** - Animated gradient background with floating cards
- **Features Section** - 6 glowing feature cards with descriptions
- **How It Works** - Timeline showing Report → Search → Connect workflow
- **Call-to-Action** - Dual buttons for Get Started & Browse Items
- **Smooth Animations** - BlurText, parallax effects, subtle background bubbles
- **Responsive** - Mobile, tablet, and desktop optimized

### 📊 Dashboard (Protected)
- **Statistics Cards** - Live counts for Lost Items, Found Items, Messages, Resolved
- **Quick Actions** - Report Lost, Report Found, Browse Items, My Reports
- **Recent Activity** - Lists of recent lost and found items
- **Unread Messages** - Floating alert banner
- **Dark Futuristic Theme** - Purple/pink gradients with glassmorphism
- **Smooth Animations** - Staggered entrance animations on load

### 👤 Profile & Settings (Protected)
- **Profile Management**
  - Edit name and phone number
  - Upload profile picture
  - View user statistics (Lost, Found, Resolved counts)
  
- **Privacy Settings**
  - Show/hide profile to campus
  - Allow item tracking & matching
  - Animated toggle switches
  
- **Notification Settings**
  - Match notifications
  - Message notifications
  - Activity & updates
  - Individual toggles with smooth transitions
  
- **Account Actions**
  - Sign Out
  - Delete Account

### 🔍 Browse Items (Public)
- **Search & Filter** - Search bar with glassmorphic styling
- **Tab Navigation** - All Items, Lost Only, Found Only
- **Item Grid** - Responsive grid with 3D tilt cards
- **Item Details** - Status badge, location, date, description
- **Action Buttons** - View Details & Message owner
- **Dark Theme** - Consistent with landing & dashboard

### 🎨 Component Library
- **BlurText.tsx** - Animated blur-in text entrance
- **TiltedCard.tsx** - 3D tilt on mouse movement with spring physics
- **ItemCard.tsx** - Production-ready item display card
- **BorderGlow.tsx** - Reusable glowing card wrapper
- **Navbar.tsx** - Sticky navigation with scroll detection

### 🎯 Additional Features
- Protected routes with authentication
- Responsive design (mobile, tablet, desktop)
- Smooth scroll animations
- Glassmorphism effects
- Glowing shadows & borders
- Interactive hover effects

---

## 🛠️ Tech Stack

### Frontend Framework
- **React** 18.3.1 - UI library
- **React Router** 7.13 - Client-side routing
- **TypeScript** - Type safety

### Build & Development
- **Vite** 6.4.2 - Lightning-fast build tool
- **PostCSS** 8 - CSS transformations
- **Tailwind CSS** 4.1.12 - Utility-first CSS framework

### Animations & Motion
- **Motion (Framer Motion)** - Smooth animations & transitions
- **Lenis** - Smooth scroll physics

### UI Components & Icons
- **Radix UI** - Accessible component library (40+ components)
- **Material-UI** 7.3.5 - UI components
- **Lucide React** - Beautiful SVG icons (200+)

### Styling
- **Tailwind CSS** - Utility classes
- **Custom CSS** - Animations, keyframes, effects
- **Glassmorphism** - Frosted glass effects

---

## 📁 Project Structure

```
WhereIsMyStuff/
├── src/
│   ├── main.tsx                 # Entry point
│   ├── app/
│   │   ├── App.tsx              # Router setup
│   │   ├── routes.tsx           # Route definitions
│   │   ├── pages/
│   │   │   ├── Landing.tsx      # Landing page
│   │   │   ├── Dashboard.tsx    # Dashboard (protected)
│   │   │   ├── Profile.tsx      # Profile/Settings (protected)
│   │   │   ├── BrowseItems.tsx  # Browse items (public)
│   │   │   ├── Login.tsx        # Login page
│   │   │   ├── Signup.tsx       # Signup page
│   │   │   ├── ReportLost.tsx   # Report lost item
│   │   │   ├── ReportFound.tsx  # Report found item
│   │   │   ├── MyReports.tsx    # User's reports
│   │   │   ├── ItemDetails.tsx  # Item details view
│   │   │   ├── Messages.tsx     # Messages list
│   │   │   ├── Chat.tsx         # Chat/Messaging
│   │   │   └── ...
│   │   ├── components/
│   │   │   ├── Layout.tsx           # Page wrapper
│   │   │   ├── Navbar.tsx           # Navigation
│   │   │   ├── ProtectedRoute.tsx   # Auth guard
│   │   │   ├── Sidebar.tsx          # Sidebar menu
│   │   │   ├── BlurText.tsx         # Animated text
│   │   │   ├── TiltedCard.tsx       # 3D card
│   │   │   ├── TiltedCard.css       # Card styles
│   │   │   ├── ItemCard.tsx         # Item display
│   │   │   ├── BorderGlow.tsx       # Glow wrapper
│   │   │   ├── ScrollStack.tsx      # Scroll stack
│   │   │   ├── ScrollStack.css      # Stack styles
│   │   │   └── ui/                  # Radix UI components
│   │   │       ├── button.tsx
│   │   │       ├── input.tsx
│   │   │       ├── select.tsx
│   │   │       └── ... (40+ more)
│   │   ├── utils/
│   │   │   ├── auth.ts          # Authentication logic
│   │   │   └── database.ts      # Database operations
│   │   └── styles/
│   │       ├── index.css        # Global styles
│   │       ├── fonts.css        # Font imports
│   │       ├── theme.css        # Theme colors
│   │       ├── tailwind.css     # Tailwind config
│   │       └── animations.css   # Custom animations
│   └── ...
├── public/                      # Static assets
├── index.html                   # HTML template
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript config
├── postcss.config.mjs          # PostCSS config
├── tailwind.config.ts          # Tailwind config
├── package.json                # Dependencies
└── README.md                   # This file
```

---

## 🗺️ Available Routes

### Public Routes (No Login Required)
```
/                    - Landing page
/browse              - Browse all lost & found items
/login               - Login page
/signup              - Sign up page
```

### Protected Routes (Login Required)
```
/dashboard           - Dashboard with stats & quick actions
/profile             - Profile & settings page
/report-lost         - Report a lost item
/report-found        - Report a found item
/my-reports          - View your reports
/messages            - Messages inbox
/chat/:id            - Chat with someone
/item/:id            - View item details
```

---

## 🧩 Component Guide

### BlurText Component
Animated blur-in text entrance effect.

```tsx
import { BlurText } from '@/components/BlurText';

<BlurText 
  text="Welcome to WhereIsMyStuff"
  delay={100}
  direction="top"
  animateBy="words"
/>
```

### TiltedCard Component
3D tilt effect on mouse movement.

```tsx
import { TiltedCard } from '@/components/TiltedCard';

<TiltedCard
  scale={1.1}
  rotationIntensity={0.5}
>
  <div>Card content</div>
</TiltedCard>
```

### ItemCard Component
Production-ready item display card.

```tsx
import { ItemCard } from '@/components/ItemCard';

<ItemCard
  image="url"
  title="Lost Keys"
  description="Blue keychain with name tag"
  location="Library, 2nd Floor"
  status="lost"
  date="2024-04-15"
/>
```

### BorderGlow Component
Glowing card wrapper with customizable effects.

```tsx
import { BorderGlow } from '@/components/BorderGlow';

<BorderGlow>
  <div>Your content here</div>
</BorderGlow>
```

---

## 🎨 Styling System

### Color Palette
```
Primary Purple:     #9d4edd
Light Purple:       #e4c1f9
Pink Accent:        #f472b6
Blue:               #38bdf8
Red (Lost):         #ef4444
Green (Found):      #10b981

Backgrounds:
- Pure Black:       #000000
- Dark Purple:      #0a0014, #1a0033, #240046, #3c096c
```

### Tailwind CSS
All components use Tailwind CSS utilities. Configuration in `tailwind.config.ts`.

```bash
# Key classes used
.bg-gradient-to-r from-black via-[#240046] to-[#3c096c]
.backdrop-blur-xl
.border-[#9d4edd]/30
.shadow-lg shadow-[#9d4edd]/50
.hover:scale-105
```

### Custom Animations
Located in `src/styles/animations.css`:
- `fadeIn` - Fade entrance
- `float` - Floating motion
- `subtleBlink` - Subtle blinking
- `gentleGlow` - Gentle glow pulse
- `meshBubble` - Meshing bubble effect
- `slideInLeft/Right` - Slide animations
- `scaleIn` - Scale entrance

---

## 💻 Development

### Development Server
```bash
npm run dev
# Server runs on http://localhost:5173/
# Hot Module Replacement (HMR) enabled
```

### Build
```bash
npm run build
# Creates optimized build in dist/ folder
```

### Preview Production Build
```bash
npm run preview
# Preview the production build locally
```

### File Structure Best Practices
- Components in `/components` folder
- Pages in `/pages` folder
- Utilities in `/utils` folder
- Styles in `/styles` folder
- Keep components small & reusable

### Git Workflow
```bash
# Stage changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub
git push origin main
```

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Follow prompts
```

### Netlify
```bash
# 1. Build
npm run build

# 2. Deploy folder: dist/
# Connect GitHub repo in Netlify UI
```

### GitHub Pages
```bash
# Update vite.config.ts
export default {
  base: '/WhereIsMyStuff/',
  // ...
}

# Build & deploy
npm run build
# Upload dist/ folder
```

---

## 🔐 Environment Variables

Create `.env` file (if needed):
```
VITE_API_URL=http://localhost:3000
VITE_AUTH_TOKEN=your_token
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📱 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🙋 Support

For questions or issues:
- Create an issue on GitHub
- Contact: harsh@campus.com
- Check Figma design: https://www.figma.com/design/aMoxdvoiGdT9nsZAkrzCrF/WhereIsMyStuff

---

## 📦 Dependencies Summary

| Package | Version | Purpose |
|---------|---------|---------|
| react | 18.3.1 | UI Framework |
| react-router | 7.13 | Routing |
| tailwindcss | 4.1.12 | CSS Framework |
| motion/react | latest | Animations |
| radix-ui | 40+ | Components |
| lucide-react | latest | Icons |
| typescript | latest | Type Safety |
| vite | 6.4.2 | Build Tool |

---

## 🎉 Ready to Go!

Your WhereIsMyStuff platform is ready for development and deployment. Start with:

```bash
npm install
npm run dev
```

Then visit `http://localhost:5173/` and enjoy the futuristic campus Lost & Found experience! 🚀
  