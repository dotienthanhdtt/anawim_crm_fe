# CRM English Center - Frontend

Production-grade React + TypeScript + Vite frontend for managing English education center operations (leads, students, courses, payments).

**Status:** Foundation Complete ✅ | Ready for Feature Development | 41 Source Files | 699KB Bundle

---

## Quick Start

### Prerequisites
- Node.js 16+
- npm 8+

### Setup
```bash
# Clone repository
git clone <repo-url>
cd fe-crm

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Configure environment
# Edit .env with your API URL and settings
```

### Development
```bash
npm run dev              # Start on http://localhost:3000
npm run lint            # Check for errors
npm run format          # Format code with Prettier
```

### Production
```bash
npm run build           # Create dist/ bundle
npm run preview         # Test production build locally
```

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | React | 18.3.1 |
| **Language** | TypeScript | 5.4.5 |
| **Build** | Vite | 5.3.1 |
| **UI Library** | Ant Design | 5.18.3 |
| **Styling** | Tailwind CSS | 3.4.4 |
| **State** | Redux Toolkit | 2.2.5 |
| **Data Fetching** | RTK Query | Built-in |
| **Forms** | React Hook Form | 7.52.0 |
| **Validation** | Zod | 3.23.8 |
| **Routing** | React Router | 6.23.1 |
| **Date** | dayjs | 1.11.11 |

---

## Project Structure

```
src/
├── api/                  # RTK Query base setup
├── assets/styles/        # Global styles + Tailwind
├── components/           # Reusable UI components
│   ├── common/          # Loading, Error, PermissionGuard
│   ├── forms/           # FormInput, FormSelect, etc.
│   ├── layout/          # MainLayout, Sidebar, Header
│   └── tables/          # DataTable, TableActions
├── config/              # Routes, menu, permissions, constants
├── features/            # Feature modules (auth, leads, etc.)
├── hooks/               # useAuth, usePermission, useResponsive
├── lib/                 # Utilities (format, storage, export)
├── store/               # Redux setup + hooks
├── types/               # TypeScript definitions
├── App.tsx              # Router wrapper
└── main.tsx             # Entry point

Configuration files: vite.config.ts, tsconfig.json, tailwind.config.js, etc.
```

---

## Key Features

### Architecture
- **Type-Safe:** TypeScript strict mode, 100% typed
- **State Management:** Redux + RTK Query with automatic caching
- **Authentication:** JWT tokens with auto-refresh on 401
- **Permissions:** Role-based access control with PermissionGuard HOC
- **Forms:** React Hook Form + Zod schema validation
- **Responsive:** Tailwind breakpoints + mobile-first design
- **Internationalization:** Vietnamese locale (vi-VN) default

### Component Library
- **Common:** Loading, ErrorBoundary, PermissionGuard, ConfirmModal, EmptyState
- **Forms:** FormInput, FormSelect, FormDatePicker, FormTextArea, FormRichText, AddressCascader
- **Layout:** MainLayout, AuthLayout, Sidebar, Header, Breadcrumb
- **Tables:** DataTable (ProTable wrapper), TableActions

### Utilities
- **Format:** Currency, date, phone number, relative time formatting
- **Storage:** localStorage wrapper with crm_ prefix
- **Export:** Excel (xlsx) and PDF (jsPDF) export functions
- **Helpers:** cn(), sleep(), isEmpty(), omitEmpty()

### Configuration
- **Routes:** 18 routes (login, dashboard, leads, students, courses, classes, etc.)
- **Menu:** Permission-aware sidebar navigation
- **Permissions:** 40+ permission constants for RBAC
- **Constants:** App name, pagination defaults, date formats

---

## Development Workflow

### Code Standards
- Max 200 lines per file
- TypeScript strict mode required
- ESLint zero-warnings policy
- Prettier formatting enforced
- Path aliases: `@/*` for src imports

### Scripts
```bash
npm run dev          # Dev server + HMR
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint check
npm run lint:fix     # Auto-fix ESLint
npm run format       # Prettier format
```

### Quality Metrics
- TypeScript: Zero errors (strict mode)
- ESLint: Zero warnings
- Bundle: 699KB gzip
- Dependencies: 28 production packages

---

## Environment Configuration

Create `.env` based on `.env.example`:

```env
# Required
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=CRM English Center

# Optional
VITE_TINYMCE_API_KEY=your-tinymce-key
```

---

## API Integration

RTK Query base is configured with:
- Bearer token authentication (from Redux auth state)
- Automatic 401 refresh token retry
- Accept-Language: vi header
- Tag-based cache invalidation
- 10 predefined tag types: User, Role, Branch, Lead, Student, Course, Class, Enrollment, Attendance, Payment

To add API endpoints:
```typescript
// src/features/moduleName/api.ts
export const moduleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getModule: builder.query<Module[], void>({
      query: () => '/module',
      providesTags: ['Module'],
    }),
  }),
});
```

---

## Current Status

### What's Included ✅
- Complete project structure & configuration
- 18 reusable components
- Redux store with auth slice
- RTK Query API framework
- Type-safe development environment
- Build tooling (Vite, TypeScript, ESLint, Prettier)

### What's NOT Included
- Feature implementations (leads, students, courses)
- Login form & authentication endpoints
- API endpoint definitions
- Page components
- Business logic & reports

---

## Documentation

Complete documentation in `./docs/`:
- **project-overview-pdr.md** - Product vision, requirements, decisions
- **codebase-summary.md** - Technical overview & component guide
- **code-standards.md** - Coding rules, patterns, best practices
- **system-architecture.md** - Architecture diagrams & data flows

---

## Common Tasks

### Adding a New Page
```typescript
// 1. Create feature folder
src/features/moduleName/

// 2. Create API slice
src/features/moduleName/api.ts

// 3. Create components
src/features/moduleName/components/

// 4. Add route
// config/routes.tsx

// 5. Add menu item
// config/menu.tsx

// 6. Add permissions
// config/permissions.ts
```

### Creating a Form
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import FormInput from '@/components/forms/FormInput';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export function LoginForm() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });
  // Form JSX here
}
```

### Fetching Data
```typescript
import { useGetUsersQuery } from '@/features/users/api';

export function UsersList() {
  const { data: users, isLoading, error } = useGetUsersQuery();

  if (isLoading) return <Loading />;
  if (error) return <ErrorState />;
  return <div>{/* Render users */}</div>;
}
```

---

## Deployment

### Build for Production
```bash
npm run build        # TypeScript + Vite optimize
npm run preview      # Test locally
```

### Hosting Options
1. **Static Hosting:** Vercel, Netlify, Cloudflare Pages
2. **CDN:** CloudFront, Cloudflare
3. **Docker:** Containerize dist/ + nginx
4. **Traditional:** Copy dist/ to web server

### Production Checklist
- [ ] .env configured with production API URL
- [ ] Build passes: `npm run build`
- [ ] TypeScript strict mode: zero errors
- [ ] ESLint: zero warnings
- [ ] Bundle size acceptable
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Error tracking setup (Sentry)
- [ ] Performance monitoring enabled

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Blank page | Check browser console, Redux DevTools |
| API 401 errors | Check token expiry, login again |
| Build fails | Run `npm install`, check TypeScript |
| Styling issues | Check Tailwind config, AntD token system |
| Component errors | Check ErrorBoundary logs, console stack |

---

## Dependencies

**Production (28 packages):**
- React, React DOM, React Router
- Redux Toolkit, RTK Query, Redux Persist
- React Hook Form, Zod, @hookform/resolvers
- Ant Design, Tailwind CSS, Lucide icons
- dayjs, xlsx, jsPDF, html2canvas, TinyMCE

**Development (15+ packages):**
- TypeScript, Vite, ESLint, Prettier
- PostCSS, Autoprefixer
- React Plugin, TypeScript ESLint

---

## Performance

- **Dev Server:** <3s rebuild with HMR
- **Production Build:** 699KB gzip
- **Time to Interactive:** <4s
- **First Contentful Paint:** <2s

---

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS Safari 12+, Android Chrome 90+

---

## Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Follow code standards (see docs/code-standards.md)
3. Run tests & linting: `npm run lint`
4. Commit with conventional messages
5. Push and create PR

---

## Support & Questions

- **Documentation:** See `./docs/` folder
- **Issues:** GitHub issues or team chat
- **Code Review:** Submit PR for review

---

## License

[Your License Here]

---

**Last Updated:** 2025-12-10
**Maintained By:** Frontend Team
**Next Phase:** Feature module development (Phase 08+)
