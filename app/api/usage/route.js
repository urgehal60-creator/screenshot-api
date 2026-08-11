import { NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const auth = await authenticateRequest(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const limits = { free: 100, starter: 2000, pro: 10000 };
    const limit = limits[auth.user.plan] || limits.free;

    return NextResponse.json({
      email: auth.user.email,
      plan: auth.user.plan,
      usage: {
        used: auth.user.screenshotsUsed,
        limit,
        remaining: limit - auth.user.screenshotsUsed,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get usage' },
      { status: 500 }
    );
  }
}
