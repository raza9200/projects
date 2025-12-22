/**
 * Script to create an admin user
 * Run with: npx ts-node scripts/create-admin.ts
 */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import * as readline from 'readline';

const prisma = new PrismaClient();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

async function createAdminUser() {
  try {
    console.log('\n=== Create Admin User ===\n');

    const email = await question('Enter admin email: ');
    const password = await question('Enter admin password (min 8 chars): ');
    const name = await question('Enter admin name (optional): ');

    if (!email || !password) {
      console.error('Email and password are required!');
      process.exit(1);
    }

    if (password.length < 8) {
      console.error('Password must be at least 8 characters!');
      process.exit(1);
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      // Update existing user to admin
      const confirm = await question(
        `User with email ${email} already exists. Update to ADMIN role? (yes/no): `
      );

      if (confirm.toLowerCase() === 'yes') {
        const updated = await prisma.user.update({
          where: { email },
          data: { 
            role: 'ADMIN',
            emailVerified: true, // Auto-verify admin
          },
        });

        console.log('\n✅ User updated successfully!');
        console.log(`Email: ${updated.email}`);
        console.log(`Name: ${updated.name || 'N/A'}`);
        console.log(`Role: ${updated.role}`);
        console.log(`Email Verified: ${updated.emailVerified}`);
      } else {
        console.log('Operation cancelled.');
      }
    } else {
      // Create new admin user
      const hashedPassword = await hashPassword(password);

      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name: name || null,
          role: 'ADMIN',
          emailVerified: true, // Auto-verify admin
        },
      });

      console.log('\n✅ Admin user created successfully!');
      console.log(`Email: ${user.email}`);
      console.log(`Name: ${user.name || 'N/A'}`);
      console.log(`Role: ${user.role}`);
      console.log(`Email Verified: ${user.emailVerified}`);
    }

    console.log('\nYou can now login at /login and access the admin panel at /admin\n');
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    rl.close();
  }
}

createAdminUser();
