
## 📌 Project Overview  

Welcome to **TeamSync** — a multi-tenancy project management platform designed for real-world teams. Collaborate across workspaces, manage projects and tasks, control access with role-based permissions, and invite team members seamlessly.

---

## 🌟 Features  

### Authentication & Security
- **Sign in with Google** — One-click login, no password needed
- **Sign in with Email & Password** — Traditional account creation
- **Email Verification** — 6-digit OTP sent to verify email addresses before accessing the platform
- **Forgot Password** — Request a password reset link via email
- **Reset Password** — Secure token-based password reset
- **Change Password** — Update your password anytime from your profile

### Workspaces
- **Create Multiple Workspaces** — Organize teams and projects into separate workspaces
- **Workspace Switching** — Quickly switch between workspaces from the sidebar
- **Owner vs Member** — Visual distinction (crown icon + green accent) for workspaces you own vs ones you're a member of
- **Edit & Delete Workspace** — Update workspace name/description or remove it entirely

### Projects & Tasks
- **Projects** — Create, edit, delete projects within a workspace (each with emoji, name, and description)
- **Tasks** — Full CRUD with status (Todo, In Progress, Done), priority (Low, Medium, High, Urgent), and assignee
- **Filters & Search** — Filter tasks by status, priority, assignee, due date, and keyword
- **Pagination & Load More** — Smooth loading for large datasets

### Team Collaboration
- **Role-Based Permissions** — Three roles: Owner (full control), Admin (manage settings), Member (limited access)
- **Invite by Link** — Share an invite link for anyone to join your workspace
- **Invite by Email** — Enter a colleague's email address and they'll receive the invite link directly
- **Members Page** — View all members, their roles, and change roles (Admin/Member)

### Profile & Account
- **Profile Management** — Update your name and profile photo
- **Profile Photo Upload** — Click to upload a photo via imgbb, with preview and remove option
- **Google Account Handling** — Clear messaging when Google users try to change/reset passwords

### Analytics & Dashboard
- **Workspace Analytics** — Total tasks, overdue tasks, completed tasks at a glance
- **Recent Tasks & Members** — Quick overview widgets on the dashboard

### General
- **Responsive Sidebar** — Collapsible sidebar with workspace switcher, navigation, and project list
- **Public Home Page** — Landing page with features, testimonials, FAQ, and footer (no login required)
- **Terms & Privacy Pages** — Legal pages linked from auth forms and footer

---

## 🚀 Built With  

- **Node.js** & **Express** — Scalable backend API
- **React** + **Vite** — Fast, modern frontend
- **MongoDB** & **Mongoose** — Flexible NoSQL database with transactions
- **TypeScript** — End-to-end type safety
- **Tailwind CSS** + **Shadcn UI** — Clean, responsive interface
- **Passport.js** — Google OAuth + Local authentication
- **Cookie Sessions** — Secure session management
- **Resend** — Transactional emails (OTP, password reset, invites)
- **imgbb** — Profile photo upload
- **Zod** — Schema validation (frontend + backend)





