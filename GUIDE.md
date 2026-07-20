# ResQNet — Full Setup & User Guide

## Table of Contents

1. [Project Overview](#project-overview)
2. [Quick Start](#quick-start)
3. [Demo Login Credentials](#demo-login-credentials)
4. [User Roles & Features](#user-roles--features)
5. [Page-by-Page Guide](#page-by-page-guide)
6. [Project Structure](#project-structure)
7. [Technology Stack](#technology-stack)
8. [Tailwind CSS Setup](#tailwind-css-setup)
9. [Data Storage](#data-storage)
10. [Keyboard Shortcuts](#keyboard-shortcuts)
11. [Customization Guide](#customization-guide)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)

---

## Project Overview

**ResQNet** is a front-end disaster relief and emergency response platform that simulates how governments, NGOs, volunteers, and citizens collaborate during natural disasters. It uses **Tailwind CSS** for styling with a custom **Stormy Teal + Midnight Space** design theme.

> **Note:** This is a front-end-only project. All data is stored locally in your browser (Local Storage + IndexedDB). No backend server is required.

---

## Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- [Node.js](https://nodejs.org/) (optional, for local dev server)

### Option 1: Using npm (Recommended)

```bash
# Navigate to project folder
cd RESQNET

# Start local development server
npm start
```

Open **http://localhost:3000** in your browser.

### Option 2: Using Python

```bash
cd RESQNET
python -m http.server 3000
```

Open **http://localhost:3000**

### Option 3: Using VS Code Live Server

1. Install the **Live Server** extension in VS Code/Cursor
2. Right-click `index.html` → **Open with Live Server**

> **Important:** ES Modules and Fetch API require a local server. Opening HTML files directly (`file://`) will cause CORS errors.

---

## Demo Login Credentials

Click any demo account on the login page, or use these credentials:

| Role | Email | Password |
|------|-------|----------|
| **Citizen** | `citizen@resqnet.local` | `citizen123` |
| **Volunteer** | `volunteer@resqnet.local` | `volunteer123` |
| **NGO** | `ngo@resqnet.local` | `ngo123` |
| **Admin** | `admin@resqnet.local` | `admin123` |

Each role sees different sidebar navigation items based on permissions.

---

## User Roles & Features

### Citizen
- Report disasters
- Find nearby shelters
- Report missing persons
- View announcements
- Track submitted reports

### Volunteer
- View emergency requests
- Accept assignments (drag & drop)
- Track completed missions
- View assigned disaster locations

### NGO
- Manage resource inventory
- Publish announcements
- Create relief camp data
- View analytics

### Admin
- Full platform access
- Monitor all disaster reports
- Assign volunteers
- View analytics dashboard
- Approve announcements

---

## Page-by-Page Guide

### 1. Landing Page (`index.html`)
- Hero banner with emergency CTA
- Live alert ticker
- Emergency statistics
- Featured services overview
- Emergency hotline numbers

### 2. Login (`login.html`)
- Animated glassmorphism login card
- Form validation
- Remember me functionality
- Password visibility toggle
- One-click demo account login

### 3. Dashboard (`dashboard.html`)
- 6 stat widgets (disasters, volunteers, shelters, etc.)
- Interactive line chart (Chart.js)
- Quick action buttons (role-based)
- Recent activity feed
- Shelter occupancy bars

### 4. Report Disaster (`report.html`)
- Submit disaster type, severity, description
- Victim count and location
- Image upload with preview
- Auto-generates report ID and timestamp
- Saves to Local Storage

### 5. Shelter Finder (`shelters.html`)
- Search shelters by name/address
- Filter by status, medical, food
- Sort by distance, capacity, beds
- Occupancy progress bars
- Food & medical badges

### 6. Volunteers (`volunteers.html`)
- **Drag & Drop Assignment:** Drag a volunteer card onto a disaster card
- Search by name or skill
- View availability and ratings
- Assignment updates persist in Local Storage

### 7. Missing Persons (`missing-persons.html`)
- Search and filter by status
- Report new missing persons
- Mark persons as "Found"
- Photo, last seen, contact info

### 8. Resources (`resources.html`)
- Inventory categories: Food, Water, Medicine, Blankets, Generators
- Stock level progress bars
- Low stock / critical alerts
- Add/Use stock buttons
- Supply overview bar chart

### 9. Announcements (`announcements.html`)
- View all emergency alerts
- NGO/Admin can publish new announcements
- Priority levels: Normal, High, Critical
- Types: Emergency, Shelter, Resource, Safety, Info

### 10. Analytics (`analytics.html`)
- Line, Pie, Bar, Area, Doughnut charts
- Simulated activity heatmap
- Key metrics dashboard
- Requires NGO or Admin role

### 11. Profile (`profile.html`)
- Personal information
- Activity timeline
- Earned badges
- Statistics

### 12. Settings (`settings.html`)
- Dark mode toggle
- High contrast mode
- Reduced motion
- Font size adjustment
- Notification preferences
- Keyboard shortcuts reference
- Clear local data

---

## Project Structure

```
RESQNET/
├── index.html              # Landing page
├── login.html              # Authentication
├── dashboard.html          # Main dashboard
├── report.html             # Disaster reporting
├── shelters.html           # Shelter finder
├── volunteers.html         # Volunteer coordination
├── resources.html          # Resource inventory
├── missing-persons.html    # Missing persons tracker
├── announcements.html      # Emergency announcements
├── analytics.html          # Analytics dashboard
├── profile.html            # User profile
├── settings.html           # App settings
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── package.json            # npm scripts
├── GUIDE.md                # This guide
│
├── css/
│   ├── style.css           # Base styles & fonts
│   ├── glass.css           # Glassmorphism effects
│   ├── animations.css      # Animations & micro-interactions
│   ├── dashboard.css       # Dashboard-specific styles
│   ├── responsive.css      # Responsive breakpoints
│   └── utilities.css       # Utility classes
│
├── js/
│   ├── app.js              # App initialization
│   ├── auth.js             # Authentication logic
│   ├── storage.js          # Local Storage & IndexedDB
│   ├── theme.js            # Dark mode & settings
│   ├── notification.js     # Toast & modal alerts
│   ├── components.js       # Reusable UI components
│   ├── dashboard.js        # Dashboard logic
│   ├── report.js           # Report form & drag-drop
│   ├── shelter.js          # Shelter page logic
│   ├── volunteers-page.js  # Volunteers page logic
│   ├── analytics.js        # Analytics charts
│   ├── charts.js           # Chart.js wrappers
│   ├── keyboard.js         # Keyboard shortcuts
│   └── utils.js            # Helper functions
│
├── data/
│   ├── disasters.json
│   ├── shelters.json
│   ├── volunteers.json
│   ├── resources.json
│   ├── missing-persons.json
│   └── announcements.json
│
└── assets/
    └── icons/
        └── icon.svg
```

---

## Technology Stack

| Category | Technology |
|----------|-----------|
| **HTML** | HTML5 (Semantic) |
| **CSS** | Tailwind CSS (CDN) + Custom CSS |
| **JavaScript** | ES6 Modules |
| **Charts** | Chart.js 4.x |
| **Icons** | Lucide Icons |
| **Storage** | Local Storage + IndexedDB |
| **PWA** | Service Worker + Manifest |

---

## Tailwind CSS Setup

This project uses **Tailwind CSS via CDN** with a custom configuration matching the Stormy Teal design system.

Each HTML page includes:

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'stormy-teal': '#006466',
          'dark-teal': '#065A60',
          'dark-ocean': '#0B525B',
          'steel-teal': '#144552',
          'charcoal-blue': '#1B3A4B',
          'deep-space': '#212F45',
          'space-indigo': '#272640',
          'midnight-violet': '#312244',
          'deep-purple': '#4D194D',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          info: '#38BDF8',
          'text-primary': '#F8FAFC',
          'text-secondary': '#CBD5E1',
        },
      },
    },
  };
</script>
```

### Custom CSS complements Tailwind for:
- **Glassmorphism** → `css/glass.css` (`.glass-card`, `.glass-input`)
- **Animations** → `css/animations.css` (`.hover-lift`, `.mesh-bg`, `.aurora-header`)
- **Dashboard** → `css/dashboard.css` (`.chart-container`, `.dashboard-grid`)

### Example Tailwind Usage

```html
<!-- Glass card with hover effect -->
<div class="glass-card rounded-2xl p-5 border border-white/10 hover-lift">
  <h3 class="font-semibold text-text-primary">Title</h3>
  <p class="text-sm text-text-secondary">Description</p>
</div>

<!-- Primary button -->
<button class="px-6 py-3 rounded-xl bg-stormy-teal hover:bg-dark-teal text-white">
  Submit
</button>

<!-- Status badge -->
<span class="badge badge-critical">Critical</span>
```

---

## Data Storage

### Local Storage Keys

| Key | Purpose |
|-----|---------|
| `currentUser` | Logged-in user session |
| `disasters` | User-submitted disaster reports |
| `resources_custom` | Modified resource stock levels |
| `volunteers_overrides` | Volunteer assignment changes |
| `missing_persons_custom` | New missing person reports |
| `missing_persons_status` | Status updates (found/searching) |
| `announcements_custom` | Published announcements |
| `activities` | Activity log (last 50 entries) |
| `appSettings` | Theme & preference settings |

### IndexedDB

Database: `ResQNetDB`
Stores: `reports`, `assignments`, `activities`, `settings`

### JSON Data Files

Initial seed data in `/data/` folder. Loaded via Fetch API and cached in Local Storage.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `G` then `D` | Go to Dashboard |
| `G` then `R` | Go to Report |
| `G` then `S` | Go to Shelters |
| `G` then `V` | Go to Volunteers |
| `G` then `A` | Go to Analytics |
| `/` | Focus search field |
| `?` | Show shortcuts modal |
| `Esc` | Close modal |

---

## Customization Guide

### Change Color Theme

Edit the `tailwind.config` block in any HTML file, or update `css/style.css` gradient:

```css
background: linear-gradient(135deg, #006466 0%, #212F45 75%, #312244 100%);
```

### Add New Disaster Types

Edit the `<select>` options in `report.html` and add entries to `data/disasters.json`.

### Add New Demo Users

Edit the `DEMO_USERS` array in `js/auth.js`:

```javascript
{
  email: 'newuser@resqnet.local',
  password: 'password123',
  role: 'citizen',
  name: 'New User',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NewUser',
}
```

### Add New Navigation Items

Edit `NAV_ITEMS` in `js/utils.js`:

```javascript
{ href: 'newpage.html', icon: 'star', label: 'New Page', roles: ['admin'] }
```

---

## Deployment

### GitHub Pages

1. Push project to GitHub repository
2. Go to Settings → Pages → Source: `main` branch
3. Site will be live at `https://username.github.io/RESQNET/`

### Netlify

1. Drag & drop the RESQNET folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Site deploys instantly

### Vercel

```bash
npx vercel --prod
```

> Ensure all paths are relative (no leading `/`) for subdirectory deployments.

---

## Troubleshooting

### "Failed to fetch" or CORS errors
**Cause:** Opening files directly without a server.
**Fix:** Use `npm start` or any local HTTP server.

### Login not working
**Fix:** Use exact demo credentials from the table above. Check browser console for errors.

### Charts not displaying
**Fix:** Ensure Chart.js CDN is loading. Check internet connection (CDN required).

### Data not persisting
**Fix:** Don't use incognito/private mode. Check if Local Storage is enabled.

### Sidebar not showing on mobile
**Fix:** Tap the hamburger menu (☰) in the top-left corner.

### Drag & drop not working
**Fix:** Only available on Volunteers page. Drag volunteer cards onto disaster drop zones.

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Edge | 90+ |
| Safari | 14+ |

---

## License

This project is created for educational and portfolio purposes.

---

**Built with Tailwind CSS · Chart.js · Lucide Icons · ES6 Modules**

*ResQNet — Connecting Victims, Volunteers, NGOs, and Emergency Responders*
