# Admin Panel & Role-Based Access Control

## Overview

A comprehensive admin panel has been implemented at `/admin` with full role-based access control (RBAC) for managing products, users, and analytics.

## User Roles

### 1. USER (Default)
- Browse and search products
- Add items to cart
- Place orders
- Write product reviews
- View order history

### 2. MANAGER
- All USER permissions
- **Add new products** (POST /api/products)
- **Edit products** (PATCH /api/products)
- **Delete products** (DELETE /api/products)
- Manage product inventory

### 3. ADMIN
- All MANAGER permissions
- **View all users** (GET /api/admin/users)
- **Assign user roles** (PATCH /api/admin/users)
- **Delete users** (DELETE /api/admin/users)
- **View analytics dashboard** (GET /api/admin/analytics)
- Full system access

## Admin Panel Structure

### Routes
```
/admin                  → Admin Dashboard (Overview, Analytics)
/admin/products         → Product Management
/admin/users           → User Management
```

### API Endpoints

#### User Management (Admin Only)
- `GET /api/admin/users` - List all users with statistics
- `PATCH /api/admin/users` - Update user role
- `DELETE /api/admin/users?userId={id}` - Delete user

#### Product Management (Manager/Admin)
- `GET /api/products` - List all products (public)
- `POST /api/products` - Create new product (requires MANAGER or ADMIN)
- `PATCH /api/products` - Update product (requires MANAGER or ADMIN)
- `DELETE /api/products?id={id}` - Delete product (requires MANAGER or ADMIN)

#### Analytics (Admin Only)
- `GET /api/admin/analytics` - Get dashboard analytics

## Database Schema Changes

### User Model
Added role field with default value:
```prisma
model User {
  // ... existing fields
  role              UserRole  @default(USER)
  // ... rest of fields
  
  @@index([role])
}

enum UserRole {
  USER
  MANAGER
  ADMIN
}
```

## Authentication & Authorization

### JWT Token
The JWT token now includes the user's role:
```typescript
{
  userId: string;
  email: string;
  name: string;
  role: 'USER' | 'MANAGER' | 'ADMIN';
}
```

### Authorization Helpers (lib/auth.ts)
```typescript
requireAuth(request)          // Requires any authenticated user
requireRole(request, roles)   // Requires specific role(s)
requireAdmin(request)         // Requires ADMIN role
requireManager(request)       // Requires MANAGER or ADMIN
requireUser(request)          // Requires USER, MANAGER, or ADMIN
```

## Features

### Admin Dashboard (/admin)
- **Analytics Overview**
  - Total Users count
  - Total Products count
  - Total Orders count
  - Total Revenue
  - Recent Orders list
- **Tab Navigation** to Products and Users sections

### Product Management (/admin/products)
- View all products in a table
- Add new products with full details
- Edit existing products
- Delete products
- Product fields:
  - Name, Description
  - Price, Original Price
  - Category, Subcategory
  - Image URL
  - Stock Quantity
  - Featured/Sale flags

### User Management (/admin/users)
- View all users with details
- Change user roles (dropdown)
- Delete users
- User information displayed:
  - Name, Email
  - Current Role
  - Verification Status
  - Order count
  - Join date
- Role permissions reference guide

## Security Features

1. **Role-based access control** on all admin endpoints
2. **JWT verification** for authentication
3. **Automatic redirects** to login for unauthorized access
4. **Protected API routes** with proper error handling
5. **Confirmation dialogs** for destructive actions

## Getting Started

### 1. Create an Admin User
Since users are created with USER role by default, you'll need to manually update a user to ADMIN role in the database:

```sql
-- Using PostgreSQL
UPDATE "User" SET role = 'ADMIN' WHERE email = 'your-email@example.com';
```

Or use Prisma Studio:
```bash
npx prisma studio
```

### 2. Login as Admin
1. Navigate to `/login`
2. Login with admin credentials
3. Access `/admin` dashboard

### 3. Assign Roles
- Go to `/admin/users`
- Use the dropdown to change user roles
- Roles take effect immediately

## Database Helper Functions

New functions added to `lib/db.ts`:

### User Management
- `getAllUsers()` - Get all users with order/review counts
- `updateUserRole(userId, role)` - Update user role
- `deleteUser(userId)` - Delete user

### Product Management
- `createProduct(data)` - Create new product
- `updateProduct(productId, data)` - Update product
- `deleteProduct(productId)` - Delete product

### Analytics
- `getAnalytics()` - Get dashboard statistics

## UI Components

All admin pages use:
- **Tailwind CSS** for styling
- **Responsive design** for mobile/desktop
- **Loading states** with spinners
- **Error handling** with user-friendly messages
- **Modal dialogs** for forms
- **Confirmation prompts** for destructive actions

## Testing the Implementation

### Test User Role
1. Login as regular user
2. Try to access `/admin` → Should see error or redirect
3. Try to create product → API should return 403 Forbidden

### Test Manager Role
1. Set user role to MANAGER
2. Access `/admin/products` → Should work
3. Add/edit/delete products → Should work
4. Try to access `/admin/users` → Should see 403 Forbidden

### Test Admin Role
1. Set user role to ADMIN
2. Access all admin routes → Should work
3. View analytics dashboard → Should work
4. Manage users and assign roles → Should work

## Error Handling

All API routes return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (insufficient permissions)
- `500` - Internal Server Error

## Next Steps

Optional enhancements:
1. Add order management for admins
2. Implement product image upload
3. Add bulk actions for products/users
4. Create audit logs for role changes
5. Add email notifications for role changes
6. Implement advanced analytics with charts
7. Add search and filter functionality
8. Create export functionality for data

## File Structure
```
app/
├── admin/
│   ├── page.tsx              # Dashboard overview
│   ├── products/
│   │   └── page.tsx         # Product management
│   └── users/
│       └── page.tsx         # User management
├── api/
│   ├── admin/
│   │   ├── analytics/
│   │   │   └── route.ts     # Analytics API
│   │   └── users/
│   │       └── route.ts     # User management API
│   ├── products/
│   │   └── route.ts         # Product API (enhanced)
│   └── auth/
│       └── login/
│           └── route.ts     # Login (updated with role)
lib/
├── auth.ts                   # Authorization helpers
└── db.ts                     # Database functions (enhanced)
prisma/
└── schema.prisma            # Schema with UserRole enum
```

## Support

For issues or questions:
1. Check API endpoint responses for error messages
2. Verify user role in database
3. Check browser console for client-side errors
4. Review server logs for API errors
