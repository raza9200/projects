# Database Setup with Neon and Prisma

This project uses Neon (serverless PostgreSQL) with Prisma ORM for database management.

## Setup Instructions

### 1. Create a Neon Database

1. Go to [Neon Console](https://console.neon.tech)
2. Sign up or log in
3. Click "Create Project"
4. Copy your connection string (it looks like: `postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require`)

### 2. Configure Environment Variables

Update the `.env` file with your Neon database connection string:

```bash
DATABASE_URL="your-neon-connection-string-here"
NEXTAUTH_SECRET="generate-a-random-secret-here"
```

To generate a secure secret:
```bash
openssl rand -base64 32
```

### 3. Push Database Schema

Push the Prisma schema to your Neon database:

```bash
npm run db:push
```

This will create all the tables defined in `prisma/schema.prisma`.

### 4. Seed the Database (Optional)

Populate your database with sample data:

```bash
npm run db:seed
```

This will create:
- A test user (email: `test@vogue.com`, password: `password123`)
- 8 sample products

### 5. View Database (Optional)

Open Prisma Studio to view and edit your database:

```bash
npm run db:studio
```

## Database Schema

### Models

- **User**: Authentication and user profiles
- **Product**: Product catalog
- **Order**: Customer orders
- **OrderItem**: Individual items in orders
- **Review**: Product reviews

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/verify-email` - Verify email with code
- `POST /api/auth/forgot-password` - Request password reset

### Products
- `GET /api/products` - Get all products (supports filters)
- `GET /api/products/[id]` - Get single product

### Orders
- `POST /api/orders` - Create new order (requires authentication)

## Environment Variables

Required:
- `DATABASE_URL` - Your Neon PostgreSQL connection string
- `NEXTAUTH_SECRET` - Secret for JWT token signing

Optional:
- `EMAIL_SERVER` - SMTP server for sending emails
- `EMAIL_FROM` - Email sender address

## Development Workflow

1. Make changes to `prisma/schema.prisma`
2. Run `npm run db:push` to update database
3. Prisma Client is automatically generated
4. Use the database utilities in `lib/db.ts`

## Troubleshooting

### Connection Issues
- Ensure your Neon database connection string is correct
- Check that your IP is allowed (Neon allows all IPs by default)
- Verify SSL mode is set to `require`

### Migration Errors
- If you get schema conflicts, you may need to reset the database
- In Neon console, you can create a new branch for testing

## Production Deployment

1. Add `DATABASE_URL` to your production environment variables
2. Run `npm run db:push` in production (or use Prisma Migrate)
3. Optionally seed the database with `npm run db:seed`
