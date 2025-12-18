import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create a test user
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'test@vogue.com' },
    update: {},
    create: {
      email: 'test@vogue.com',
      name: 'Test User',
      password: hashedPassword,
      emailVerified: true,
    },
  });

  console.log('Created test user:', user.email);

  // Create products
  const products = [
    {
      name: 'Classic White Shirt',
      description: 'Timeless white shirt crafted from premium cotton. Perfect for any occasion.',
      price: 89,
      originalPrice: 120,
      category: 'Tops',
      subcategory: 'Shirts',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 50,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['White', 'Ivory'],
      material: 'Cotton',
      tags: ['classic', 'essential', 'formal'],
      featured: true,
      sale: true,
      rating: 4.5,
      reviewCount: 128,
    },
    {
      name: 'Slim Fit Chinos',
      description: 'Modern slim fit chinos with a tailored look. Versatile and comfortable.',
      price: 129,
      category: 'Bottoms',
      subcategory: 'Pants',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 40,
      sizes: ['28', '30', '32', '34', '36'],
      colors: ['Navy', 'Khaki', 'Black'],
      material: 'Cotton Blend',
      tags: ['casual', 'slim-fit', 'versatile'],
      featured: false,
      sale: false,
      rating: 4.8,
      reviewCount: 95,
    },
    {
      name: 'Wool Overcoat',
      description: 'Luxurious wool overcoat for the colder months. Elegant and warm.',
      price: 449,
      originalPrice: 599,
      category: 'Outerwear',
      subcategory: 'Coats',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 20,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Charcoal', 'Navy', 'Camel'],
      material: 'Wool',
      tags: ['luxury', 'winter', 'formal'],
      featured: true,
      sale: true,
      rating: 4.9,
      reviewCount: 203,
    },
    {
      name: 'Silk Scarf',
      description: 'Elegant silk scarf with timeless patterns. A perfect accessory.',
      price: 79,
      category: 'Accessories',
      subcategory: 'Scarves',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 60,
      sizes: ['One Size'],
      colors: ['Burgundy', 'Navy', 'Emerald'],
      material: 'Silk',
      tags: ['accessory', 'elegant', 'gift'],
      featured: false,
      sale: false,
      rating: 4.6,
      reviewCount: 64,
    },
    {
      name: 'Leather Ankle Boots',
      description: 'Premium leather ankle boots with modern design. Style meets comfort.',
      price: 289,
      originalPrice: 350,
      category: 'Footwear',
      subcategory: 'Boots',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 0,
      sizes: ['6', '7', '8', '9', '10', '11'],
      colors: ['Black', 'Brown'],
      material: 'Leather',
      tags: ['boots', 'leather', 'fall'],
      featured: false,
      sale: true,
      rating: 4.7,
      reviewCount: 156,
    },
    {
      name: 'Cashmere Sweater',
      description: 'Ultra-soft cashmere sweater. The ultimate in luxury and comfort.',
      price: 219,
      category: 'Tops',
      subcategory: 'Sweaters',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 35,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Gray', 'Black', 'Cream'],
      material: 'Cashmere',
      tags: ['luxury', 'soft', 'winter'],
      featured: true,
      sale: false,
      rating: 4.9,
      reviewCount: 187,
    },
    {
      name: 'Tailored Blazer',
      description: 'Impeccably tailored blazer for a sharp, professional look.',
      price: 389,
      category: 'Outerwear',
      subcategory: 'Blazers',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 25,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Navy', 'Black', 'Gray'],
      material: 'Wool Blend',
      tags: ['formal', 'business', 'tailored'],
      featured: false,
      sale: false,
      rating: 4.8,
      reviewCount: 142,
    },
    {
      name: 'Cotton T-Shirt',
      description: 'Essential cotton t-shirt in premium quality. A wardrobe staple.',
      price: 45,
      category: 'Tops',
      subcategory: 'T-Shirts',
      image: '/bg.jpeg',
      images: ['/bg.jpeg'],
      stockQuantity: 100,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Black', 'Navy', 'Gray'],
      material: 'Cotton',
      tags: ['basic', 'essential', 'casual'],
      featured: false,
      sale: false,
      rating: 4.7,
      reviewCount: 234,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: `product-${product.name.toLowerCase().replace(/\s+/g, '-')}` },
      update: {},
      create: {
        ...product,
        inStock: product.stockQuantity > 0,
      },
    });
  }

  console.log(`Created ${products.length} products`);
  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
