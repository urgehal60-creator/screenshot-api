import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function authenticateRequest(request) {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { error: 'Missing or invalid Authorization header. Use: Authorization: Bearer YOUR_API_KEY' };
  }

  const apiKey = authHeader.replace('Bearer ', '');

  const user = await prisma.user.findUnique({
    where: { apiKey },
  });

  if (!user) {
    return { error: 'Invalid API key' };
  }

  return { user };
}

export async function checkUsageLimit(user) {
  const limits = {
    free: 100,
    starter: 2000,
    pro: 10000,
  };

  const limit = limits[user.plan] || limits.free;

  if (user.screenshotsUsed >= limit) {
    return {
      allowed: false,
      limit,
      used: user.screenshotsUsed,
      error: `Usage limit reached (${limit} screenshots/${user.plan} plan). Upgrade at ${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    };
  }

  return {
    allowed: true,
    limit,
    used: user.screenshotsUsed,
    remaining: limit - user.screenshotsUsed,
  };
}

export async function incrementUsage(userId) {
  await prisma.user.update({
    where: { id: userId },
    data: { screenshotsUsed: { increment: 1 } },
  });
}
