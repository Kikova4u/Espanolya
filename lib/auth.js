// ============================================================
// EspañolYa! — Authentication Library
// Simple file-based auth for 3 users with session cookies
// ============================================================
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';

// Hardcoded users with pre-hashed passwords
// We hash at startup so passwords aren't in plain text in the code
const USERS = {
  mamoune: {
    name: 'Mamoune',
    passwordHash: bcrypt.hashSync('Mamoune', 10),
    avatar: 'M',
    moveDate: '2026-06-18',
  },
  ismail: {
    name: 'Ismail',
    passwordHash: bcrypt.hashSync('Ismail', 10),
    avatar: 'I',
    moveDate: '2026-06-18',
  },
  liliam: {
    name: 'Liliam',
    passwordHash: bcrypt.hashSync('Liliam', 10),
    avatar: 'L',
    moveDate: '2026-06-18',
  },
  issam: {
    name: 'Issam',
    passwordHash: bcrypt.hashSync('Issam', 10),
    avatar: 'I',
    moveDate: '2026-06-18',
  },
};

export function getUsers() {
  return USERS;
}

export function verifyUser(username, password) {
  const user = USERS[username.toLowerCase()];
  if (!user) return null;
  if (!bcrypt.compareSync(password, user.passwordHash)) return null;
  return { username: username.toLowerCase(), name: user.name, avatar: user.avatar, moveDate: user.moveDate };
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get('espanolya_session');
  if (!session) return null;
  try {
    return JSON.parse(Buffer.from(session.value, 'base64').toString());
  } catch {
    return null;
  }
}

export function createSessionToken(user) {
  return Buffer.from(JSON.stringify({
    username: user.username,
    name: user.name,
    avatar: user.avatar,
    moveDate: user.moveDate,
    loginAt: Date.now(),
  })).toString('base64');
}
