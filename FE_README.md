⚙️ MFauto Frontend Tech Stack
🧱 Core Framework

React 18+ – Main frontend library for building UI components.

Vite – Ultra-fast build tool and development server.

🎨 UI & Styling

shadcn/ui – Beautiful, accessible component library built on Radix UI and Tailwind CSS.

Tailwind CSS – Utility-first CSS framework for styling and responsive layouts.

Lucide React – Icon set used by shadcn/ui.

Framer Motion – For animations and smooth transitions (e.g. navbar, modals, menu hover effects).

🌐 Routing & Navigation

React Router v7 – Client-side routing for pages like Dashboard, Chat, Settings, etc.

🔄 State & Data Management

React Query (TanStack Query) – Handles data fetching, caching, and synchronization with your backend APIs.

Zustand or Redux Toolkit (optional) – For lightweight global state management (user info, selected Page, etc.).

🔔 Real-time & Messaging

WebSocket / Socket.IO Client – For real-time updates when new messages arrive or AI auto-replies are sent.

🧠 Workflow & Automation Integration

n8n – Visual automation and workflow orchestration tool to manage tasks (e.g. trigger AI reply, delay message, or call backend services).

🧩 Form & Validation

React Hook Form – Efficient form handling.

Zod – Schema validation integrated with React Hook Form and TypeScript.

🔐 Authentication

Facebook OAuth (via backend) – User login and Page authorization.

📦 Build & Deployment

Vite + TypeScript – Optimized for production builds.

Docker – For containerized deployment.

Nginx – Serves the static build files.

🧰 Developer Tools

ESLint + Prettier – Code quality and formatting.

Vitest / Jest + React Testing Library – Unit testing setup.


mfauto-frontend/
├── public/                       # Static assets (favicon, logo, manifest)
│   └── icons/
│
├── src/
│   ├── app/                      # 🔹 App-level setup (routing, providers, layout)
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── routes.tsx            # Define all route configs (lazy-loaded)
│   │   └── providers/
│   │       ├── QueryProvider.tsx # React Query setup
│   │       ├── RouterProvider.tsx
│   │       └── ThemeProvider.tsx
│
│   ├── features/                 # 🔹 Domain-specific modules (chat, auth, pages)
│   │   ├── auth/
│   │   │   ├── api/              # Facebook login, token exchange
│   │   │   ├── components/       # LoginButton, LogoutButton
│   │   │   ├── hooks/
│   │   │   └── pages/            # /login, /connect-page
│   │   │
│   │   ├── chat/
│   │   │   ├── api/              # Fetch chat messages, send reply
│   │   │   ├── components/       # MessageList, ChatInput, ChatHeader
│   │   │   ├── hooks/            # useMessages, useSendMessage
│   │   │   ├── pages/            # ChatDashboard.tsx
│   │   │   └── types/
│   │   │
│   │   ├── pages/
│   │   │   ├── api/              # Fetch managed pages
│   │   │   ├── components/       # PageList, PageCard
│   │   │   ├── hooks/
│   │   │   └── pages/            # PagesDashboard.tsx
│   │   │
│   │   ├── automation/
│   │   │   ├── api/              # Integrate with n8n workflows
│   │   │   ├── components/       # WorkflowBuilder, RuleCard
│   │   │   ├── hooks/
│   │   │   └── pages/            # AutoReplyPage.tsx
│   │   │
│   │   └── settings/
│   │       ├── components/       # AccountSettings, BillingInfo
│   │       ├── hooks/
│   │       └── pages/
│   │
│   ├── components/               # 🔹 Shared UI components (reusable)
│   │   ├── ui/                   # shadcn/ui wrappers or custom styling
│   │   ├── layout/               # Navbar, Sidebar, Footer
│   │   ├── modals/               # Common modals (ConfirmModal, AlertModal)
│   │   ├── forms/                # Input, Select, etc.
│   │   └── feedback/             # Toast, Loader, EmptyState
│
│   ├── hooks/                    # 🔹 Global reusable hooks
│   │   ├── useAuth.ts
│   │   ├── useWebSocket.ts
│   │   ├── useResponsive.ts
│   │   └── useDebounce.ts
│
│   ├── lib/                      # 🔹 Utility libraries and setup
│   │   ├── axios.ts              # Axios instance with interceptors
│   │   ├── websocket.ts          # WebSocket connection setup
│   │   ├── facebook.ts           # SDK wrapper (if needed)
│   │   └── constants.ts
│
│   ├── store/                    # 🔹 Zustand or Redux store (global state)
│   │   ├── userStore.ts
│   │   ├── pageStore.ts
│   │   └── chatStore.ts
│
│   ├── types/                    # 🔹 Global TypeScript interfaces
│   │   ├── auth.ts
│   │   ├── chat.ts
│   │   ├── page.ts
│   │   ├── message.ts
│   │   └── index.ts
│
│   ├── utils/                    # 🔹 Helper functions
│   │   ├── date.ts
│   │   ├── format.ts
│   │   ├── storage.ts
│   │   └── string.ts
│
│   ├── assets/                   # 🔹 Images, icons, logos
│   └── index.css                 # Tailwind + global styles
│
├── .env.example                  # Example environment config
├── vite.config.ts
├── package.json
└── tsconfig.json


src/
│
├── app/                      # Main entry points, routes, providers
│   ├── main.tsx              # App bootstrap (ReactDOM.createRoot)
│   ├── App.tsx               # Root component with Router setup
│   └── providers/            # Context + global providers
│       ├── ThemeProvider.tsx
│       ├── QueryProvider.tsx
│       ├── AuthProvider.tsx
│       └── ToastProvider.tsx
│
├── pages/                    # All route pages
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── CallbackPage.tsx
│   ├── dashboard/
│   │   ├── DashboardPage.tsx
│   │   ├── ChatPage.tsx
│   │   ├── PagesManagementPage.tsx
│   │   ├── WorkflowPage.tsx
│   │   └── SettingsPage.tsx
│   └── errors/
│       ├── NotFoundPage.tsx
│       └── UnauthorizedPage.tsx
│
├── layouts/                  # Reusable layout shells for pages
│   ├── PageWrapper.tsx       # The core layout wrapper
│   ├── AuthLayout.tsx        # Layout for login/signup pages
│   ├── DashboardLayout.tsx   # Sidebar + navbar layout
│   └── EmptyLayout.tsx       # For minimal pages (like callback)
│
├── shared/
│   ├── components/
│   │   ├── ui/               # shadcn & base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ...
│   │   ├── layout/           # Navbar, Sidebar, Footer
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── chat/             # Chat-specific UI
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── MessageInput.tsx
│   │   │   └── ...
│   │   ├── forms/            # Form controls integrated with react-hook-form
│   │   │   ├── FormField.tsx
│   │   │   ├── FormLabel.tsx
│   │   │   ├── FormErrorMessage.tsx
│   │   │   └── FileUploader.tsx
│   │   ├── system/           # Utility visual components
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   └── index.ts          # Barrel export
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useFacebookApi.ts
│   │   ├── useChatSocket.ts
│   │   └── useTheme.ts
│   │
│   ├── utils/                # Helper functions
│   │   ├── formatDate.ts
│   │   ├── debounce.ts
│   │   ├── storage.ts
│   │   └── constants.ts
│   │
│   ├── types/                # Global TypeScript types
│   │   ├── facebook.ts
│   │   ├── chat.ts
│   │   ├── user.ts
│   │   └── index.ts
│   │
│   └── services/             # API services (React Query)
│       ├── facebookApi.ts
│       ├── chatApi.ts
│       ├── pageApi.ts
│       └── aiApi.ts
│
├── assets/                   # Static assets (images, icons, etc.)
│   ├── images/
│   └── icons/
│
├── routes/                   # Route config for React Router
│   ├── index.tsx
│   └── ProtectedRoute.tsx
│
└── index.html
