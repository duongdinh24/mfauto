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

Zustand, Jotai or Redux Toolkit (optional) – For lightweight global state management (user info, selected Page, etc.).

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
│   ├── pages/                 # 🔹 Domain-specific modules, each folder contain one or few pages (chat, auth, pages)
│   │   ├── auth/
│   │   │   ├── api/              # Facebook login, token exchange
│   │   │   ├── components/       # LoginButton, LogoutButton
│   │   │   ├── hooks/
│   │           # /login, /connect-page
│   │   │
│   │   ├── chat/               # ChatDashboard.tsx
│   │   │   ├── api/              # Fetch chat messages, send reply
│   │   │   ├── components/       # MessageList, ChatInput, ChatHeader
│   │   │   ├── hooks/            # useMessages, useSendMessage
│   │   │   └── types/
│   │   │
│   │   ├── pages/                # PagesDashboard.tsx
│   │   │   ├── api/              # Fetch managed pages
│   │   │   ├── components/       # PageList, PageCard
│   │   │   ├── hooks/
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


COmmon components in use:

1. UI Foundations

Reusable across all modules.

Button – variants (primary, secondary, outline, ghost, destructive)

Input, Textarea

Select, MultiSelect

Checkbox, Switch, RadioGroup

Tooltip

Badge

Avatar

Dialog (Modal)

Drawer (for mobile side menus)

DropdownMenu

Tabs

Accordion

Table (basic + virtualized)

Card (for dashboards, lists)

Skeleton (loading placeholders)

Pagination

Toast / Notification

🧭 Navigation Components
2. Layout / Navigation

Used across pages.

Navbar – top navigation bar with logo, search, user profile

Sidebar – collapsible menu for dashboard

MobileMenu – overlay or drawer for small screens

Breadcrumbs

PageHeader – title + actions (buttons, filters)

Footer

💬 Chatbot-Specific Components
3. Chat Management

Key for your MFauto platform.

ChatWindow – main conversation area

MessageBubble – renders user / bot messages differently

MessageInput – input box with attachments / send button

ChatHeader – page name, status, actions (settings, refresh)

TypingIndicator

AIResponseLoading – animation while AI generates message

MessageList – virtualized list for large histories

ChatSidebar – list of users/conversations

ConversationFilter – search or filter chat threads

⚙️ Automation / Bot Settings Components
4. Automation Tools

Used for n8n workflow and bot configuration.

WorkflowCard – display or edit automation

TriggerList – display triggers like “New message”, “Keyword matched”

ActionList – display actions like “Send message”, “Delay”, “Call AI”

DelayPicker

KeywordManager

ConditionBuilder

AIResponseTemplateEditor

👥 User & Page Management Components
5. User / Page

For managing Facebook accounts and pages.

PageList – connected pages

PageCard – page info with connect/disconnect button

AddPageButton – triggers Facebook OAuth

UserProfileMenu

PageSelectorDropdown

🧰 Utility / System Components
6. System / Utility

Used throughout the app.

ErrorBoundary – catch runtime errors gracefully

LoadingSpinner

EmptyState – show when no data found

ConfirmDialog – confirmation before actions

ProtectedRoute – auth-based routing

ThemeSwitcher – light/dark toggle

ScrollArea

ResizablePanel – for split layouts (e.g., chat vs sidebar)

DataFetcher – wrapper for React Query hooks

🧩 Form Components
7. Forms

Reusable with react-hook-form + zod.

FormField

FormLabel

FormErrorMessage

FormSection – group of form fields

FileUploader – for images or attachments

🔒 Auth & Onboarding
8. Authentication

LoginForm

FacebookConnectButton

OAuthCallbackHandler

OnboardingSteps – guide new users to connect their first page