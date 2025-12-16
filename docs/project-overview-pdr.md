# CRM English Center - Project Overview & Product Development Requirements

**Project Name:** CRM English Center Frontend
**Created:** 2025-12-10
**Status:** Foundation Complete (Phase 07/07)
**Scope:** Codebase Setup Only (No Feature Implementation)

---

## Project Vision

Build a comprehensive CRM system for managing English education center operations including lead management, student enrollment, course scheduling, attendance tracking, and payment processing.

**Frontend Scope:** Provide production-grade UI foundation with:
- Type-safe React components
- Secure authentication architecture
- Reusable component library
- API integration framework
- Responsive design system

---

## Business Objectives

1. **Lead Management** - Track prospective students from inquiry → enrollment
2. **Student Management** - Manage active student profiles, courses, progress
3. **Course Administration** - Organize courses, classes, schedules
4. **Attendance & Reporting** - Track attendance, generate performance reports
5. **Payment Processing** - Record and manage student payments
6. **User & Permission Management** - Multi-role access control

---

## Technical Requirements

### Non-Functional Requirements (MET)

| Requirement | Status | Details |
|------------|--------|---------|
| TypeScript Strict Mode | ✅ Complete | noUnusedLocals, noUnusedParameters enabled |
| Build Performance | ✅ Complete | Vite 5 with HMR, <3s rebuild |
| Bundle Size | ✅ Complete | 699KB gzip (acceptable for foundation) |
| Code Standards | ✅ Complete | ESLint + Prettier, max 200 lines/file |
| Type Safety | ✅ Complete | 100% typed, no implicit any |
| Component Library | ✅ Complete | 18 reusable components |
| State Management | ✅ Complete | Redux + RTK Query setup |
| Form Handling | ✅ Complete | React Hook Form + Zod validation |
| Responsive Design | ✅ Complete | Tailwind breakpoints + responsive hooks |
| Internationalization | ✅ Complete | Vietnamese locale (vi-VN) |

### Functional Requirements (FOUNDATION ONLY)

| Feature | Status | Notes |
|---------|--------|-------|
| Authentication UI | ✅ Layout | No login form implementation yet |
| Dashboard Layout | ✅ Layout | Placeholder only |
| CRUD Operations | ✅ Pattern | DataTable + form components ready |
| API Integration | ✅ Framework | RTK Query setup, no endpoints |
| Permission System | ✅ Framework | Config + PermissionGuard ready |
| Data Export | ✅ Utilities | Excel/PDF functions implemented |
| Form Validation | ✅ Framework | Zod schema pattern ready |

---

## Feature Scope - Current (Foundation)

### What's Implemented
1. **Project Structure** - Organized src/ with clear separation of concerns
2. **Build Configuration** - Vite + TypeScript + ESLint + Prettier
3. **Component Library** - 18 reusable components (form, table, layout, common)
4. **State Management** - Redux store with auth slice + RTK Query base
5. **Routing** - React Router with protected MainLayout + lazy loading
6. **API Framework** - RTK Query base with token refresh middleware
7. **Type Definitions** - Complete TypeScript types + validation schemas
8. **Utilities** - Format, storage, export, DOM helpers
9. **Hooks** - useAuth, usePermission, useResponsive
10. **Styling** - Tailwind + Ant Design configured

### What's NOT Implemented
- Feature modules (leads, students, courses, etc.)
- API endpoint definitions
- Login form implementation
- Database integration
- Business logic
- Page components
- Reports & analytics
- Advanced filtering
- Batch operations

---

## Architecture Decisions

### 1. State Management: Redux Toolkit + RTK Query
**Decision:** Dual-layer approach
**Why:** Redux for user state (auth), RTK Query for data (auto-caching)
**Trade-off:** Slightly more boilerplate but cleaner separation

### 2. Form Library: React Hook Form + Zod
**Decision:** Schema-first validation
**Why:** Type-safe, composable, framework-agnostic
**Alternative Considered:** Formik (heavier, less type-safe)

### 3. UI Library: Ant Design + Tailwind
**Decision:** Ant Design for complex components, Tailwind for utility styling
**Why:** Powerful ProTable, Form, Modal + customizable utilities
**Configuration:** Preflight disabled to prevent conflicts

### 4. Build Tool: Vite
**Decision:** Vite 5 instead of Webpack/CRA
**Why:** Fast HMR (<3s), minimal config, modern ES modules
**Dev Server:** Port 3000 with /api proxy

### 5. Authentication Strategy
**Decision:** JWT tokens (access + refresh), localStorage storage
**Why:** Stateless backend, automatic refresh on 401
**Trade-off:** localStorage less secure than httpOnly cookies
**Note:** Production should migrate to httpOnly cookies

### 6. Internationalization: Vietnamese Default
**Decision:** Hard-coded Vietnamese UI + vi-VN locale
**Why:** Project requirement for Vietnamese center
**Future:** Can add i18n library if multi-language needed

### 7. Component Constraint: <200 Lines per File
**Decision:** Enforce via development process
**Why:** Improves readability, forces modular design
**Enforcement:** Manual code review + ESLint max-lines rule

---

## Deployment Architecture

### Development
```
npm run dev
- Vite dev server on port 3000
- Hot module replacement
- Proxy API calls to localhost:8000
```

### Production
```
npm run build && npm run preview
- TypeScript compilation (strict mode)
- Vite optimized bundle to dist/
- 699KB gzip bundle
- Ready for static hosting
```

### Hosting Options
1. **CDN + Static Hosting** (Vercel, Netlify, Cloudflare)
   - Recommended for SPA
   - Global edge caching
   - Auto-deployments from git

2. **Docker Container**
   - Containerize dist/ + nginx
   - For Kubernetes deployment

3. **Traditional Server**
   - Copy dist/ to nginx/apache
   - Configure SPA routing

---

## Success Criteria

### Phase 07 Completion (Verified ✅)

1. ✅ `npm install` completes without errors
2. ✅ `npm run dev` starts server on port 3000
3. ✅ `npm run build` produces optimized dist/
4. ✅ `npm run lint` passes with zero errors
5. ✅ TypeScript strict mode: zero errors
6. ✅ All routes render placeholder components
7. ✅ Redux DevTools show store structure
8. ✅ 50+ files created across 7 phases

### Quality Metrics

| Metric | Target | Actual |
|--------|--------|--------|
| TypeScript Errors | 0 | ✅ 0 |
| ESLint Warnings | 0 | ✅ 0 |
| Bundle Size | <1MB | ✅ 699KB |
| Build Time | <5s | ✅ 2s |
| Dependencies | <50 | ✅ 28 prod |
| Code Coverage | N/A | N/A (foundation) |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Ant Design + Tailwind conflicts | Low | Medium | Preflight disabled, tested |
| TypeScript strict mode issues | Low | Low | Phase 07 resolved all |
| Token refresh race conditions | Medium | High | Use RTK Query queue mechanism |
| localStorage security | High | Medium | Document trade-off, migrate to httpOnly in prod |
| Breaking API changes | Medium | High | Version API endpoints, maintain backward compat |
| Large bundle size | Low | Medium | Lazy load routes, monitor with `npm run build` |

---

## Data Model Overview

### Entity Relationships
```
User (1) ──┬──> (M) Permission
           ├──> (M) Branch
           └──> (1) Role

Lead ──> (1) Student (on conversion)

Student (M) ──> (M) Class ──┬──> Course
                           └──> (1) Branch

Enrollment (Student + Class) ──> Attendance

Payment <── Student
```

### Core Entities
1. **User** - System users with roles
2. **Lead** - Prospective students
3. **Student** - Enrolled learners
4. **Course** - Course definition
5. **Class** - Course instance
6. **Enrollment** - Student-Class mapping
7. **Attendance** - Attendance records
8. **Payment** - Payment transactions
9. **Branch** - Organization branch
10. **Role** - User role & permissions

---

## API Endpoints (Expected)

### Auth
```
POST   /auth/login              → { user, accessToken, refreshToken }
POST   /auth/refresh            → { accessToken, refreshToken }
POST   /auth/logout             → { success }
```

### Users & Roles
```
GET    /users                   → User[]
GET    /users/:id               → User
POST   /users                   → User (create)
PUT    /users/:id               → User (update)
DELETE /users/:id               → void

GET    /roles                   → Role[]
GET    /roles/:id               → Role
POST   /roles                   → Role
PUT    /roles/:id               → Role
DELETE /roles/:id               → void
```

### Leads
```
GET    /leads                   → Lead[]
GET    /leads/:id               → Lead
POST   /leads                   → Lead
PUT    /leads/:id               → Lead
DELETE /leads/:id               → void
PUT    /leads/:id/convert       → Student (convert to student)
```

### Students, Courses, Classes, etc.
```
Similar CRUD patterns for each entity
```

---

## Configuration & Environment

### Environment Variables
```env
# Required
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=CRM English Center
VITE_TINYMCE_API_KEY=your-tinymce-key

# Optional
VITE_LOG_LEVEL=info
VITE_ENABLE_REDUX_DEVTOOLS=true
```

### Package Scripts
```bash
npm run dev           # Development server
npm run build         # Production build
npm run preview       # Preview production build
npm run lint          # Check lint errors
npm run lint:fix      # Auto-fix lint
npm run format        # Format with prettier
```

---

## Development Workflow

### Phase-Based Approach
1. **Phase 01-07** (Complete) - Foundation setup
2. **Phase 08+** (Next) - Feature modules one by one

### Feature Addition Template
```typescript
// 1. Define types
src/features/moduleName/types.ts

// 2. Create API slice
src/features/moduleName/api.ts

// 3. Create Redux slice (if needed)
src/features/moduleName/slice.ts

// 4. Create components
src/features/moduleName/components/

// 5. Add routes
Update config/routes.tsx

// 6. Add menu items
Update config/menu.tsx

// 7. Add permissions
Update config/permissions.ts
```

---

## Documentation Structure

```
./docs/
├── project-overview-pdr.md      ← This file
├── codebase-summary.md           ← Technical overview
├── code-standards.md             ← Coding rules & patterns
├── system-architecture.md        ← Architecture diagrams
├── design-guidelines.md          (Future)
├── deployment-guide.md           (Future)
└── project-roadmap.md            (Existing)
```

---

## Quality Assurance Checklist

### Code Quality
- [ ] TypeScript strict mode: zero errors
- [ ] ESLint: zero warnings
- [ ] Prettier: consistent formatting
- [ ] Files under 200 lines
- [ ] Components are testable

### Performance
- [ ] Bundle size < 1MB
- [ ] First contentful paint < 2s
- [ ] Time to interactive < 4s
- [ ] No console errors/warnings
- [ ] Lighthouse score > 90

### Security
- [ ] No secrets in code
- [ ] XSS prevention (sanitize HTML)
- [ ] CSRF tokens on mutations (backend)
- [ ] CORS properly configured
- [ ] Rate limiting configured

### Accessibility
- [ ] Semantic HTML
- [ ] ARIA labels where needed
- [ ] Keyboard navigation support
- [ ] Color contrast ratios met
- [ ] Screen reader tested

### Responsiveness
- [ ] Mobile (320px) - responsive
- [ ] Tablet (768px) - optimized
- [ ] Desktop (1024px+) - full layout
- [ ] Touch-friendly buttons (48px min)
- [ ] No horizontal scroll

---

## Maintenance & Support

### Regular Tasks
- Update dependencies monthly
- Review security advisories
- Monitor bundle size
- Check error tracking (Sentry)
- Performance audits quarterly

### Troubleshooting Guide
1. **Blank page** - Check console errors, Redux DevTools state
2. **API 401** - Token expired, refresh failed, check /login
3. **Component errors** - Check ErrorBoundary, console stack trace
4. **Styling issues** - Check Tailwind config, AntD token system
5. **Build fails** - Check TypeScript errors, ESLint warnings

---

## Team Guidelines

### Code Review Checklist
- [ ] Follows code standards
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Files under 200 lines
- [ ] Props/types defined
- [ ] Error handling implemented
- [ ] Tests written (if applicable)

### Git Workflow
```bash
git checkout -b feature/user-management
# Work on feature
git commit -m "feat: add user management module"
git push origin feature/user-management
# Create PR, code review, merge
```

---

## Roadmap

### Completed (Phase 07)
- [x] Project structure established
- [x] Dependencies installed & configured
- [x] Component library built (18 components)
- [x] State management setup (Redux + RTK Query)
- [x] Routing & navigation configured
- [x] Type system configured (strict mode)
- [x] Build & dev tooling configured

### Next (Phase 08 onwards)
- [ ] Feature modules (leads, students, courses)
- [ ] Login form implementation
- [ ] List & detail page templates
- [ ] Form components for CRUD
- [ ] Export/import functionality
- [ ] Reports & analytics
- [ ] Testing setup & tests
- [ ] Performance optimization
- [ ] E2E test coverage

---

## References & Resources

### Documentation
- [React 18 Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)
- [Ant Design](https://ant.design)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

### Implementation Plans
- [Phase 01-07 Plans](../plans/251210-1054-crm-frontend-codebase-setup/)
- [Original Specification](../plans/251210-codebase.md)

---

## Sign-Off

**Status:** Foundation Setup Complete - Ready for Feature Development
**Approved:** 2025-12-10
**Next Review:** After Phase 08 completion

**Key Stakeholders:**
- Frontend Lead
- Backend Lead
- Product Manager
- QA Lead

---

## Appendix: Decision Log

### Why Not CRA (Create React App)?
- CRA comes with ejecting cost
- Vite is faster for development
- Better for modern SPA patterns

### Why Not Next.js?
- Project doesn't need SSR
- CRM is mostly client-side
- Added complexity not needed

### Why localStorage for Tokens?
- Easier to implement initially
- XSS vulnerability if script injected
- Trade-off accepted for foundation
- Production plan: migrate to httpOnly cookies

### Why Not Mobx?
- Redux more predictable
- Better community support
- RTK Query simpler than alternatives
- Team familiarity

### Why Ant Design 5?
- Pro components valuable for admin UI
- Strong component library
- Good TypeScript support
- Enterprise-ready

---

**Document Version:** 1.0
**Last Updated:** 2025-12-10
**Maintainer:** Frontend Team
