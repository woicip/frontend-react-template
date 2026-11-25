# ⚛️ Frontend React Template

A modern frontend project template designed to accelerate development with a clean folder structure, industry-standard configurations, and a collection of reusable UI components.

![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Status](https://img.shields.io/badge/Status-Active_Development-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![React](https://img.shields.io/badge/React-19.x-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Tailwind Css](https://img.shields.io/badge/Tailwind_CSS-4.x-blue?logo=tailwindcss)
![React Query](https://img.shields.io/badge/React_Query-5.x-blue?logo=reactquery)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7.x-blue?logo=reacthookform)
![React Router](https://img.shields.io/badge/React_Router-7.x-blue?logo=reactrouter)
![Zustand](https://img.shields.io/badge/Zustand-5.x-blue?logo=zustand)
![Valibot](https://img.shields.io/badge/Valibot-1.x-blue?logo=valibot)
![Node](https://img.shields.io/badge/Node-24292e?logo=node.js)
![Bun](https://img.shields.io/badge/Bun-24292e?logo=bun)
![Lucide React](https://img.shields.io/badge/Lucide_React-24292e?logo=lucide)

---

## 🛠️ Tech Stack

* **Framework:** React 19 (Next.js need a little tweaks for the server render)
* **Language:** TypeScript
* **UI Styling:** Tailwind CSS
* **Server State & Data Fetching:** TanStack Query v5 (`@tanstack/react-query`) + Axios / Fetch Wrapper
* **Client State Management:** Zustand / Jotai / Redux
* **Forms & Validation:** React Hook Form + Valibot / Zod
* **Linter & Formatter:** ESLint + Prettier
* **Chart Library:** Shadcn Chart / Recharts / React Chartjs
* **Runtime:** Node / Bun
* **Routing:** React Router v7 generouted (file-system based router)
* **Icons:** Lucide React

---

## 🧩 Component Status

Below is the current development status of the built-in UI components included in this template:

**Status Legend:**
* ✅ **Completed** – Production-ready, supports responsive layouts & dark mode.
* 🚧 **In Progress** – Currently under active development or testing.
* 📋 **Planned** – Scheduled in the backlog for upcoming releases.

| Component | Category | Status | Notes |
| :--- | :--- | :---: | :--- |
| **Accordion** | Navigation | ✅ Completed | Yet simple accordion |
| **Alert** | Feedback | ✅ Completed | Show alert with react-hot-toast |
| **Avatar** | Layout | ✅ Completed | Rounded Avatar |
| **Button** | Core UI | ✅ Completed | Supports *primary, secondary, disabled, danger* variants. *outline* soon |
| **Button Dropdown** | Core UI | ✅ Completed | Wrapper button for showing dropdown |
| **Button Hide** | Core UI | ✅ Completed | Button with hide action |
| **Button Toggle** | Core UI | ✅ Completed | Switch button for binary states (*on/off* or *active/inactive*) |
| **Card** | Layout | ✅ Completed | Basic container wrapper with header, body, and footer slots |
| **Card Summary** | Layout | ✅ Completed | Compact metric card for displaying key statistics or KPIs |
| **Checkbox & Radio** | Form | ✅ Completed | Built with full ARIA accessibility support. |
| **Date Picker** | Form | ✅ Completed | Support date range and localization |
| **Input & Textarea** | Form | ✅ Completed | Integrated with validation error messages and icon slots. |
| **Iframe** | Form | ✅ Completed | Responsive iframe embed wrapper |
| **Modal / Dialog** | Overlay | ✅ Completed | Includes smooth transitions and `Esc` key dismissal. (soon) |
| **Navbar & Sidebar** | Navigation | ✅ Completed | Responsive layout with a drawer menu for mobile viewports. |
| **Select Search** | Form | ✅ Completed | Supports searchable options and multi-select functionality. |
| **Skeleton Loader** | Feedback | 📋 Planned | Placeholder component for API loading states. |
| **Stepper** | Form | ✅ Completed | Step point with numbers |
| **Status** | Layout | ✅ Completed | Flexible container components for various content types. |
| **Table** | Data Display | ✅ Completed | Sorting and pagination are done. |
| **Tab** | Navigation | ✅ Completed | Complete tab to moving around |
| **Tooltip** | Layout | ✅ Completed | Floating tooltip wrapper when hover |

<!-- | **Toast / Notification** | Feedback | ✅ Completed | Uses a queue system to handle stacked notifications. | -->

---

## 📁 Folder Structure

```text
├── public/                         # Static assets (images, fonts, favicons)
├── src/
│   ├── assets/                     # Collection of assets (fonts, images, lottie)
│   ├── components/                 # Reusable UI components
|   |   ├── auth/                   # Auth Components (Redirects, RefreshToken)
│   │   ├── layout/                 # Layout components (DashboardLayout, Header, MenuItem, MenuList, Navbar, Sidebar, Footer, useMenu hook)
|   |   └── ui/                     # Core UI primitives (Button, Input, Modal, etc.)
│   ├── config/                     # Project Configuration (env.ts)
│   ├── constants/                  # Constant Variables (date.ts, route.ts)
│   ├── context/                    # React Context & Provider for Theme & Sidebar Collapse (theme-context.s, collapse-context.tsx)
│   ├── domain/                     # Core Application Domain
│   |   ├── auth/                   # Auth Domain
│   |   |   └── login/              # Login Domain
│   |   |       ├── components/     # Domain Components (LoginContainer, LoginForm, LoginFooter, Login)
│   |   |       ├── hooks/          # Domain Hooks (useLogin)
│   |   |       ├── schema/         # Domain Schema Validation
│   |   |       └── login.ts        # Domain Core Entity
│   |   └── response.ts             # Auth Domain
│   ├── hooks/                      # Custom React hooks
│   ├── lib/                        # Third-party library configs (Axios, React Query)
│   ├── pages/                      # Presentation Layer / File-based routing
│   ├── store/                      # Global state management
│   ├── stories/                    # StoryBook Docs
│   ├── types/                      # Global TypeScript type definitions
│   |   └── response.ts             # Default Response Type
│   ├── utils/                      # Helper functions (date/currency formatters, etc.)
│   ├── fonts.css                   # Global CSS font configurations
│   ├── index.css                   # Global CSS & theme configurations
│   ├── index.tsx                   # Application Wrapper
│   ├── main.tsx                    # React Entrypoint
│   └── router.ts                   # Auto-generated routes by generouted
├── .env                            # Environment variables
├── .env.example                    # Example environment variables
├── .env.production                 # Production environment variables
├── index.html
├── package.json
├── README.md
└── vite.config.json
```

---

## ⚡ Getting Started

### 1. Prerequisites
Ensure you have the following installed on your machine:
* **Node.js** version 20.x or higher
* **Package Manager** (`npm`, `yarn`, `pnpm`, or `bun`)

### 2. Installation

Clone this repository and navigate into the project directory:

```bash
git clone https://github.com/woicip/template-frontend-react-v1
cd template-frontend-react-v1
```

Install all dependencies:

```bash
npm install
# or
pnpm install
```

Copy `.env.example` to `.env` and update the environment variables accordingly:

```bash
cp .env.example .env
```

### 3. Running the Development Server

```bash
npm run dev
```

Open [http://localhost:5177](http://localhost:5177) in your browser to view the application.

---

## 📜 Available Scripts

* `npm run dev` – Starts the application in development mode.
* `npm run build` – Builds the application for production.
* `npm run start` – Runs the compiled production build.
* `npm run lint` – Checks code quality using ESLint.
* `npm run format` – Formats code automatically using Prettier. 

---

## 🤝 Contributing

Contributions are welcome to help complete the components currently in progress or planned:

1. Fork the repository.
2. Create a new feature branch (`git checkout -b feat/component-name`).
3. Commit your changes (`git commit -m 'feat: add DatePicker component'`).
4. Push to the branch (`git push origin feat/component-name`).
5. Open a **Pull Request**.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).