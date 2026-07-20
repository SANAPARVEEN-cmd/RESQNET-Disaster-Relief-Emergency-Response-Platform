<div align="center">

# 🌍 ResQNet

### Disaster Relief & Emergency Response Platform

**Connecting Victims • Volunteers • NGOs • Emergency Responders**

*A front-end-only simulation of an enterprise-grade disaster management system.*

![Type](https://img.shields.io/badge/Type-Frontend%20Only-006466?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-065A60?style=flat-square)
![Status](https://img.shields.io/badge/Status-Concept%2FPortfolio-0B525B?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-Ready-144552?style=flat-square)

</div>

---

## 📚 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Solution](#-solution)
4. [Objectives](#-objectives)
5. [User Roles](#-user-roles)
6. [Technology Stack](#-technology-stack)
7. [Project Structure](#-project-structure)
8. [Application Pages](#-application-pages)
9. [Core Functionalities](#-core-functionalities)
10. [JavaScript Concepts](#-javascript-concepts-used)
11. [Browser APIs](#-browser-apis-used)
12. [Design System](#-design-system)
13. [UI Features](#-ui-features)
14. [Accessibility (WCAG)](#-accessibility-wcag)
15. [Performance Optimization](#-performance-optimization)
16. [Why This Project Stands Out](#-why-this-project-stands-out)

---

## 📖 Project Overview

Natural disasters — floods, earthquakes, wildfires, hurricanes, landslides, and storms — can cause widespread devastation within minutes. During these emergencies, communication often breaks down, resources become difficult to manage, and thousands of people struggle to access timely assistance.

**ResQNet** is a modern, front-end disaster management web application that simulates how governments, NGOs, volunteers, and citizens could collaborate through one centralized digital platform.

> **Note:** This project has no backend server. It realistically simulates an enterprise-grade emergency management system using browser technologies such as Local Storage, IndexedDB, JSON datasets, and modern browser APIs.

The primary goal is to demonstrate advanced front-end engineering, thoughtful UX design, accessibility, and real-world problem solving — all without a server.

---

## 🚨 Problem Statement

During disaster situations, several problems tend to occur simultaneously:

- Victims cannot quickly locate nearby emergency shelters
- Emergency requests become scattered across multiple communication channels
- Volunteers struggle to identify where help is most urgently needed
- NGOs have difficulty tracking available resources and distributing supplies efficiently
- Missing persons are difficult to locate and update
- Relief camps become overcrowded without occupancy monitoring
- Authorities lack a centralized dashboard for disaster analytics
- Resource shortages often go unnoticed until they become critical
- Public announcements are delayed or inconsistent
- Communication between organizations becomes fragmented

Without a centralized emergency management system, relief operations become slower, less organized, and less effective.

---

## 💡 Solution

ResQNet provides a unified digital environment where disaster information, emergency requests, volunteer coordination, shelter management, and resource tracking are all available through one professional dashboard — while demonstrating advanced front-end development techniques along the way.

---

## 🎯 Objectives

- Create a premium-quality disaster management web application
- Simulate real-time emergency coordination
- Demonstrate advanced JavaScript concepts
- Showcase enterprise dashboard design
- Practice browser storage technologies
- Improve accessibility and responsive design
- Deliver an award-worthy frontend project suitable for professional portfolios

---

## 👥 User Roles

The application simulates four distinct user roles, each with its own feature set.

<table>
<tr>
<td width="25%" valign="top">

### 👤 Citizen
*Individuals affected by disasters*

- Report disasters
- Request emergency assistance
- Find nearby shelters
- View emergency alerts
- Report missing persons
- View announcements
- Track submitted reports
- Update personal profile

</td>
<td width="25%" valign="top">

### 🙋 Volunteer
*Assist relief operations*

- View nearby emergency requests
- Accept relief assignments
- Update task progress
- Track completed missions
- View assigned disaster locations
- Manage availability status

</td>
<td width="25%" valign="top">

### 🏥 NGO
*Manage relief resources*

- Add food supplies
- Update medical inventory
- Create relief camps
- Publish emergency announcements
- Manage volunteers
- Track resource consumption
- Generate reports

</td>
<td width="25%" valign="top">

### 🛡️ Admin
*Oversee the complete system*

- Monitor all disaster reports
- View platform analytics
- Track volunteers
- Manage shelters
- Approve announcements
- View emergency statistics
- Monitor resources
- Manage missing persons

</td>
</tr>
</table>

---

## 🛠 Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | HTML5, Tailwind CSS, Custom CSS, JavaScript (ES6 Modules) |
| **Storage** | Local Storage, IndexedDB, JSON Data Files |
| **Libraries** | Chart.js, LottieFiles, Lucide Icons, GSAP / AOS *(optional)* |

---

## 📁 Project Structure

```
ResQNet/
│
├── index.html
├── login.html
├── dashboard.html
├── report.html
├── shelters.html
├── volunteers.html
├── resources.html
├── missing-persons.html
├── announcements.html
├── analytics.html
├── profile.html
├── settings.html
│
├── css/
│   ├── style.css
│   ├── dashboard.css
│   ├── animations.css
│   ├── glass.css
│   ├── responsive.css
│   └── utilities.css
│
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── report.js
│   ├── shelter.js
│   ├── analytics.js
│   ├── notification.js
│   ├── storage.js
│   ├── charts.js
│   ├── dragdrop.js
│   ├── keyboard.js
│   └── theme.js
│
├── assets/
│   ├── icons/
│   ├── images/
│   ├── illustrations/
│   └── lottie/
│
├── data/
│   ├── disasters.json
│   ├── shelters.json
│   ├── volunteers.json
│   └── resources.json
│
└── README.md
```

---

## 📄 Application Pages

<details>
<summary><strong>1. Landing Page</strong></summary>
<br>

- Hero Banner
- Emergency Statistics
- Disaster Awareness
- Live Alert Ticker
- Emergency CTA
- Animated Background
- Featured Services
- Emergency Numbers
- Footer

</details>

<details>
<summary><strong>2. Login Page</strong></summary>
<br>

- Animated Login Card
- Form Validation
- Remember Me
- Password Visibility Toggle
- Forgot Password (UI)
- Social Login UI

</details>

<details>
<summary><strong>3. Dashboard</strong></summary>
<br>

Enterprise-style analytics dashboard containing:

- Total Active Disasters
- Active Volunteers
- Available Shelters
- Resource Inventory
- Emergency Requests
- Shelter Occupancy
- Donation Summary
- Interactive Charts
- Recent Activities
- Live Notifications
- Quick Actions

</details>

<details>
<summary><strong>4. Disaster Report</strong></summary>
<br>

**Users can submit:**
Disaster Type · Severity · Description · Victim Count · Image Upload · Location · Contact Information

**Automatically generates:**
Report ID · Timestamp · Status · Priority

</details>

<details>
<summary><strong>5. Shelter Finder</strong></summary>
<br>

Each shelter card displays: Shelter Name, Distance, Capacity, Occupied Beds, Remaining Beds, Food Availability, Medical Support, Contact Number.

**Includes:** Search · Filter · Sorting

</details>

<details>
<summary><strong>6. Volunteers</strong></summary>
<br>

Each volunteer card displays: Photo, Skills, Distance, Rating, Availability, Current Assignment.

**Supports:** Drag & Drop Assignment

</details>

<details>
<summary><strong>7. Missing Persons</strong></summary>
<br>

**Includes:** Search · Filters · Status Updates

Each card includes: Photo, Name, Last Seen, Contact, Status.

</details>

<details>
<summary><strong>8. Resources</strong></summary>
<br>

**Inventory categories:** Food · Water · Medicine · Blankets · Generators · Medical Kits

**Displays:** Stock Level · Progress Bars · Low Stock Alerts · Supply Charts

</details>

<details>
<summary><strong>9. Announcements</strong></summary>
<br>

NGOs and Admins can publish: Emergency Alerts, Shelter Updates, Weather Warnings, Safety Guidelines.

</details>

<details>
<summary><strong>10. Analytics</strong></summary>
<br>

**Charts:** Line · Pie · Bar · Area · Doughnut · Heatmap (Simulated)

**Metrics:** Volunteer Activity · Disaster Trends · Resource Usage · Shelter Occupancy · Emergency Reports

</details>

<details>
<summary><strong>11. Profile</strong></summary>
<br>

Personal Information · Assigned Tasks · Activity Timeline · Badges · Statistics

</details>

<details>
<summary><strong>12. Settings</strong></summary>
<br>

Dark Mode · Accessibility · Notifications · Language · Keyboard Shortcuts · Privacy

</details>

---

## ⚙️ Core Functionalities

| Feature | Details |
|---|---|
| **Disaster Reporting** | Form validation, image upload preview, auto-generated IDs, Local Storage saving |
| **Volunteer Assignment** | Drag & Drop API — drag a volunteer card and drop it on a disaster card to update the assignment automatically |
| **Shelter Monitoring** | Capacity tracking, occupancy percentage, remaining beds, medical availability |
| **Emergency Alerts** | Toast notifications, modal alerts, sound alerts, priority indicators |
| **Resource Management** | Inventory tracking, progress bars, low stock warnings, status indicators |
| **Missing Person Tracker** | Search, filter, status update, last-seen information |
| **Analytics** | Interactive charts, monthly reports, resource consumption, disaster statistics |

**Volunteer Assignment Flow:**

```
Volunteer Card
      ↓
Drop on Disaster Card
      ↓
Assignment Updates Automatically
```

---

## 💻 JavaScript Concepts Used

`DOM Manipulation` · `Event Handling` · `ES6 Modules` · `Local Storage` · `IndexedDB` · `Fetch API` · `Async/Await` · `Promises` · `Drag & Drop API` · `Clipboard API` · `Speech Synthesis API` · `Notification API` · `Intersection Observer` · `Service Workers` · `Progressive Web App (PWA)` · `Canvas API`

---

## 🌐 Browser APIs Used

`Local Storage API` · `IndexedDB API` · `Notification API` · `Geolocation API` · `Clipboard API` · `Fullscreen API` · `Battery API` · `Web Share API` · `Network Information API` · `Speech API` · `Intersection Observer API`

---

## 🎨 Design System

### Theme: *Digital Emergency Command Center*

**Inspired by:**
Modern Cybersecurity Dashboards · Emergency Control Rooms · Satellite Monitoring Systems · Government Command Centers · Military Situation Rooms

**Style keywords:** Digital · Futuristic · Glassmorphism · Enterprise · Cyber · Premium · Minimal · Professional

### Color Palette — Stormy Digital Theme

Instead of a generic bright blue, ResQNet uses a deep **Stormy Teal + Midnight Space** palette that conveys trust, resilience, technology, and emergency preparedness.

| Role | Color | Hex |
|---|---|---|
| Primary | Stormy Teal | `#006466` |
| Primary Hover | Dark Teal | `#065A60` |
| Secondary | Dark Ocean | `#0B525B` |
| Cards | Steel Teal | `#144552` |
| Sidebar | Charcoal Blue | `#1B3A4B` |
| Background | Deep Space Blue | `#212F45` |
| Surface | Space Indigo | `#272640` |
| Accent | Midnight Violet | `#312244` |
| Gradient End | Deep Purple | `#4D194D` |
| Glass Overlay | rgba(255,255,255,0.08) | — |
| Text Primary | Off White | `#F8FAFC` |
| Text Secondary | Slate | `#CBD5E1` |
| Border | Translucent White | rgba(255,255,255,0.12) |

**Status colors:**

| Purpose | Color | Hex |
|---|---|---|
| Success | 🟢 | `#22C55E` |
| Warning | 🟠 | `#F59E0B` |
| Danger | 🔴 | `#EF4444` |
| Information | 🔵 | `#38BDF8` |

**Example background gradient:**

```css
background: linear-gradient(
  135deg,
  #006466 0%,
  #065A60 15%,
  #0B525B 30%,
  #144552 45%,
  #1B3A4B 60%,
  #212F45 75%,
  #272640 90%,
  #312244 100%
);
```

---

## ✨ UI Features

Glassmorphism Cards · Floating Sidebar · Dashboard Widgets · Animated Statistics · Skeleton Loading · Ripple Buttons · Hover Lift Cards · Live Notifications · Animated Charts · Progress Rings · Search & Filters · Custom Scrollbar · Floating Action Button · Page Transitions · Animated Background Mesh · Mouse Glow Effect · Aurora Gradient Header · Particle Network Animation

---

## ♿ Accessibility (WCAG)

- Keyboard Navigation
- Focus Indicators
- Skip Navigation Link
- Semantic HTML
- ARIA Labels
- Screen Reader Support
- Reduced Motion Support
- High Contrast Mode
- Scalable Typography

---

## ⚡ Performance Optimization

- Lazy Loaded Images
- SVG Icons
- Debounced Search
- Throttled Events
- Optimized DOM Updates
- JSON Data Caching
- ES Module Code Splitting
- WebP Images
- Minified Assets

---

## 🏆 Why This Project Stands Out

- Solves a meaningful, real-world problem
- Premium digital command-center aesthetic with a distinctive Stormy Teal + Midnight Space identity, instead of a generic blue dashboard
- Enterprise-grade dashboard with reusable UI components
- Rich micro-interactions, animations, and polished transitions
- Advanced browser APIs integrated into realistic workflows
- Fully responsive, accessible, and installable as a PWA
- Simulated multi-role experience without requiring a backend
- Professional project architecture, realistic datasets, and polished documentation — suitable for portfolios, hackathons, and final-year showcases

---

<div align="center">

**Built to demonstrate what's possible on the front end alone.**

</div>
