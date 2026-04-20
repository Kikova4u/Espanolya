import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

function getDefaultUserData(session) {
  return {
    username: session.username,
    name: session.name,
    avatar: session.avatar,
    move_date: session.moveDate || '2026-06-18',
    start_date: new Date().toISOString().split('T')[0],
    start_date_setup: false,
    total_xp: 0,
    streak: 0,
    last_active: null,
    daily_goal: 10, // minutes
    daily_progress: 0,
    badges: [],
    progress: {
      a1: { completed: [], quizScores: {} },
      a2: { completed: [], quizScores: {} },
      b1: { completed: [], quizScores: {} },
      b2: { completed: [], quizScores: {} },
    },
    writing: {},
    unlocked_levels: ['a1'],
  };
}

// Helper to convert snake_case DB schema to camelCase frontend schema
function dbToCamel(data) {
  return {
    username: data.username,
    name: data.name,
    avatar: data.avatar,
    moveDate: data.move_date,
    startDate: data.start_date,
    startDateSetup: data.start_date_setup || false,
    totalXP: data.total_xp,
    streak: data.streak,
    lastActive: data.last_active,
    dailyGoal: data.daily_goal,
    dailyProgress: data.daily_progress,
    badges: data.badges,
    progress: data.progress,
    writing: data.writing,
    unlockedLevels: (Array.isArray(data.unlocked_levels) && data.unlocked_levels.length > 0) ? data.unlocked_levels : ['a1'],
  };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const supabase = await createClient();

  // Try to load user data from Supabase
  const { data: userData, error } = await supabase
    .from('user_progress')
    .select('*')
    .eq('username', session.username)
    .single();

  if (userData) {
    return NextResponse.json(dbToCamel(userData));
  }

  // Not found (first time), return default and save
  const defaultData = getDefaultUserData(session);
  const { error: insertError } = await supabase
    .from('user_progress')
    .insert(defaultData);

  if (insertError) {
    console.error('Supabase Insert Error:', insertError);
  }

  return NextResponse.json(dbToCamel(defaultData));
}

export async function POST(request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const supabase = await createClient();

  try {
    const updates = await request.json();

    // Map camelCase to snake_case for Supabase
    const dbUpdates = {};
    if (updates.totalXP !== undefined) dbUpdates.total_xp = updates.totalXP;
    if (updates.streak !== undefined) dbUpdates.streak = updates.streak;
    if (updates.lastActive !== undefined) dbUpdates.last_active = updates.lastActive;
    if (updates.dailyGoal !== undefined) dbUpdates.daily_goal = updates.dailyGoal;
    if (updates.dailyProgress !== undefined) dbUpdates.daily_progress = updates.dailyProgress;
    if (updates.badges !== undefined) dbUpdates.badges = updates.badges;
    if (updates.progress !== undefined) dbUpdates.progress = updates.progress;
    if (updates.unlockedLevels !== undefined) dbUpdates.unlocked_levels = updates.unlockedLevels;
    if (updates.startDateSetup !== undefined) dbUpdates.start_date_setup = updates.startDateSetup;
    if (updates.startDate !== undefined) dbUpdates.start_date = updates.startDate;

    if (updates.writing !== undefined) {
      // Fetch existing row to merge writing
      const { data: existing } = await supabase
        .from('user_progress')
        .select('writing')
        .eq('username', session.username)
        .single();
      
      const currentWriting = existing?.writing || {};
      dbUpdates.writing = { ...currentWriting, ...updates.writing };
    }

    dbUpdates.updated_at = new Date().toISOString();

    const { data: result, error: updateError } = await supabase
      .from('user_progress')
      .update(dbUpdates)
      .eq('username', session.username)
      .select()
      .single();

    if (updateError) {
      console.error('Supabase Update Error:', updateError);
      return NextResponse.json({ error: 'Failed to update progress in Database' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: dbToCamel(result) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}
