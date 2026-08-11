import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({
        success: true,
        apiKey: existing.apiKey,
        message: 'Account already exists. Here is your API key.',
      });
    }

    const apiKey = `sf_${crypto.randomBytes(32).toString('hex')}`;

    const user = await prisma.user.create({
      data: { email, apiKey },
    });

    return NextResponse.json({
      success: true,
      apiKey: user.apiKey,
      message: 'Account created successfully. Save your API key - it cannot be retrieved later.',
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
