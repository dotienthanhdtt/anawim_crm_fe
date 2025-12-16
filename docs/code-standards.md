# Code Standards & Codebase Structure

**Last Updated:** 2025-12-10 | **Enforced By:** ESLint + TypeScript Strict Mode

---

## File Organization

### Naming Conventions

| Type | Format | Example |
|------|--------|---------|
| Component Files | PascalCase | `FormInput.tsx`, `MainLayout.tsx` |
| Utility Functions | camelCase | `formatCurrency.ts`, `useAuth.ts` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_PAGE_SIZE`, `STATUS.ACTIVE` |
| Type Files | *.types.ts or *.ts | `authTypes.ts`, `common.types.ts` |
| Hook Files | use*.ts | `useAuth.ts`, `usePermission.ts` |
| Config Files | kebab-case | `.eslintrc.cjs`, `.prettierrc` |

### File Size Constraint
- **Maximum 200 lines per file** (strict limit enforced during setup)
- Split large components into smaller, composable pieces
- One primary export per file (exception: sibling exports in hooks)

---

## TypeScript Configuration

### Strict Mode Enabled
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

### No Implicit Any
- All function parameters must have explicit types
- All return types should be explicit
- Use `any` only with `@ts-ignore` comment

```typescript
// Bad
function format(value) { return value; }

// Good
function format(value: string): string {
  return value.toUpperCase();
}
```

### Type Imports
```typescript
// Use type imports for types only
import type { User, AuthState } from '@/features/auth/authTypes';

// Regular imports for values
import { setCredentials } from '@/features/auth/authSlice';
```

---

## Path Aliases

Configured in `tsconfig.json` and `vite.config.ts`:

```typescript
// Absolute paths (preferred)
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/format';
import type { ApiResponse } from '@/types/common.types';

// Never use relative paths
// ❌ import from '../../lib/format'
// ✅ import from '@/lib/format'
```

---

## Code Organization

### Component Structure
```typescript
// 1. Imports
import React from 'react';
import { Form, Input } from 'antd';
import { Control, Controller } from 'react-hook-form';

// 2. Types/Interfaces (define above component)
interface FormInputProps {
  name: string;
  label: string;
  control: Control<any>;
  required?: boolean;
}

// 3. Component definition
const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  control,
  required = false,
}) => {
  return (
    <Form.Item label={label} required={required}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => <Input {...field} />}
      />
    </Form.Item>
  );
};

// 4. Export
export default FormInput;
```

### Hook Structure
```typescript
import { useAppSelector, useAppDispatch } from '@/store/hooks';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);

  const logout = () => {
    dispatch(logout());
    window.location.href = '/login';
  };

  return { user, isAuthenticated, logout };
};
```

---

## Styling Standards

### Tailwind Usage
```typescript
// Compose classes with cn() utility
import { cn } from '@/lib/utils';

export function Button({ className, ...props }) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-md bg-blue-500 text-white',
        className
      )}
      {...props}
    />
  );
}
```

### Ant Design + Tailwind
- Tailwind preflight is disabled to prevent conflicts
- Use Ant Design components for complex UI (modal, table, form)
- Use Tailwind for utility styling (spacing, flex, grid)
- Theme tokens configured in ConfigProvider

```typescript
// Ant Design overrides in global.css
.ant-layout-sider {
  background: #fff !important;
}

.ant-menu-light {
  border-inline-end: none !important;
}
```

### Style Property Order
1. Layout (display, position, flex, grid)
2. Sizing (width, height, padding, margin)
3. Styling (color, background, border)
4. Typography (font, text)
5. Effects (shadow, opacity, transform)

---

## Redux & RTK Query Standards

### Slice Organization
```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<LoginResponse>) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
    },
  },
});

export const { setCredentials } = authSlice.actions;
export default authSlice.reducer;
```

### RTK Query Pattern
```typescript
// Inject endpoints into baseApi
export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<User[], PaginationParams>({
      query: (params) => ({
        url: '/users',
        params,
      }),
      providesTags: ['User'],
    }),
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
  }),
});
```

### Using Hooks
```typescript
const { data: users, isLoading, error } = useGetUsersQuery(params);
const [deleteUser] = useDeleteUserMutation();

const handleDelete = async (id: string) => {
  try {
    await deleteUser(id).unwrap();
    // Success
  } catch (error) {
    // Handle error
  }
};
```

---

## Form Standards

### React Hook Form + Zod
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      // Submit
    } catch (error) {
      // Handle error
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormInput control={control} name="email" label="Email" error={errors.email} />
      <button type="submit">Login</button>
    </form>
  );
}
```

---

## Component Best Practices

### Props Typing
```typescript
// Always define Props interface
interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return <div className={className}>{children}</div>;
};
```

### Conditional Rendering
```typescript
// Use ternary for simple cases
{isLoading ? <Loading /> : <Content />}

// Use && for boolean checks
{hasPermission && <DeleteButton />}

// Use guards for complex logic
if (!isAuthenticated) {
  return <Navigate to="/login" replace />;
}
```

### useCallback & useMemo
```typescript
// Use when callback depends on dependencies
const handleDelete = useCallback(() => {
  deleteItem(id);
}, [id, deleteItem]);

// Use for expensive calculations
const filteredUsers = useMemo(() => {
  return users.filter(u => u.role === selectedRole);
}, [users, selectedRole]);
```

### Error Handling
```typescript
try {
  const result = await api.call();
} catch (error) {
  if (error instanceof ApiError) {
    // Handle API error
  } else {
    // Handle other errors
  }
}
```

---

## Validation Standards

### Schema-First Validation
```typescript
// Define schema first, use everywhere
const createUserSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^[0-9]{10,11}$/),
});

// Use in forms
const form = useForm({ resolver: zodResolver(createUserSchema) });

// Use in mutations
createUserMutation.mutate(createUserSchema.parse(formData));
```

---

## ESLint Rules

### Enforced Rules
```javascript
'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
'@typescript-eslint/no-explicit-any': 'warn',
'@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
```

### No Warnings Policy
- Fix all ESLint warnings
- Use `npm run lint:fix` to auto-fix
- Use `@ts-ignore` only with explanation comment

---

## Formatting Standards

### Prettier Config
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

### Format on Save
```bash
npm run format  # Format all src files
```

---

## Internationalization (i18n)

### Vietnamese Locale
```typescript
// dayjs
import 'dayjs/locale/vi';
dayjs.locale('vi');

// Ant Design
import viVN from 'antd/locale/vi_VN';
<ConfigProvider locale={viVN}>

// API
headers.set('Accept-Language', 'vi');
```

### Hardcoded Vietnamese
All UI text is in Vietnamese:
```typescript
label: 'Quản lý Lead',
placeholder: 'Chọn Tỉnh/Thành - Quận/Huyện',
okText: 'Xác nhận',
```

---

## Dependency Management

### Adding Dependencies
```bash
npm install package-name          # Production
npm install --save-dev package    # Development
```

### Updating
```bash
npm update                        # Minor/patch updates
npm outdated                      # Check for updates
```

### Peer Dependencies
All versions match spec in `plans/251210-codebase.md`. Keep exact.

---

## Testing (Future)

### Recommended Setup
- **Unit Tests:** Vitest + React Testing Library
- **E2E Tests:** Playwright or Cypress
- **Component Tests:** Storybook
- **Coverage:** Aim for 70%+ on features

---

## Git Conventions

### Commit Messages
```
feat: add user management module
fix: correct token refresh logic
docs: update README
style: format code with prettier
refactor: extract validation logic
test: add user form tests
```

### Branch Naming
```
feature/user-management
fix/token-refresh
docs/api-docs
```

---

## Performance Checklist

- [ ] Components under 200 lines
- [ ] Lazy load route components
- [ ] Use useCallback for event handlers
- [ ] Use useMemo for computed values
- [ ] Optimize bundle with code splitting
- [ ] Monitor bundle size (npm run build)
- [ ] No unnecessary re-renders

---

## Security Checklist

- [ ] Never commit `.env` files
- [ ] Use environment variables for API keys
- [ ] Validate all user input (Zod)
- [ ] Sanitize HTML (TinyMCE config)
- [ ] Use HTTPS in production
- [ ] Implement CORS properly
- [ ] Refresh tokens on 401
- [ ] Clear tokens on logout

---

## Common Patterns

### Loading State
```typescript
const { data, isLoading, error } = useGetDataQuery();

if (isLoading) return <Loading />;
if (error) return <ErrorState error={error} />;
return <DataList data={data} />;
```

### Optimistic Update
```typescript
const [updateItem] = useUpdateItemMutation();

const handleUpdate = async (id: string, data: any) => {
  // Optimistic update
  dispatch(itemSlice.actions.updateItem({ id, ...data }));

  try {
    await updateItem({ id, ...data }).unwrap();
  } catch (error) {
    // Revert on error
    dispatch(itemSlice.actions.revertItem(id));
  }
};
```

### Controlled Input
```typescript
const [value, setValue] = useState('');

<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

---

## Checklist for New Files

- [ ] Use correct naming convention
- [ ] Under 200 lines
- [ ] TypeScript strict mode compliance
- [ ] Explicit function return types
- [ ] Props interface defined
- [ ] No ESLint warnings
- [ ] Path aliases used (@/*)
- [ ] Proper export statement
- [ ] Comments for complex logic
- [ ] Error handling implemented
