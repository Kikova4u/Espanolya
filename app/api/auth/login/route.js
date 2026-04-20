// ============================================================
// Login API Route
// ============================================================
import { NextResponse } from 'next/server';
import { verifyUser, createSessionToken } from '@/lib/auth';

// Rate limiting: track failed attempts per username
const failedAttempts = new Map();

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
    }

    const key = username.toLowerCase();

    // Check rate limit (5 failed attempts = 15 min lockout)
    const attempts = failedAttempts.get(key);
    if (attempts && attempts.count >= 5) {
      const elapsed = Date.now() - attempts.lastAttempt;
      if (elapsed < 15 * 60 * 1000) {
        return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
      }
      failedAttempts.delete(key);
    }

    const user = verifyUser(username, password);
    if (!user) {
      // Track failed attempt
      const current = failedAttempts.get(key) || { count: 0, lastAttempt: 0 };
      failedAttempts.set(key, { count: current.count + 1, lastAttempt: Date.now() });
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    // Clear failed attempts on success
    failedAttempts.delete(key);

    const token = createSessionToken(user);
    const response = NextResponse.json({ success: true, user: { name: user.name, avatar: user.avatar } });

    response.cookies.set('espanolya_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
