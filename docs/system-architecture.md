# System Architecture

**Last Updated:** 2025-12-10 | **Type:** Foundation & Component Library | **Build Tool:** Vite 5

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    React Application                     │
│  (Port 3000 - Vite Dev Server)                           │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐         ┌──────────────┐             │
│  │  React 18    │         │ TypeScript 5 │             │
│  │  Components  │         │  Type Safety │             │
│  └──────────────┘         └──────────────┘             │
│                                                          │
├─────────────────────────────────────────────────────────┤
│                    Layer 1: UI Layer                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐  ┌──────────────────┐             │
│  │  Ant Design 5    │  │  Tailwind CSS 3  │             │
│  │  Components      │  │  Utilities       │             │
│  │  - Form          │  │  - Layout        │             │
│  │  - Modal         │  │  - Spacing       │             │
│  │  - Table         │  │  - Colors        │             │
│  │  - Menu          │  │  - Typography    │             │
│  └──────────────────┘  └──────────────────┘             │
│                                                          │
│  ┌──────────────────────────────────────────┐            │
│  │     Reusable Component Library            │            │
│  ├──────────────────────────────────────────┤            │
│  │ /components/common  - Loading, Error...   │            │
│  │ /components/forms   - FormInput, Select.. │            │
│  │ /components/layout  - MainLayout, Header  │            │
│  │ /components/tables  - DataTable, Actions  │            │
│  └──────────────────────────────────────────┘            │
│                                                          │
├─────────────────────────────────────────────────────────┤
│              Layer 2: State Management                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────┐            │
│  │      Redux Toolkit Store                  │            │
│  ├──────────────────────────────────────────┤            │
│  │ auth: { user, tokens, isAuthenticated }   │            │
│  │ api:  { RTK Query cache & status }        │            │
│  └──────────────────────────────────────────┘            │
│                                                          │
│  ┌──────────────────────────────────────────┐            │
│  │      Redux Persist (localStorage)         │            │
│  │      Whitelist: ['auth']                  │            │
│  └──────────────────────────────────────────┘            │
│                                                          │
│  ┌──────────────────────────────────────────┐            │
│  │      RTK Query API Cache                  │            │
│  │  - Tag-based invalidation                │            │
│  │  - Automatic cache management            │            │
│  │  - Request deduplication                 │            │
│  └──────────────────────────────────────────┘            │
│                                                          │
├─────────────────────────────────────────────────────────┤
│            Layer 3: Routing & Navigation                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  React Router 6                                          │
│  ├─ /login         → AuthLayout (unprotected)           │
│  ├─ /              → MainLayout (protected)             │
│  │  ├─ /dashboard  → Dashboard                          │
│  │  ├─ /leads      → Leads List                         │
│  │  ├─ /students   → Students List                      │
│  │  ├─ /courses    → Courses List                       │
│  │  ├─ /classes    → Classes List                       │
│  │  ├─ /attendance → Attendance                         │
│  │  ├─ /payments   → Payments                           │
│  │  ├─ /reports/*  → Reports                           │
│  │  └─ /settings/* → Settings                          │
│  └─ *              → Fallback                           │
│                                                          │
├─────────────────────────────────────────────────────────┤
│             Layer 4: Data & API Layer                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  RTK Query - baseApi                                     │
│  ├─ baseQuery: fetchBaseQuery                           │
│  │  └─ baseUrl: VITE_API_URL                            │
│  │                                                       │
│  ├─ Middleware: baseQueryWithReauth                     │
│  │  ├─ Add Bearer token from auth.accessToken          │
│  │  ├─ Add Accept-Language: vi                         │
│  │  └─ Handle 401: Attempt refresh → Logout             │
│  │                                                       │
│  └─ Tag Types:                                           │
│     User, Role, Branch, Lead, Student, Course,          │
│     Class, Enrollment, Attendance, Payment              │
│                                                          │
│  Feature API Endpoints (to be added)                     │
│  └─ /features/*/api.ts                                  │
│                                                          │
├─────────────────────────────────────────────────────────┤
│             Layer 5: Utilities & Helpers                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  /lib                                                    │
│  ├─ utils.ts      - cn(), sleep(), isEmpty()           │
│  ├─ format.ts     - Currency, date, phone             │
│  ├─ storage.ts    - localStorage wrapper               │
│  └─ export.ts     - Excel/PDF export                    │
│                                                          │
│  /hooks                                                  │
│  ├─ useAuth()       - Auth state + logout              │
│  ├─ usePermission() - Permission checking              │
│  └─ useResponsive() - Breakpoint detection             │
│                                                          │
│  /types                                                  │
│  ├─ common.types.ts - Pagination, API response         │
│  ├─ api.types.ts    - Entity types                     │
│  └─ enums.ts        - Status labels & colors           │
│                                                          │
│  /config                                                 │
│  ├─ constants.ts    - APP_NAME, pagination            │
│  ├─ permissions.ts  - 40+ permission strings           │
│  ├─ menu.tsx        - Menu structure                    │
│  └─ routes.tsx      - Route definitions                │
│                                                          │
├─────────────────────────────────────────────────────────┤
│            Layer 6: Backend API Server                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  API Base URL: http://localhost:8000/api/v1             │
│  (configured via VITE_API_URL)                           │
│                                                          │
│  Expected Endpoints (not implemented yet)                │
│  - POST   /auth/login                                    │
│  - POST   /auth/refresh                                  │
│  - GET    /users, /users/:id                            │
│  - POST   /leads, GET /leads                            │
│  - GET    /students, /courses, /classes                │
│  - etc.                                                  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### User Authentication Flow
```
┌──────────┐
│ Login    │ User enters email + password
└────┬─────┘
     │
     ▼
┌─────────────────────────────────┐
│ LoginForm (React Hook Form)      │
│ - Validates with Zod schema     │
│ - Checks email format, password │
└────┬────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│ useLoginMutation()              │ RTK Query mutation
│ POST /auth/login                │
└────┬────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│ baseQueryWithReauth             │
│ - Add Bearer token (if exists)  │
│ - Add Accept-Language: vi       │
└────┬────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│ Backend API                     │
│ /auth/login                     │
└────┬────────────────────────────┘
     │
     ▼ Returns { user, accessToken, refreshToken }
┌─────────────────────────────────┐
│ authSlice.setCredentials()      │
│ - Update Redux auth state       │
│ - Redux Persist saves to LS     │
└────┬────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│ Navigate to /dashboard          │
│ MainLayout renders with user    │
└─────────────────────────────────┘
```

### API Request with Token Refresh
```
┌──────────────┐
│ Component    │ makeRequest()
└────┬─────────┘
     │
     ▼
┌─────────────────────────────────┐
│ RTK Query Hook                  │ useGetUsersQuery()
│ (automatically handles state)    │
└────┬────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│ baseQueryWithReauth             │
│ 1. Get accessToken from Redux   │
│ 2. Add to Authorization header  │
│ 3. Send request                 │
└────┬────────────────────────────┘
     │
     ├─── Success (200-299)
     │    └─> Return data
     │
     ├─── 401 Unauthorized
     │    └─> Attempt Token Refresh
     │        │
     │        ├─ Get refreshToken from Redux
     │        ├─ POST /auth/refresh
     │        │
     │        ├─ Success
     │        │  ├─ authSlice.setCredentials()
     │        │  └─ Retry original request
     │        │
     │        └─ Fail
     │           ├─ authSlice.logout()
     │           ├─ Clear Redux + localStorage
     │           └─ Redirect to /login
     │
     └─── Other Error
          └─> Return error
```

### Permission Check Flow
```
┌──────────────────────┐
│ PermissionGuard      │
│ permission="user.read"
└────┬─────────────────┘
     │
     ▼
┌──────────────────────────────────┐
│ usePermission()                  │
│ - Get user.permissions from Redux│
└────┬─────────────────────────────┘
     │
     ▼
┌──────────────────────────────────┐
│ hasPermission("user.read")       │
│ Check if in permissions array    │
│ or if "*" (admin)                │
└────┬─────────────────────────────┘
     │
     ├─ Permission granted
     │  └─> Render children
     │
     └─ Permission denied
        └─> Render fallback (null)
```

---

## State Management Architecture

### Redux Store Structure
```typescript
RootState = {
  auth: AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
  };
  api: RTKQueryState {
    queries: { ... };
    mutations: { ... };
  };
}
```

### Persistence Strategy
```typescript
// Whitelist: only auth slice persists to localStorage
persistConfig = {
  key: 'crm-root',
  storage: localStorage,
  whitelist: ['auth'],  // Only auth.* is persisted
}

// localStorage key: crm_auth
// On app reload: auth state restored from localStorage
// On logout: localStorage cleared for auth only
```

### RTK Query Cache
```typescript
// Tag-based invalidation example
const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User'],  // This query "provides" User tag
    }),

    createUser: builder.mutation({
      query: (data) => ({
        url: '/users',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],  // After create, "User" tag invalidated
    }),
  }),
})

// When createUser succeeds, getUsers query automatically refetches
```

---

## Authentication Architecture

### Token Management
```
┌─────────────────────────────────────┐
│ Access Token (JWT, ~1 hour)          │
│ - Sent with every request            │
│ - Stored in Redux + localStorage     │
│ - Checked for 401 response           │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ Refresh Token (longer lifetime)      │
│ - Only used for refresh endpoint     │
│ - Stored in Redux + localStorage     │
│ - Sent to /auth/refresh when 401     │
└─────────────────────────────────────┘

Refresh Flow:
1. Request fails with 401
2. Client sends refreshToken to /auth/refresh
3. Backend returns new accessToken
4. setCredentials() updates Redux
5. Original request retried automatically
6. If refresh fails → logout() + redirect /login
```

### Security Notes
- Tokens in localStorage (trade-off: easier, less secure)
- Production should use httpOnly cookies
- Token automatically added to all requests via middleware
- 401 auto-handles refresh before logout
- CORS configured via vite proxy (dev) and backend (prod)

---

## Component Composition Strategy

### Layered Component Architecture
```
┌────────────────────────────────────┐
│ Page Components (route-level)       │
│ - Page logic, fetch data           │
│ - Page state management            │
│ - Compose feature components       │
└────┬───────────────────────────────┘
     │
     ▼
┌────────────────────────────────────┐
│ Feature Components                  │
│ - UserList, UserForm               │
│ - StudentDetail, StudentEdit       │
│ - CourseCatalog, ClassSchedule     │
└────┬───────────────────────────────┘
     │
     ▼
┌────────────────────────────────────┐
│ Composite Components                │
│ - DataTable (with filters)         │
│ - Form (with sections)             │
│ - Modal (with form inside)         │
└────┬───────────────────────────────┘
     │
     ▼
┌────────────────────────────────────┐
│ Reusable Components (/components)   │
│ - FormInput, FormSelect            │
│ - DataTable, TableActions          │
│ - Loading, ErrorBoundary           │
│ - PermissionGuard                  │
└─────────────────────────────────────┘
```

---

## Build & Deployment Architecture

### Development Build
```
npm run dev
├─ Vite dev server on port 3000
├─ Hot Module Replacement (HMR)
├─ No build step needed
├─ Fast refresh on file changes
└─ Proxy to /api localhost:8000
```

### Production Build
```
npm run build
├─ TypeScript compilation (tsc)
│  └─ Strict mode, no errors
├─ Vite bundling & optimization
│  ├─ Code splitting
│  ├─ Tree shaking
│  ├─ Minification
│  └─ Creates dist/
├─ Result: 699KB gzip
└─ Ready to deploy to CDN/static server
```

### Environment Configuration
```
.env                    # Local (git-ignored)
.env.example           # Template for variables

VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=CRM English Center
VITE_TINYMCE_API_KEY=your-key
```

---

## Database (Backend Reference)

Current implementation expects:

### User/Auth Entity
```typescript
User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  role: {
    id: string;
    name: string;
    scopeType: 'GLOBAL' | 'BRANCH';
  };
  permissions: string[];
  branches: Array<{
    id: string;
    name: string;
  }>;
  createdAt: string;
  updatedAt: string;
}
```

### CRM Core Entities
- **Lead** - Prospect information
- **Student** - Enrolled learner
- **Course** - Course definition
- **Class** - Course instance with schedule
- **Enrollment** - Student ↔ Class mapping
- **Attendance** - Attendance records
- **Payment** - Payment transactions
- **Branch** - Organization branch
- **Role** - User role definition

All entities follow pattern:
```typescript
BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
  // ... entity-specific fields
}
```

---

## Performance Considerations

### Code Splitting
```typescript
// Routes lazy-loaded in config/routes.tsx
const PlaceholderPage = lazy(() => import('@/components/common/EmptyState'));

// Suspense boundary with Loading fallback
<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
```

### Optimization Opportunities
1. **Image Optimization** - Use next/image equivalent (Vite plugin)
2. **Bundle Analysis** - `npm run build --analyze`
3. **RTK Query Cache** - Tag-based invalidation prevents over-fetching
4. **Memoization** - useCallback, useMemo for computed values
5. **Virtual Scrolling** - For large tables (ProTable compatible)

---

## Error Handling Architecture

### Levels of Error Handling

1. **Component Level**
   - Try-catch in event handlers
   - React Hook Form error display
   - Controlled component state

2. **RTK Query Level**
   - Automatic error state (isError, error)
   - Retry logic configurable
   - Cache invalidation on mutation

3. **Global Level**
   - ErrorBoundary wraps app (catches render errors)
   - baseQueryWithReauth handles 401
   - unhandledrejection listener for promises

4. **UI Display**
   - Loading states (isLoading)
   - Error messages (error?.message)
   - Fallback UI (ErrorState component)

---

## Testing Architecture (Future)

### Recommended Structure
```
tests/
├── unit/          # Individual functions
│  ├── hooks/
│  ├── lib/
│  └── store/
├── integration/   # Feature flows
│  ├── auth/
│  ├── users/
│  └── leads/
└── e2e/          # Full user journeys
   ├── login.spec.ts
   └── create-lead.spec.ts
```

### Testing Strategy
- Vitest for unit/integration
- React Testing Library for components
- Playwright for E2E
- Mock RTK Query for isolated tests

---

## Scalability & Extensibility

### Adding New Features
1. Create `src/features/moduleName/` folder
2. Add API slice (inject into baseApi)
3. Add Redux slice if needed
4. Create components in `/components/`
5. Add routes in `config/routes.tsx`
6. Add menu items in `config/menu.tsx`
7. Add permissions in `config/permissions.ts`

### Monorepo Potential
Current structure could scale to monorepo:
```
repo/
├── apps/crm-frontend/    (this project)
├── apps/admin-frontend/
├── packages/shared-ui/   (reusable components)
└── packages/api-types/   (shared types)
```

---

## Deployment Checklist

- [ ] Update .env with production API URL
- [ ] Build: `npm run build`
- [ ] Test build: `npm run preview`
- [ ] Check bundle size: `npm run build`
- [ ] Enable GZIP compression on server
- [ ] Set up CDN for static assets
- [ ] Configure CORS on backend
- [ ] Set security headers (CSP, HSTS)
- [ ] Enable HTTPS only
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Monitor performance (WebVitals)
