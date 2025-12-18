import { NextRequest, NextResponse } from 'next/server';
import { verifyUserEmail } from '@/lib/db';
import { sendWelcomeEmail } from '@/lib/email';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { email, code } = await request.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: 'Email and verification code are required' },
        { status: 400 }
      );
    }

    // Find user with matching email and verification token
    const user = await prisma.user.findFirst({
      where: {
        email,
        verificationToken: code,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid verification code' },
        { status: 400 }
      );
    }

    // Verify user email
    await verifyUserEmail(user.id);

    // Send welcome email
    await sendWelcomeEmail(email, user.name || undefined);

    return NextResponse.json(
      { message: 'Email verified successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
