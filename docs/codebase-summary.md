# CRM Frontend - Codebase Summary

**Last Updated:** 2025-12-10 | **Status:** Foundation Complete | **Total Files:** 41 TS/TSX + 14 Config

---

## Overview

React 18 + TypeScript 5 + Vite 5 frontend for CRM English Center. Foundation-only setup with zero feature implementation. Ready for feature modules to be added following established patterns.

---

## Project Statistics

| Metric | Value |
|--------|-------|
| Total Source Files | 41 |
| Total Configuration Files | 14 |
| TypeScript Files | 41 |
| Bundle Size (Prod) | 699KB |
| Dependencies | 595 packages |
| Node Modules | 404 directories |
| Lines of Code | ~2,100 |

---

## Tech Stack

### Core
- **React 18.3.1** - UI framework
- **TypeScript 5.4.5** - Type-safe language
- **Vite 5.3.1** - Build tool (dev server on port 3000)

### UI & Styling
- **Ant Design 5.18.3** - Component library
- **@ant-design/pro-components 2.7.15** - ProTable, ProForm
- **Tailwind CSS 3.4.4** - Utility CSS
- **@ant-design/icons 5.3.7** - Icon library
- **lucide-react 0.396.0** - Alternative icons

### State Management
- **Redux Toolkit 2.2.5** - State container
- **Redux Persist 6.0.0** - State persistence (localStorage)
- **RTK Query** - API data management & caching

### Forms & Validation
- **React Hook Form 7.52.0** - Form state management
- **@hookform/resolvers 3.6.0** - Validation resolvers
- **Zod 3.23.8** - Schema validation

### Routing
- **React Router 6.23.1** - Client-side routing

### Utilities
- **dayjs 1.11.11** - Date manipulation (Vietnamese locale)
- **@tinymce/tinymce-react 5.1.1** - Rich text editor
- **xlsx 0.18.5** - Excel export
- **jspdf 2.5.1** - PDF generation
- **html2canvas 1.4.1** - HTML to canvas

### Development
- **ESLint 8.57.0** - Code linting (strict rules)
- **Prettier 3.3.2** - Code formatting
- **TypeScript ESLint** - TS-specific linting
- **PostCSS 8.4.38** - CSS processing
- **Autoprefixer 10.4.19** - CSS vendor prefixes

---

## Folder Structure

```
src/
├── api/                  # RTK Query base configuration
│   └── baseApi.ts       # Base URL, auth headers, token refresh
│
├── assets/              # Static assets
│   └── styles/
│       └── global.css   # Tailwind + custom scrollbar + AntD overrides
│
├── components/          # Reusable React components
│   ├── common/          # Generic utilities (5 files)
│   │   ├── Loading.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── PermissionGuard.tsx
│   │   ├── ConfirmModal.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── forms/           # Form field wrappers (6 files)
│   │   ├── FormInput.tsx           # Text/email/password with RHF
│   │   ├── FormSelect.tsx          # Searchable select
│   │   ├── FormDatePicker.tsx      # Date picker with dayjs
│   │   ├── FormTextArea.tsx        # Multi-line text
│   │   ├── FormRichText.tsx        # TinyMCE editor
│   │   └── AddressCascader.tsx     # Province/district/ward
│   │
│   ├── layout/          # Page layouts (5 files)
│   │   ├── MainLayout.tsx          # Sidebar + header + outlet
│   │   ├── AuthLayout.tsx          # Login page wrapper
│   │   ├── Sidebar.tsx             # Menu + navigation
│   │   ├── Header.tsx              # Toggle + user dropdown
│   │   └── Breadcrumb.tsx          # Dynamic breadcrumbs
│   │
│   └── tables/          # Data display (2 files)
│       ├── DataTable.tsx           # ProTable wrapper
│       └── TableActions.tsx        # Edit/delete/view buttons
│
├── config/              # App configuration
│   ├── constants.ts     # APP_NAME, pagination defaults
│   ├── permissions.ts   # 40+ permission constants
│   ├── menu.tsx         # Sidebar menu structure
│   └── routes.tsx       # Route definitions + lazy loading
│
├── features/            # Feature modules
│   └── auth/            # Authentication slice
│       ├── authSlice.ts # Redux reducer (login, logout, refresh)
│       └── authTypes.ts # TypeScript interfaces
│
├── hooks/               # Custom React hooks (3 files)
│   ├── useAuth.ts       # Access auth state + logout
│   ├── usePermission.ts # Permission checking helpers
│   └── useResponsive.ts # Media query hooks
│
├── lib/                 # Utility functions (4 files)
│   ├── utils.ts         # cn(), sleep(), generateId(), isEmpty()
│   ├── format.ts        # Currency, date, phone formatting
│   ├── storage.ts       # localStorage wrapper with prefix
│   └── export.ts        # Excel + PDF export functions
│
├── store/               # Redux setup (3 files)
│   ├── index.ts         # Store + persistor config
│   ├── rootReducer.ts   # Combine reducers
│   └── hooks.ts         # Typed useAppDispatch/useAppSelector
│
├── types/               # TypeScript definitions (3 files)
│   ├── common.types.ts  # Pagination, API response, select option
│   ├── api.types.ts     # BaseEntity, Branch, Role
│   └── enums.ts         # Vietnamese status labels + color maps
│
├── App.tsx              # Router wrapper
├── main.tsx             # Entry point with Redux + Ant ConfigProvider
└── vite-env.d.ts        # Vite env types
```

---

## Architecture Decisions

### 1. State Management
- **Redux Toolkit** for global state (auth only currently)
- **Redux Persist** whitelist auth slice to localStorage only
- **RTK Query** for API calls with automatic caching & invalidation

### 2. API Layer
- Single `baseApi` with `baseQueryWithReauth` middleware
- Automatic Bearer token injection from auth state
- 401 handler attempts token refresh before logout
- Tag-based cache invalidation (User, Role, Branch, Lead, etc.)

### 3. Authentication
- Store accessToken + refreshToken in Redux
- Persist only auth slice to localStorage
- Add auth tokens as Bearer header automatically
- Protected routes via MainLayout redirect to /login

### 4. Component Structure
- Controllers (form components) wrap Ant Design + React Hook Form
- Reusable form inputs, selects, date pickers with validation
- Permission-aware buttons via PermissionGuard HOC
- DataTable = ProTable wrapper with action column

### 5. Type Safety
- TypeScript strict mode enabled
- Path aliases (@/*) configured in tsconfig + vite
- All components have explicit interface definitions
- Error handling via ErrorBoundary + error states

### 6. Styling
- Tailwind CSS for utility classes
- Ant Design token system (colorPrimary, borderRadius, etc.)
- Preflight disabled to avoid conflicts
- Custom scrollbar + AntD overrides in global.css

### 7. Internationalization
- Vietnamese default locale (vi-VN)
- dayjs configured with vi locale
- Ant ConfigProvider uses viVN locale
- Accept-Language header set to 'vi' in API requests

### 8. Code Constraints
- Max 200 lines per file
- kebab-case for files
- PascalCase for components & types
- camelCase for functions & variables

---

## Key Files Overview

### Core Entry Points
| File | Purpose | Key Config |
|------|---------|-----------|
| src/main.tsx | App bootstrap | Redux store, persist, AntD ConfigProvider |
| src/App.tsx | Router setup | BrowserRouter + useRoutes hook |
| src/vite-env.d.ts | Type imports | Vite client types |

### Configuration
| File | Purpose |
|------|---------|
| vite.config.ts | Port 3000, @ alias, /api proxy |
| tsconfig.json | Strict mode, path aliases, target ES2020 |
| tailwind.config.js | Preflight disabled, custom colors |
| .eslintrc.cjs | React hooks, no explicit any, unused vars |
| .prettierrc | Semi, single quotes, 2-space indent |

### API & Store
| File | Purpose |
|------|---------|
| src/api/baseApi.ts | RTK Query base, auth middleware, tag types |
| src/store/index.ts | Store config, persistor, middleware |
| src/store/rootReducer.ts | Combine auth + api reducers |
| src/store/hooks.ts | Typed dispatch/selector hooks |

### Features
| File | Purpose |
|------|---------|
| src/features/auth/authSlice.ts | setCredentials, logout, updateUser |
| src/features/auth/authTypes.ts | User, AuthState, LoginRequest/Response |

### Config
| File | Purpose |
|------|---------|
| src/config/constants.ts | APP_NAME, pagination, date formats |
| src/config/permissions.ts | 40+ permission constants (user, role, lead, etc.) |
| src/config/menu.tsx | Sidebar menu with permission guards |
| src/config/routes.tsx | Route definitions with lazy loading + placeholders |

### Utilities
| File | Purpose |
|------|---------|
| src/lib/utils.ts | cn(), sleep(), isEmpty(), omitEmpty() |
| src/lib/format.ts | formatCurrency, formatDate, formatPhone, etc. |
| src/lib/storage.ts | localStorage wrapper with crm_ prefix |
| src/lib/export.ts | exportToExcel, exportToPdf |

---

## Component Usage Examples

### Form with Validation
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import FormInput from '@/components/forms/FormInput';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 chars'),
});

export function LoginForm() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormInput control={control} name="email" label="Email" />
      <FormInput control={control} name="password" label="Password" type="password" />
      <button type="submit">Login</button>
    </form>
  );
}
```

### Protected Component
```typescript
import PermissionGuard from '@/components/common/PermissionGuard';

export function DeleteButton() {
  return (
    <PermissionGuard permission="user.delete">
      <button>Delete User</button>
    </PermissionGuard>
  );
}
```

### RTK Query Endpoint
```typescript
// Future feature module: src/features/users/userApi.ts
import { baseApi } from '@/api/baseApi';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      providesTags: ['User'],
    }),
    createUser: builder.mutation<User, CreateUserRequest>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const { useGetUsersQuery, useCreateUserMutation } = userApi;
```

---

## Development Workflow

### Setup
```bash
npm install
cp .env.example .env
# Configure VITE_API_URL, VITE_TINYMCE_API_KEY
```

### Development
```bash
npm run dev          # Start on http://localhost:3000
npm run lint         # Check errors
npm run lint:fix     # Auto-fix
npm run format       # Prettier format
```

### Production
```bash
npm run build        # Create dist/
npm run preview      # Test production build locally
```

---

## Current Limitations & Notes

1. **Placeholder Routes** - All routes render EmptyState component
2. **No Feature Implementation** - Ready for modules to be added
3. **Auth Not Integrated** - Login endpoint not configured yet
4. **API Endpoints Not Defined** - baseApi has no endpoints
5. **localStorage Tokens** - Not production secure (trade-off noted)
6. **No Tests** - Testing setup not included

---

## Next Steps for Features

1. Create feature modules in `src/features/` (leads, students, courses, etc.)
2. Inject RTK Query endpoints into baseApi
3. Create list/detail page components
4. Implement forms with proper validation schemas
5. Add API error handling & retry logic
6. Implement export/import functionality
