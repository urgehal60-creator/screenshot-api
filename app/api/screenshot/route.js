import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { takeScreenshot } from '@/lib/browser';
import { uploadScreenshot } from '@/lib/storage';
import { authenticateRequest, checkUsageLimit, incrementUsage } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const auth = await authenticateRequest(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const usage = await checkUsageLimit(auth.user);
    if (!usage.allowed) {
      return NextResponse.json({ error: usage.error }, { status: 429 });
    }

    const body = await request.json();
    const { url, width = 1280, height = 720, fullPage = false, format = 'png', waitFor = 0 } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    const buffer = await takeScreenshot({
      url,
      width: Math.min(Math.max(width, 320), 3840),
      height: Math.min(Math.max(height, 240), 2160),
      fullPage,
      format,
      waitFor: Math.min(waitFor, 10000),
    });

    const key = `screenshots/${auth.user.id}/${Date.now()}.${format}`;
    const contentType = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
    const imageUrl = await uploadScreenshot(buffer, key, contentType);

    await prisma.screenshot.create({
      data: {
        userId: auth.user.id,
        url,
        imageUrl,
        width,
        height,
        format,
        fullPage,
      },
    });

    await incrementUsage(auth.user.id);

    return NextResponse.json({
      success: true,
      imageUrl,
      meta: {
        width,
        height,
        format,
        fullPage,
        usage: {
          used: usage.used + 1,
          limit: usage.limit,
          remaining: usage.remaining - 1,
        },
      },
    });
  } catch (error) {
    console.error('Screenshot error:', error);
    return NextResponse.json(
      { error: 'Failed to take screenshot: ' + error.message },
      { status: 500 }
    );
  }
}
