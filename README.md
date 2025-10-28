# 🎟️ Ticket Management Web App (Vue 3 + Vite)

A responsive and secure Ticket Management System built with Vue , **Vite**, and **Pinia** (for state management).  
This project simulates a full-featured ticketing workflow — including authentication, dashboard analytics, and ticket CRUD (Create, Read, Update, Delete) — while maintaining a **consistent UI** across pages.

Tech Stac
| Category | Technology 
| Framework | [Vue 3](https://vuejs.org/) |
| Build Tool | [Vite](https://vitejs.dev/) |
| Routing | [Vue Router](https://router.vuejs.org/) |
| State Management | [Pinia](https://pinia.vuejs.org/) |
| Styling | CSS3 / TailwindCSS |
| Icons | Lucide / Heroicons |
| Notifications | Toastify (custom Vue composable) |
| Auth Simulation | LocalStorage (`ticketapp_session`) |

---

Core Features

Landing Page
- App name, description, and CTA buttons ("Login", "Get Started")
- Decorative **wave background (SVG)** and **circle shapes**
- Fully **responsive layout** (mobile → desktop)
- **Footer** with consistent design across all pages

 Authentication
- **Login** and **Signup** pages with form validation
- Inline error messages and **toast/snackbar** notifications
- Session management via `localStorage`
- Unauthorized access redirects to `/auth/login`

 Dashboard
- Displays summary stats:
  - Total Tickets
  - Open Tickets
  - Resolved Tickets
- Includes **Logout** (clears session and redirects)
- Navigation to Ticket Management screen

Ticket Management (CRUD)
- **Create:** Add new tickets (validated form)
- **Read:** View tickets in card layout with colored status tags
- **Update:** Edit ticket fields with live validation
- **Delete:** Remove tickets with confirmation modal
- Real-time updates reflected instantly
- User feedback on every action (success/error toasts)



 Design Rules

| Feature | Rule |
|----------|------|
| **Max Width** | 1440px, centered layout |
| **Colors** | open → green, in_progress → amber, closed → gray |
| **Hero Section** | Wavy SVG background + overlapping decorative circle |
| **Cards/Boxes** | Shadowed with rounded corners |
| **Responsive** | Stacked layout (mobile), grid (tablet/desktop) |
| **Accessibility** | Semantic HTML, alt text, visible focus states |

---

 Routing Overview

| Path | Component | Auth Required |
| `/` | Landing | ❌ |
| `/auth/login` | Login | ❌ |
| `/auth/signup` | Signup | ❌ |
| `/dashboard` | Dashboard | ✅ |
| `/tickets` | Ticket Management | ✅ |

---

## 🔒 Authentication Simulation

Authentication is simulated using `localStorage`:

- Key: **`ticketapp_session`**
- Stored Value Example:
  ```json
  {
    "token": "fake-jwt",
    "user": { "email": "user@example.com" }
  }
