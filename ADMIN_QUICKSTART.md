# Admin Panel Quick Start Guide

## 🚀 Getting Started

### Step 1: Database Schema Updated ✅
The database schema has been updated with user roles. The changes have been pushed to your database.

### Step 2: Create Your First Admin User

Run this command to create an admin user:

```bash
npm run create-admin
```

This will prompt you to enter:
- Admin email
- Admin password (minimum 8 characters)
- Admin name (optional)

Example:
```
Enter admin email: admin@example.com
Enter admin password (min 8 chars): Admin123!
Enter admin name (optional): Admin User
```

### Step 3: Login and Access Admin Panel

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to: `http://localhost:3000/login`

3. Login with your admin credentials

4. Access the admin panel: `http://localhost:3000/admin`

## 📋 Admin Panel Features

### Dashboard (`/admin`)
- View analytics overview
- Total users, products, orders, and revenue
- Recent orders list
- Quick navigation to product and user management

### Product Management (`/admin/products`)
**Requirements: MANAGER or ADMIN role**

- View all products in a table
- **Add New Product**: Click "Add Product" button
- **Edit Product**: Click "Edit" on any product
- **Delete Product**: Click "Delete" on any product

Product fields:
- Name, Description
- Price, Original Price
- Category, Subcategory
- Image URL
- Stock Quantity
- Featured/Sale checkboxes

### User Management (`/admin/users`)
**Requirements: ADMIN role only**

- View all users with details
- **Change User Role**: Use dropdown to select USER, MANAGER, or ADMIN
- **Delete User**: Click "Delete" button
- View user statistics (orders, reviews, join date)

## 🔐 Role Permissions

### USER (Default for new signups)
✅ Browse and search products  
✅ Add items to cart  
✅ Place orders  
✅ Write product reviews  
✅ View order history  

### MANAGER
✅ All USER permissions  
✅ **Add new products**  
✅ **Edit products**  
✅ **Delete products**  
✅ Manage inventory  

### ADMIN (Full access)
✅ All MANAGER permissions  
✅ **View all users**  
✅ **Assign user roles**  
✅ **Delete users**  
✅ **View analytics dashboard**  

## 🛠️ Testing Different Roles

### Test as USER
1. Create a new account via `/signup`
2. Login and browse products
3. Try to access `/admin/products` → Should see 403 Forbidden

### Test as MANAGER
1. Login as admin
2. Go to `/admin/users`
3. Create a new user or select existing user
4. Change role to MANAGER
5. Logout and login as that user
6. Can access `/admin/products` but NOT `/admin/users`

### Test as ADMIN
1. Login with admin credentials
2. Full access to all admin routes
3. Can manage both products and users

## 📡 API Endpoints

### Public Endpoints
```
GET  /api/products          # List all products (with filters)
GET  /api/products/[id]     # Get single product
```

### Manager/Admin Only
```
POST   /api/products        # Create product
PATCH  /api/products        # Update product
DELETE /api/products?id=    # Delete product
```

### Admin Only
```
GET    /api/admin/users              # List all users
PATCH  /api/admin/users              # Update user role
DELETE /api/admin/users?userId=      # Delete user
GET    /api/admin/analytics          # Get analytics
```

## 🔧 Manual Database Updates

If you need to manually update roles:

### Using Prisma Studio
```bash
npm run db:studio
```
Then navigate to the User table and edit the `role` field.

### Using SQL (PostgreSQL)
```sql
-- Make a user an admin
UPDATE "User" SET role = 'ADMIN' WHERE email = 'user@example.com';

-- Make a user a manager
UPDATE "User" SET role = 'MANAGER' WHERE email = 'user@example.com';

-- Revert to regular user
UPDATE "User" SET role = 'USER' WHERE email = 'user@example.com';
```

## 🎨 Customization

### Update Role Colors
Edit the `getRoleBadgeColor` function in `/app/admin/users/page.tsx`

### Add More Analytics
Edit `/lib/db.ts` → `getAnalytics()` function
Edit `/app/api/admin/analytics/route.ts`
Edit `/app/admin/page.tsx`

### Modify Permissions
Edit `/lib/auth.ts` → Authorization helper functions

## 🐛 Troubleshooting

### Can't access admin panel
- Verify you're logged in
- Check your user role in the database
- Clear browser cookies and login again

### 403 Forbidden errors
- Verify your role has the required permissions
- Check the API route authorization requirements

### Products not showing
- Check if products exist in database
- Run `npm run db:seed` to add sample products
- Check browser console for errors

## 📚 File Structure

```
app/
├── admin/
│   ├── page.tsx                    # Dashboard
│   ├── products/page.tsx          # Product management
│   └── users/page.tsx             # User management
├── api/
│   ├── admin/
│   │   ├── analytics/route.ts    # Analytics API
│   │   └── users/route.ts        # User management API
│   └── products/route.ts          # Product API (enhanced)
lib/
├── auth.ts                         # Authorization helpers
└── db.ts                           # Database functions
scripts/
└── create-admin.ts                # Admin creation script
```

## 🎯 Next Steps

1. ✅ Create admin user with `npm run create-admin`
2. ✅ Login and test the admin panel
3. ✅ Create some test products
4. ✅ Create additional users with different roles
5. ✅ Test role-based access control

## 📖 Full Documentation

See `ADMIN_PANEL_DOCUMENTATION.md` for complete technical documentation.

---

**Need Help?** Check the console for error messages or review the API responses.
