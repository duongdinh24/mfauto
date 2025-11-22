# 🚀 MFauto Frontend Development Plan

## Overview
This document provides a detailed, step-by-step plan to build the MFauto frontend project with:
- **Responsive Design**: Mobile, Tablet, and Desktop support
- **Multi-language Support**: English and Vietnamese using React Intl
- **Complete Feature Set**: Based on FE_README.md requirements

---

## 📋 Development Phases

### Phase 1: Project Foundation & Setup
**Duration**: 2-3 days

#### 1.1 Install Core Dependencies
```bash
# State Management
npm install zustand

# React Query
npm install @tanstack/react-query @tanstack/react-query-devtools

# Form Handling & Validation
npm install react-hook-form @hookform/resolvers zod

# Internationalization
npm install react-intl

# WebSocket (optional for now)
npm install socket.io-client

# Additional UI utilities
npm install framer-motion

# Date handling
npm install date-fns

# HTTP Client
npm install axios
```

#### 1.2 Install Development Dependencies
```bash
npm install -D @types/react-intl
```

#### 1.3 Configure Tailwind CSS for Responsive Design
**File**: `tailwind.config.js` or `@tailwindcss/vite` config

**Steps**:
1. Create/update Tailwind config with custom breakpoints:
   - Mobile: `sm: 640px`
   - Tablet: `md: 768px`
   - Desktop: `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`
2. Configure container queries plugin (if using @tailwindcss/container-queries)
3. Set up responsive utilities and custom screen sizes

**Implementation**:
- Add responsive breakpoints to `index.css` or Tailwind config
- Create responsive utility classes
- Set up mobile-first approach

#### 1.4 Set Up React Intl (i18n)
**File**: `src/shared/lib/i18n.ts`

**Steps**:
1. Create i18n configuration file
2. Set up locale detection (browser, localStorage, or user preference)
3. Create locale files structure:
   ```
   src/shared/locales/
   ├── en/
   │   └── messages.json
   └── vi/
       └── messages.json
   ```
4. Create `IntlProvider` wrapper component
5. Add language switcher utility hooks

**Implementation Details**:
- Use `react-intl` for translations
- Store locale in localStorage
- Default to English, fallback to Vietnamese
- Support RTL if needed in future

#### 1.5 Set Up React Query
**File**: `src/shared/providers/QueryProvider.tsx`

**Steps**:
1. Create QueryClient configuration
2. Set up default query options (staleTime, cacheTime)
3. Configure error handling
4. Add React Query DevTools (development only)
5. Wrap app with QueryClientProvider

#### 1.6 Set Up Axios Instance
**File**: `src/shared/lib/axios.ts`

**Steps**:
1. Create axios instance with base URL
2. Set up request interceptors (add auth token)
3. Set up response interceptors (handle errors, token refresh)
4. Configure timeout and retry logic
5. Add request/response logging (development)

---

### Phase 2: Core Infrastructure Components
**Duration**: 3-4 days

#### 2.1 Create Theme Provider (Light/Dark Mode)
**File**: `src/shared/providers/ThemeProvider.tsx`

**Steps**:
1. Use `next-themes` or create custom theme context
2. Store theme preference in localStorage
3. Support system preference detection
4. Add theme toggle component
5. Apply theme classes to root element

#### 2.2 Create Intl Provider Wrapper
**File**: `src/shared/providers/IntlProvider.tsx`

**Steps**:
1. Wrap `react-intl`'s `IntlProvider`
2. Load locale messages dynamically
3. Handle locale switching
4. Persist locale in localStorage
5. Export `useIntl` hook wrapper if needed

#### 2.3 Set Up Global State Store (Zustand)
**Files**: 
- `src/shared/store/userStore.ts`
- `src/shared/store/pageStore.ts`
- `src/shared/store/chatStore.ts`
- `src/shared/store/uiStore.ts` (theme, locale, sidebar state)

**Steps**:
1. Create user store (auth state, user info)
2. Create page store (selected page, managed pages)
3. Create chat store (current conversation, messages)
4. Create UI store (sidebar open/close, mobile menu state, notifications)
5. Add persistence middleware for relevant stores

#### 2.4 Create Base Layout Components (Responsive)
**Files**:
- `src/shared/components/layout/Navbar.tsx`
- `src/shared/components/layout/Sidebar.tsx`
- `src/shared/components/layout/MobileMenu.tsx`
- `src/shared/components/layout/PageContent.tsx`
- `src/shared/components/layout/Footer.tsx`

**Responsive Requirements**:
- **Mobile** (< 768px):
  - Hamburger menu for navigation
  - Bottom navigation bar (optional)
  - Collapsible sidebar (drawer)
  - Full-width content
  
- **Tablet** (768px - 1024px):
  - Collapsible sidebar
  - Top navigation bar
  - Responsive grid layouts
  
- **Desktop** (> 1024px):
  - Fixed sidebar
  - Top navigation bar
  - Multi-column layouts

**Steps**:
1. Create responsive Navbar with mobile menu toggle
2. Create collapsible Sidebar (hidden on mobile, toggleable on tablet)
3. Create MobileMenu drawer component (slide-in from left/right)
4. Create PageContent wrapper with responsive padding
5. Create Footer component
6. Add responsive utilities (useMediaQuery hook)

#### 2.5 Create Responsive Utilities
**File**: `src/shared/hooks/useResponsive.ts`

**Steps**:
1. Create custom hook for screen size detection
2. Return breakpoint states (isMobile, isTablet, isDesktop)
3. Use window.matchMedia API
4. Handle resize events efficiently

**File**: `src/shared/hooks/useMediaQuery.ts`
- Generic media query hook

---

### Phase 3: UI Component Library Setup
**Duration**: 4-5 days

#### 3.1 Install shadcn/ui Components
```bash
npx shadcn@latest init
```

**Components to Install** (in priority order):
```bash
# Core UI
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add drawer
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add select
npx shadcn@latest add textarea
npx shadcn@latest add checkbox
npx shadcn@latest add switch
npx shadcn@latest add radio-group
npx shadcn@latest add tooltip
npx shadcn@latest add badge
npx shadcn@latest add avatar
npx shadcn@latest add accordion
npx shadcn@latest add table
npx shadcn@latest add skeleton
npx shadcn@latest add pagination
npx shadcn@latest add toast
npx shadcn@latest add scroll-area
npx shadcn@latest add separator
```

#### 3.2 Make Components Responsive
**Steps**:
1. Update each shadcn component with responsive classes
2. Add mobile-specific variants (smaller padding, font sizes)
3. Test components on different screen sizes
4. Create responsive component wrappers where needed

#### 3.3 Create Shared System Components
**Files**:
- `src/shared/components/system/LoadingSpinner.tsx`
- `src/shared/components/system/ErrorBoundary.tsx`
- `src/shared/components/system/EmptyState.tsx`
- `src/shared/components/system/ConfirmDialog.tsx`
- `src/shared/components/system/ProtectedRoute.tsx`
- `src/shared/components/feedback/Toast.tsx` (use shadcn toast)

**Steps**:
1. Create reusable loading spinner with responsive sizing
2. Set up error boundary with fallback UI
3. Create empty state component with illustrations
4. Create confirmation dialog component
5. Create protected route wrapper (auth check)
6. Configure toast notifications

---

### Phase 4: Locale & Translation Setup
**Duration**: 2-3 days

#### 4.1 Create Locale File Structure
```
src/shared/locales/
├── en/
│   ├── common.json      # Common UI strings
│   ├── auth.json        # Authentication
│   ├── chat.json        # Chat messages
│   ├── pages.json       # Page management
│   ├── automation.json  # Automation rules
│   ├── settings.json    # Settings
│   └── errors.json      # Error messages
└── vi/
    ├── common.json
    ├── auth.json
    ├── chat.json
    ├── pages.json
    ├── automation.json
    ├── settings.json
    └── errors.json
```

#### 4.2 Create Translation Keys
**File**: `src/shared/locales/en/common.json`

**Include**:
- Navigation labels
- Button texts
- Form labels
- Placeholders
- Messages
- Validation errors

#### 4.3 Create Language Switcher Component
**File**: `src/shared/components/system/LanguageSwitcher.tsx`

**Features**:
- Dropdown with EN/VI flags or text
- Updates locale on selection
- Persists in localStorage
- Updates all translations immediately

#### 4.4 Add Translation Helper Hook
**File**: `src/shared/hooks/useTranslation.ts`

**Features**:
- Wrapper around `react-intl`'s `useIntl`
- Type-safe translation keys
- Format message helper
- Date/number formatting helpers

---

### Phase 5: Authentication Module
**Duration**: 3-4 days

#### 5.1 Create Auth Types
**File**: `src/pages/auth/types/index.ts`

**Define**:
- User type
- Auth state type
- Login response type
- Token type

#### 5.2 Create Auth API Services
**File**: `src/pages/auth/api/auth.ts`

**Endpoints**:
- Login with Facebook
- Logout
- Get current user
- Refresh token
- Connect Facebook page

**Steps**:
1. Create API functions using axios instance
2. Add proper error handling
3. Add TypeScript types
4. Add loading states

#### 5.3 Create Auth Hooks
**Files**:
- `src/pages/auth/hooks/useAuth.ts`
- `src/pages/auth/hooks/useLogin.ts`
- `src/pages/auth/hooks/useLogout.ts`

**Features**:
- Authentication state management
- Login/logout functions
- Token management
- Auto-logout on token expiry

#### 5.4 Create Auth Components (Responsive)
**Files**:
- `src/pages/auth/components/LoginForm.tsx`
- `src/pages/auth/components/FacebookConnectButton.tsx`
- `src/pages/auth/components/OAuthCallbackHandler.tsx`

**Responsive Requirements**:
- Full-screen on mobile
- Centered card on tablet/desktop
- Touch-friendly buttons on mobile
- Proper form layout for all screen sizes

#### 5.5 Create Auth Pages
**Files**:
- `src/pages/auth/LoginPage.tsx`
- `src/pages/auth/ConnectPage.tsx`

**Steps**:
1. Create login page with Facebook OAuth button
2. Create page connection page
3. Add loading states
4. Add error handling
5. Add translations
6. Make responsive

#### 5.6 Update Routes with Auth Guards
**File**: `src/app/routes.tsx`

**Steps**:
1. Add protected routes
2. Add public routes (login, connect)
3. Add redirect logic for authenticated/unauthenticated users
4. Add loading states during auth check

---

### Phase 6: Pages Management Module
**Duration**: 3-4 days

#### 6.1 Create Pages Types
**File**: `src/pages/pages/types/index.ts`

**Define**:
- Page type (id, name, access_token, picture, etc.)
- Page list response type

#### 6.2 Create Pages API Services
**File**: `src/pages/pages/api/pages.ts`

**Endpoints**:
- Get managed pages
- Get page details
- Connect new page
- Disconnect page

#### 6.3 Create Pages Hooks
**Files**:
- `src/pages/pages/hooks/usePages.ts`
- `src/pages/pages/hooks/usePageDetail.ts`
- `src/pages/pages/hooks/useSelectPage.ts`

**Features**:
- Fetch pages list
- Select active page
- Cache page data
- Real-time updates

#### 6.4 Create Pages Components (Responsive)
**Files**:
- `src/pages/pages/components/PageList.tsx`
- `src/pages/pages/components/PageCard.tsx`
- `src/pages/pages/components/AddPageButton.tsx`
- `src/pages/pages/components/PageSelectorDropdown.tsx`

**Responsive Requirements**:
- Grid layout (1 column mobile, 2 tablet, 3+ desktop)
- Card-based design
- Touch-friendly on mobile
- Image optimization

#### 6.5 Create Pages Dashboard Page
**File**: `src/pages/pages/PagesDashboard.tsx`

**Features**:
- List all connected pages
- Add new page button
- Page card with info and actions
- Responsive grid layout
- Empty state when no pages
- Loading skeleton

---

### Phase 7: Chat Module
**Duration**: 5-6 days

#### 7.1 Create Chat Types
**File**: `src/pages/chat/types/index.ts`

**Define**:
- Message type
- Conversation type
- Send message request type
- Chat thread type

#### 7.2 Create Chat API Services
**File**: `src/pages/chat/api/chat.ts`

**Endpoints**:
- Get conversations list
- Get messages for conversation
- Send message
- Mark as read
- Get unread count

#### 7.3 Create Chat Hooks
**Files**:
- `src/pages/chat/hooks/useConversations.ts`
- `src/pages/chat/hooks/useMessages.ts`
- `src/pages/chat/hooks/useSendMessage.ts`
- `src/pages/chat/hooks/useWebSocket.ts` (for real-time)

**Features**:
- Fetch conversations
- Fetch messages with pagination
- Send message with loading state
- WebSocket connection for real-time updates
- Optimistic updates

#### 7.4 Create Chat Components (Responsive)
**Files**:
- `src/pages/chat/components/ChatWindow.tsx`
- `src/pages/chat/components/MessageBubble.tsx`
- `src/pages/chat/components/MessageInput.tsx`
- `src/pages/chat/components/ChatHeader.tsx`
- `src/pages/chat/components/TypingIndicator.tsx`
- `src/pages/chat/components/MessageList.tsx`
- `src/pages/chat/components/ChatSidebar.tsx`
- `src/pages/chat/components/ConversationFilter.tsx`

**Responsive Requirements**:
- **Mobile**:
  - Full-screen chat view
  - Hidden conversation list (navigate to view)
  - Bottom input bar
  - Swipe gestures for navigation
  
- **Tablet**:
  - Split view (conversation list + chat)
  - Collapsible sidebar
  - Side-by-side layout
  
- **Desktop**:
  - Fixed sidebar with conversations
  - Large chat window
  - Multi-column layout if needed

**Steps**:
1. Create chat window with responsive layout
2. Create message bubble with different styles (user/bot)
3. Create message input with attachment support
4. Create chat header with page info
5. Add typing indicator animation
6. Create virtualized message list for performance
7. Create conversation sidebar with list
8. Add conversation filter/search

#### 7.5 Create Chat Dashboard Page
**File**: `src/pages/chat/ChatDashboard.tsx`

**Features**:
- Responsive layout (sidebar + main chat)
- Conversation list
- Active chat view
- Real-time message updates
- Unread indicators
- Mobile navigation

---

### Phase 8: Automation Module
**Duration**: 4-5 days

#### 8.1 Create Automation Types
**File**: `src/pages/automation/types/index.ts`

**Define**:
- Workflow type
- Trigger type
- Action type
- Rule type

#### 8.2 Create Automation API Services
**File**: `src/pages/automation/api/automation.ts`

**Endpoints**:
- Get workflows
- Create workflow
- Update workflow
- Delete workflow
- Enable/disable workflow

#### 8.3 Create Automation Hooks
**Files**:
- `src/pages/automation/hooks/useWorkflows.ts`
- `src/pages/automation/hooks/useWorkflow.ts`
- `src/pages/automation/hooks/useCreateWorkflow.ts`
- `src/pages/automation/hooks/useUpdateWorkflow.ts`

#### 8.4 Create Automation Components (Responsive)
**Files**:
- `src/pages/automation/components/WorkflowCard.tsx`
- `src/pages/automation/components/WorkflowBuilder.tsx`
- `src/pages/automation/components/TriggerList.tsx`
- `src/pages/automation/components/ActionList.tsx`
- `src/pages/automation/components/DelayPicker.tsx`
- `src/pages/automation/components/KeywordManager.tsx`
- `src/pages/automation/components/ConditionBuilder.tsx`
- `src/pages/automation/components/AIResponseTemplateEditor.tsx`

**Responsive Requirements**:
- Modal/drawer for workflow builder on mobile
- Full-page editor on desktop
- Touch-friendly drag-and-drop (if applicable)
- Collapsible sections

#### 8.5 Create Automation Page
**File**: `src/pages/automation/pages/AutoReplyPage.tsx`

**Features**:
- List of automation rules
- Create/edit workflow
- Enable/disable toggles
- Responsive layout

---

### Phase 9: Settings Module
**Duration**: 2-3 days

#### 9.1 Create Settings Types
**File**: `src/pages/settings/types/index.ts`

#### 9.2 Create Settings API Services
**File**: `src/pages/settings/api/settings.ts`

#### 9.3 Create Settings Components (Responsive)
**Files**:
- `src/pages/settings/components/AccountSettings.tsx`
- `src/pages/settings/components/BillingInfo.tsx`
- `src/pages/settings/components/NotificationSettings.tsx`
- `src/pages/settings/components/ThemeSettings.tsx`
- `src/pages/settings/components/LanguageSettings.tsx`

#### 9.4 Create Settings Page
**File**: `src/pages/settings/SettingsPage.tsx`

**Features**:
- Tab navigation (responsive)
- Account settings
- Billing (if applicable)
- Notifications
- Theme preference
- Language selection

---

### Phase 10: Form Components & Validation
**Duration**: 2-3 days

#### 10.1 Create Form Components
**Files**:
- `src/shared/components/forms/FormField.tsx`
- `src/shared/components/forms/FormLabel.tsx`
- `src/shared/components/forms/FormErrorMessage.tsx`
- `src/shared/components/forms/FormSection.tsx`
- `src/shared/components/forms/FileUploader.tsx`

**Features**:
- Integration with react-hook-form
- Zod validation
- Error display
- Responsive form layouts
- Touch-friendly inputs

#### 10.2 Create Form Utilities
**File**: `src/shared/utils/validation.ts`

**Features**:
- Common validation schemas
- Custom validation rules
- Error message formatting

---

### Phase 11: WebSocket Integration
**Duration**: 2-3 days

#### 11.1 Set Up WebSocket Client
**File**: `src/shared/lib/websocket.ts`

**Steps**:
1. Create WebSocket connection manager
2. Handle connection/disconnection
3. Implement reconnection logic
4. Add event listeners

#### 11.2 Create WebSocket Hook
**File**: `src/shared/hooks/useWebSocket.ts`

**Features**:
- Connect to WebSocket
- Subscribe to events
- Handle real-time updates
- Manage connection state

#### 11.3 Integrate WebSocket in Chat
**File**: `src/pages/chat/hooks/useChatWebSocket.ts`

**Features**:
- Listen for new messages
- Update message list in real-time
- Show notification for new messages
- Handle typing indicators

---

### Phase 12: Responsive Design Polish
**Duration**: 3-4 days

#### 12.1 Mobile Optimization
**Tasks**:
- Test all pages on mobile devices (320px - 767px)
- Fix touch target sizes (min 44x44px)
- Optimize images for mobile
- Add mobile-specific gestures (swipe, pull-to-refresh)
- Test keyboard interactions
- Optimize font sizes for readability
- Add bottom navigation if needed

#### 12.2 Tablet Optimization
**Tasks**:
- Test all pages on tablet (768px - 1024px)
- Optimize layouts for medium screens
- Adjust spacing and padding
- Test landscape/portrait orientations
- Optimize grid layouts

#### 12.3 Desktop Optimization
**Tasks**:
- Test on large screens (1280px+)
- Add max-width constraints where needed
- Optimize for mouse/keyboard interactions
- Add hover states
- Optimize sidebar behavior

#### 12.4 Cross-Browser Testing
**Tasks**:
- Test on Chrome, Firefox, Safari, Edge
- Fix browser-specific issues
- Test on iOS Safari
- Test on Android Chrome

---

### Phase 13: Performance Optimization
**Duration**: 2-3 days

#### 13.1 Code Splitting
**Tasks**:
- Implement lazy loading for routes
- Code split large components
- Dynamic imports for heavy libraries
- Optimize bundle size

#### 13.2 Image Optimization
**Tasks**:
- Use WebP format where supported
- Implement lazy loading for images
- Add responsive images (srcset)
- Optimize avatar/page images

#### 13.3 Caching Strategy
**Tasks**:
- Configure React Query cache
- Implement service worker (optional)
- Cache static assets
- Optimize API calls

#### 13.4 Virtual Scrolling
**Tasks**:
- Implement virtual scrolling for message lists
- Virtual scrolling for conversation lists
- Optimize large data rendering

---

### Phase 14: Testing & Quality Assurance
**Duration**: 3-4 days

#### 14.1 Unit Testing Setup
**Tasks**:
- Set up Vitest
- Set up React Testing Library
- Write tests for utilities
- Write tests for hooks
- Write tests for components

#### 14.2 Integration Testing
**Tasks**:
- Test authentication flow
- Test chat functionality
- Test page management
- Test automation workflows

#### 14.3 E2E Testing (Optional)
**Tasks**:
- Set up Playwright or Cypress
- Create test scenarios
- Test critical user flows

#### 14.4 Accessibility Testing
**Tasks**:
- Test keyboard navigation
- Test screen readers
- Add ARIA labels
- Test color contrast
- Ensure WCAG compliance

---

### Phase 15: Documentation & Final Polish
**Duration**: 2 days

#### 15.1 Code Documentation
**Tasks**:
- Add JSDoc comments
- Document complex functions
- Create component documentation
- Document API integration

#### 15.2 User Documentation
**Tasks**:
- Update README with setup instructions
- Create deployment guide
- Document environment variables
- Create user guide (if needed)

#### 15.3 Final Checks
**Tasks**:
- Run linter and fix issues
- Format all code
- Test all features one final time
- Check all translations
- Verify responsive design on all breakpoints
- Test error handling
- Verify loading states

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
Mobile:     0px - 639px   (base styles)
Tablet:     640px - 1023px (sm: 640px, md: 768px)
Desktop:    1024px+        (lg: 1024px, xl: 1280px, 2xl: 1536px)
```

## 🌐 Language Support

### Supported Languages
- English (en) - Default
- Vietnamese (vi)

### Translation Files Structure
```
src/shared/locales/
├── en/
│   ├── common.json
│   ├── auth.json
│   ├── chat.json
│   ├── pages.json
│   ├── automation.json
│   ├── settings.json
│   └── errors.json
└── vi/
    └── [same structure]
```

### Adding New Language
1. Create new locale folder (e.g., `fr/`)
2. Copy all JSON files from `en/`
3. Translate all strings
4. Update locale switcher component
5. Add locale to i18n configuration

---

## 🛠️ Development Guidelines

### Component Structure
```tsx
// Component file structure
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useResponsive } from '@/shared/hooks/useResponsive';
import { cn } from '@/shared/lib/utils';

interface ComponentProps {
  // Props with TypeScript
}

export function Component({ ...props }: ComponentProps) {
  const intl = useIntl();
  const { isMobile, isTablet } = useResponsive();
  
  return (
    <div className={cn(
      "base-classes",
      isMobile && "mobile-classes",
      isTablet && "tablet-classes",
      "desktop-classes"
    )}>
      {intl.formatMessage({ id: 'common.button.submit' })}
    </div>
  );
}
```

### Responsive Pattern
```tsx
// Always use mobile-first approach
<div className="
  flex flex-col          // Mobile: column
  md:flex-row           // Tablet+: row
  p-4                   // Mobile: padding 4
  md:p-6                // Tablet+: padding 6
  lg:p-8                // Desktop: padding 8
">
```

### Translation Pattern
```tsx
// In component
const { formatMessage } = useIntl();

// Usage
formatMessage({ id: 'common.button.save' })
formatMessage({ id: 'common.error.required' }, { field: 'Email' })
```

---

## 📦 File Structure Final

```
src/
├── app/
│   ├── App.tsx
│   ├── main.tsx
│   ├── routes.tsx
│   └── providers/
│       ├── QueryProvider.tsx
│       ├── RouterProvider.tsx
│       ├── ThemeProvider.tsx
│       └── IntlProvider.tsx
│
├── pages/
│   ├── auth/
│   ├── chat/
│   ├── pages/
│   ├── automation/
│   ├── settings/
│   └── home/
│
├── shared/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── layout/          # Navbar, Sidebar, Footer
│   │   ├── forms/           # Form components
│   │   ├── system/          # ErrorBoundary, Loading, etc.
│   │   └── feedback/        # Toast, notifications
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useWebSocket.ts
│   │   ├── useResponsive.ts
│   │   └── useTranslation.ts
│   ├── lib/
│   │   ├── axios.ts
│   │   ├── websocket.ts
│   │   ├── i18n.ts
│   │   └── utils.ts
│   ├── locales/
│   │   ├── en/
│   │   └── vi/
│   ├── store/
│   │   ├── userStore.ts
│   │   ├── pageStore.ts
│   │   ├── chatStore.ts
│   │   └── uiStore.ts
│   ├── types/
│   └── utils/
│
└── assets/
```

---

## ✅ Checklist by Phase

### Phase 1: Foundation ✓
- [ ] Install all dependencies
- [ ] Configure Tailwind responsive breakpoints
- [ ] Set up React Intl
- [ ] Set up React Query
- [ ] Set up Axios

### Phase 2: Infrastructure ✓
- [ ] Theme Provider
- [ ] Intl Provider
- [ ] Zustand stores
- [ ] Layout components (responsive)
- [ ] Responsive utilities

### Phase 3: UI Components ✓
- [ ] Install shadcn components
- [ ] Make components responsive
- [ ] System components

### Phase 4: Translations ✓
- [ ] Create locale files
- [ ] Add translation keys
- [ ] Language switcher
- [ ] Translation hooks

### Phase 5-9: Feature Modules ✓
- [ ] Authentication module
- [ ] Pages management module
- [ ] Chat module (with responsive layout)
- [ ] Automation module
- [ ] Settings module

### Phase 10-11: Advanced Features ✓
- [ ] Form components
- [ ] WebSocket integration

### Phase 12-15: Polish & Testing ✓
- [ ] Responsive design polish
- [ ] Performance optimization
- [ ] Testing
- [ ] Documentation

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

---

## 📝 Notes

1. **Mobile-First**: Always design for mobile first, then enhance for larger screens
2. **Touch Targets**: Ensure all interactive elements are at least 44x44px on mobile
3. **Performance**: Use lazy loading, code splitting, and virtual scrolling for large lists
4. **Accessibility**: Always include ARIA labels, keyboard navigation, and semantic HTML
5. **Testing**: Test on real devices when possible, not just browser dev tools
6. **Translations**: Never hardcode strings, always use translation keys
7. **Responsive Images**: Use responsive image techniques (srcset, sizes)

---

## 🎯 Success Criteria

- ✅ All pages work seamlessly on mobile, tablet, and desktop
- ✅ All UI text is translatable (EN/VI)
- ✅ Smooth user experience with proper loading states
- ✅ Real-time updates via WebSocket
- ✅ Fast page loads and interactions
- ✅ Accessible to all users
- ✅ Production-ready code quality

---

**Last Updated**: [Current Date]
**Version**: 1.0.0

