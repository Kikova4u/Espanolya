// ============================================================
// Leaderboard API — Compares XP across all users
// ============================================================
import { NextResponse } from 'next/server';
import { getSession, getUsers } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data', 'users');

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const users = getUsers();
  const leaderboard = [];

  for (const [username, user] of Object.entries(users)) {
    const filePath = path.join(DATA_DIR, `${username}.json`);
    let xp = 0;
    let streak = 0;
    let lessonsCompleted = 0;

    if (fs.existsSync(filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        xp = data.totalXP || 0;
        streak = data.streak || 0;
        lessonsCompleted = Object.values(data.progress || {}).reduce((t, level) => t + (level.completed?.length || 0), 0);
      } catch {}
    }

    leaderboard.push({
      username,
      name: user.name,
      avatar: user.avatar,
      xp,
      streak,
      lessonsCompleted,
    });
  }

  // Sort by XP (descending)
  leaderboard.sort((a, b) => b.xp - a.xp);

  return NextResponse.json(leaderboard);
}
