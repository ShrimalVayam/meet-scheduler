# 🗓️ Peer Practice Scheduler

A responsive, interactive peer practice session scheduler built with React + TypeScript + Tailwind CSS v4.
It features filtering peers by availability on selected days, dynamic card views displaying detailed peer information, and modern UI styling aimed at improving interview preparation collaboration.

---

## 🔧 Local Development Setup

### ⚙️ Prerequisites

Ensure the following tools are installed:

- ✅ [Node.js](https://nodejs.org/)
- ✅ [npm](https://www.npmjs.com/)

## 🚀 Technology Stack

This project is built using the following modern web technologies:

- ⚛️ **React** – Component-based UI development
- ⚡ **Vite** – Fast, modern build tool and dev server
- 🎨 **Tailwind CSS v4** – Utility-first CSS framework for rapid, responsive design
- 🧠 **TypeScript** – Static typing for scalable React code
- 📅 **Date & Time handling** – JavaScript Date API for availability filtering
- 🛠️ **Fetch API** – For retrieving remote peer data JSON

## 🛠️ Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ShrimalVayam/meet-scheduler
```

### 2️⃣ Navigate to the Project Directory

```bash
cd crypto-trakcer-dash
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

> 🔗 App runs on: `http://localhost:5173`

---

## 🖼️ App Screenshots

| 💡 Desktop View                | 🔍 Mobile View               |
| ------------------------------ | ---------------------------- |
| ![Desktop](public/desktop.png) | ![MObile](public/mobile.png) |

---

## ✅ Features Completed

- ✅ **Dynamic Peer Data Loading** – Fetches peers JSON from remote API
- ✅ **Multi-select Day Availability Filter** – Filters peers by minimum 1 hour availability on selected days (OR logic)
- ✅ **Responsive Peer Cards** – Avatar or initials, session counts, experience, location, and company targets
- ✅ **Clean, Modern UI** – Tailwind CSS-powered styling, with hover and active states
- ✅ **Error Handling** – Basic error fallback when fetching data fails or peers are unavailable

---

## 🧠 Potential Improvements (With More Time)

- 🧱 **Enhanced Availability Filtering** – Support for overlapping time ranges, timezone awareness

- 🔍 **Search and Sort** – Ability to search peers by name or filter by experience and companies

- 🔄 **Real-time Status and Availability Updates** – Use WebSockets or polling for live data changes

- 🗂️ **User Authentication and Profiles** – Allow login, personalized schedules, and session bookings

- ☁️ **Backend Integration** – Store sessions and preferences persistently with server APIs

- 🎨 **Accessibility Enhancements** – ARIA roles, keyboard navigation improvements

## Developer Notes

- This project uses **React** despite an original requirement mentioning **Vue**, because of the developer holding a stronger proficiency in React and TypeScript, enabling faster iteration and higher quality output.

- React's mature ecosystem and rich tooling provide a robust foundation for building scalable frontend applications with excellent developer experience.

- If the app complexity grows, we can leverage advanced React features like:

  - **Partial Hydration**: This technique allows hydrating only interactive parts of the UI on the client, improving page load performance by deferring or reducing JavaScript execution for static parts.

  - **Server-Side Rendering (SSR)**: Rendering React components on the server enhances initial page load speed and SEO by sending fully rendered HTML to the client before React hydrates it.

- Future expansions could include:

  - Adopting frameworks like **Next.js** to enable out-of-the-box SSR and incremental static regeneration.

  - Utilizing **React Server Components** to reduce client-side JavaScript bundles by rendering components on the server that don’t require interactivity.

---

### 🧪 Development Environment Used

| Tool    | Version     |
| ------- | ----------- |
| Node.js | `v20.19.0`  |
| NPM     | `v10.9.2`   |
| OS      | `Ubuntu 24` |

---
