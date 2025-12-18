# VOGUE E-commerce - Complete Setup Guide

## 🚀 What's Been Added

Your VOGUE e-commerce application now has a complete database backend with:

### ✅ Database & ORM
- **Neon PostgreSQL** - Serverless, scalable database
- **Prisma ORM** - Type-safe database client
- Complete schema with models for:
  - Users (authentication)
  - Products (catalog)
  - Orders & OrderItems
  - Reviews

### ✅ Authentication System
- User registration with email/password
- Login with JWT tokens
- Email verification workflow
- Password reset functionality
- Secure password hashing with bcrypt
- Protected API routes

### ✅ API Routes
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Password reset request
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/orders` - Create order (authenticated)

### ✅ Database Utilities
- Password hashing and verification
- User CRUD operations
- Product catalog management
- Order processing
- Database seeding

---

## 📋 Setup Instructions

### 1. Install Dependencies (Already Done)
```bash
npm install
```

Installed packages:
- `prisma` - Prisma CLI
- `@prisma/client` - Prisma Client
- `bcryptjs` - Password hashing
- `jose` - JWT handling
- `ts-node` - TypeScript execution

### 2. Set Up Neon Database

#### Option A: Create New Neon Database
1. Go to https://console.neon.tech
2. Sign up/login (free tier available)
3. Click "Create Project"
4. Choose a name (e.g., "vogue-db")
5. Select region closest to you
6. Copy the connection string

#### Option B: Use Existing Database
- Use any PostgreSQL database (local or cloud)
- Get the connection string

### 3. Configure Environment Variables

Edit `.env` file and replace with your actual values:

```bash
# Replace with your Neon connection string
DATABASE_URL="postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/neondb?sslmode=require"

# Generate a secure secret with: openssl rand -base64 32
NEXTAUTH_SECRET="your-generated-secret-here"

# App URL (change for production)
NEXTAUTH_URL="http://localhost:3000"
```

**Generate secure secret:**
```bash
openssl rand -base64 32
```

### 4. Push Database Schema

Push the Prisma schema to your database:

```bash
npm run db:push
```

This creates all tables defined in `prisma/schema.prisma`.

### 5. Seed Sample Data

Populate database with sample products and test user:

```bash
npm run db:seed
```

**Test credentials created:**
- Email: `test@vogue.com`
- Password: `password123`
- Email verified: ✅ Yes

**Sample data:**
- 8 fashion products
- Various categories (Tops, Bottoms, Outerwear, Accessories, Footwear)
- Different price ranges
- Stock information

### 6. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000

---

## 🧪 Testing the Authentication

### Test Signup Flow
1. Go to http://localhost:3000/signup
2. Enter:
   - Name: Your Name
   - Email: yourname@example.com
   - Password: testpass123
   - Confirm Password: testpass123
3. Click "Sign up"
4. You'll be redirected to email verification
5. Check terminal logs for verification code
6. Enter the 6-digit code
7. Redirected to login

### Test Login Flow
1. Go to http://localhost:3000/login
2. Enter test credentials:
   - Email: test@vogue.com
   - Password: password123
3. Click "Sign in"
4. You'll be logged in and redirected to home

### Test Password Reset
1. Go to http://localhost:3000/forgot-password
2. Enter your email
3. Check terminal logs for reset token
4. (In production, this would send an email)

---

## 📊 View Your Database

### Option 1: Prisma Studio (Recommended)
```bash
npm run db:studio
```
- Opens at http://localhost:5555
- Visual database browser
- Edit data directly

### Option 2: Neon Console
1. Go to https://console.neon.tech
2. Select your project
3. Click "Tables" to browse data
4. Use SQL Editor for queries

---

## 🔧 Available npm Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio
```

---

## 📁 Project Structure

```
/home/raza/projects/
├── app/
│   ├── (auth)/                 # Auth pages
│   │   ├── login/
│   │   ├── signup/
│   │   ├── verify-email/
│   │   └── forgot-password/
│   ├── api/                    # API routes
│   │   ├── auth/              # Auth endpoints
│   │   ├── products/          # Product endpoints
│   │   └── orders/            # Order endpoints
│   ├── components/            # React components
│   ├── context/               # React context
│   └── ...
├── lib/
│   ├── prisma.ts             # Prisma client instance
│   └── db.ts                 # Database utilities
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Seed script
├── .env                      # Environment variables
└── DATABASE_SETUP.md         # Database documentation
```

---

## 🔐 Security Notes

### What's Secure:
✅ Passwords hashed with bcrypt (12 rounds)
✅ JWT tokens stored in HTTP-only cookies
✅ SQL injection prevented by Prisma
✅ Environment variables for secrets
✅ Email verification before login

### TODO for Production:
⚠️ Add rate limiting
⚠️ Implement email service (SendGrid, Resend, etc.)
⚠️ Add CSRF protection
⚠️ Set up proper error logging
⚠️ Configure CORS properly
⚠️ Add account lockout after failed attempts
⚠️ Implement refresh tokens

---

## 🐛 Troubleshooting

### "Error connecting to database"
- Check `DATABASE_URL` in `.env`
- Ensure Neon project is active
- Verify internet connection
- Check firewall/VPN settings

### "Prisma Client not generated"
```bash
npx prisma generate
```

### "Module not found: @prisma/client"
```bash
npm install @prisma/client
npx prisma generate
```

### Database schema mismatch
```bash
npm run db:push
```

### Reset database (WARNING: Deletes all data)
1. In Neon console, reset database
2. Run `npm run db:push`
3. Run `npm run db:seed`

---

## 📝 Next Steps

### Immediate:
1. ✅ Test signup/login flow
2. ✅ Verify database connection
3. ✅ Check Prisma Studio

### Short-term:
1. Connect frontend shop page to `/api/products`
2. Implement product detail pages
3. Connect checkout to `/api/orders`
4. Add user profile page
5. Implement order history

### Long-term:
1. Add email service integration
2. Implement payment processing (Stripe)
3. Add admin dashboard
4. Implement product search
5. Add product reviews
6. Set up image upload (Cloudinary/S3)

---

## 📚 Documentation Links

- [Prisma Docs](https://www.prisma.io/docs)
- [Neon Docs](https://neon.tech/docs/introduction)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [JWT with Jose](https://github.com/panva/jose)

---

## 💡 Tips

- Always run `npm run db:push` after schema changes
- Use Prisma Studio to debug data issues
- Check terminal logs for verification codes during dev
- Keep `.env` file secure (never commit to git)
- Use meaningful migration names in production

---

## 🎉 You're All Set!

Your VOGUE e-commerce app now has:
- ✅ Complete authentication system
- ✅ Product catalog database
- ✅ Order management
- ✅ Secure API endpoints
- ✅ Type-safe database queries

Start testing and building amazing features! 🚀
