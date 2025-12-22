import bcrypt from 'bcryptjs';
import prisma from './prisma';

// Auth utilities
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export async function createUser(email: string, password: string, name?: string) {
  const hashedPassword = await hashPassword(password);
  
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      verificationToken: generateVerificationToken(),
    },
  });

  return user;
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  });
}

export async function verifyUserEmail(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      emailVerified: true,
      verificationToken: null,
    },
  });
}

export async function createPasswordResetToken(email: string) {
  const resetToken = generateVerificationToken();
  const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

  await prisma.user.update({
    where: { email },
    data: {
      resetToken,
      resetTokenExpiry,
    },
  });

  return resetToken;
}

export async function resetPassword(resetToken: string, newPassword: string) {
  const user = await prisma.user.findFirst({
    where: {
      resetToken,
      resetTokenExpiry: {
        gt: new Date(),
      },
    },
  });

  if (!user) {
    throw new Error('Invalid or expired reset token');
  }

  const hashedPassword = await hashPassword(newPassword);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null,
    },
  });

  return user;
}

// Product utilities
export async function getProducts(filters?: {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  sale?: boolean;
}) {
  const where: any = {};

  if (filters?.category) {
    where.category = filters.category;
  }

  if (filters?.search) {
    where.OR = [
      { name: { contains: filters.search, mode: 'insensitive' } },
      { description: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
    where.price = {};
    if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
    if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
  }

  if (filters?.featured !== undefined) {
    where.featured = filters.featured;
  }

  if (filters?.sale !== undefined) {
    where.sale = filters.sale;
  }

  return prisma.product.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      reviews: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });
}

export async function createProduct(data: {
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[];
  stockQuantity?: number;
  sizes?: string[];
  colors?: string[];
  material?: string;
  tags?: string[];
  featured?: boolean;
  sale?: boolean;
}) {
  return prisma.product.create({
    data: {
      ...data,
      inStock: (data.stockQuantity ?? 0) > 0,
    },
  });
}

export async function updateProductStock(productId: string, quantity: number) {
  return prisma.product.update({
    where: { id: productId },
    data: {
      stockQuantity: { decrement: quantity },
      inStock: quantity > 0,
    },
  });
}

// Order utilities
export async function createOrder(data: {
  userId: string;
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
    size: string;
    color: string;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: any;
  billingAddress: any;
  paymentMethod: string;
}) {
  return prisma.order.create({
    data: {
      userId: data.userId,
      subtotal: data.subtotal,
      shipping: data.shipping,
      tax: data.tax,
      total: data.total,
      shippingAddress: data.shippingAddress,
      billingAddress: data.billingAddress,
      paymentMethod: data.paymentMethod,
      items: {
        create: data.items,
      },
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });
}

export async function getUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

// Helper functions
function generateVerificationToken(): string {
  // Generate 6-digit code
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// User management utilities (Admin)
export async function getAllUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      emailVerified: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          orders: true,
          reviews: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function updateUserRole(userId: string, role: 'USER' | 'MANAGER' | 'ADMIN') {
  return prisma.user.update({
    where: { id: userId },
    data: { role },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      emailVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function deleteUser(userId: string) {
  return prisma.user.delete({
    where: { id: userId },
  });
}

// Product management utilities (Manager/Admin)
export async function updateProduct(
  productId: string,
  data: {
    name?: string;
    description?: string;
    price?: number;
    originalPrice?: number;
    category?: string;
    subcategory?: string;
    image?: string;
    images?: string[];
    stockQuantity?: number;
    sizes?: string[];
    colors?: string[];
    material?: string;
    tags?: string[];
    featured?: boolean;
    sale?: boolean;
  }
) {
  return prisma.product.update({
    where: { id: productId },
    data: {
      ...data,
      inStock: data.stockQuantity !== undefined ? data.stockQuantity > 0 : undefined,
    },
  });
}

export async function deleteProduct(productId: string) {
  return prisma.product.delete({
    where: { id: productId },
  });
}

// Analytics utilities (Admin)
export async function getAnalytics() {
  const [totalUsers, totalProducts, totalOrders, recentOrders] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
      },
    }),
  ]);

  const totalRevenue = await prisma.order.aggregate({
    _sum: {
      total: true,
    },
  });

  return {
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    recentOrders,
  };
}
