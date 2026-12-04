import { NextRequest, NextResponse } from 'next/server';
import { isDiscordAdmin, isSameOrigin } from '@/lib/admin-auth';
import {
  updateDiscordServerDetails,
  updateDiscordServerStatus,
} from '@/lib/discord-server-db';

const allowedStatuses = new Set(['approved', 'rejected', 'expired', 'closed']);

type PatchBody = {
  status?: string;
  description?: string;
  lastVerifiedAt?: string | null;
};

function parseLastVerifiedAt(value: string | null | undefined) {
  if (value === null || value === undefined || value === '') {
    return { ok: true as const, value: null as string | null };
  }
  if (typeof value !== 'string') return { ok: false as const };
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00.000Z`)
    : new Date(value);
  if (Number.isNaN(parsed.getTime())) return { ok: false as const };
  return { ok: true as const, value: parsed.toISOString() };
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request) || !(await isDiscordAdmin(request))) {
    return NextResponse.json({ error: '認証が必要です。' }, { status: 401 });
  }
  const { id: idText } = await context.params;
  const id = Number(idText);
  const body = (await request.json().catch(() => null)) as PatchBody | null;
  if (!Number.isInteger(id) || id < 1 || !body) {
    return NextResponse.json({ error: '入力内容を確認してください。' }, { status: 400 });
  }
  try {
    if (typeof body.description === 'string') {
      const description = body.description.trim();
      const lastVerifiedAt = parseLastVerifiedAt(body.lastVerifiedAt);
      if (!description || !lastVerifiedAt.ok) {
        return NextResponse.json(
          { error: '入力内容を確認してください。' },
          { status: 400 },
        );
      }
      const updated = await updateDiscordServerDetails(id, {
        description,
        lastVerifiedAt: lastVerifiedAt.value,
      });
      if (!updated) {
        return NextResponse.json(
          { error: '状態が変わっているため更新できませんでした。' },
          { status: 409 },
        );
      }
      return NextResponse.json({ ok: true });
    }
    if (!body.status || !allowedStatuses.has(body.status)) {
      return NextResponse.json({ error: '入力内容を確認してください。' }, { status: 400 });
    }
    const updated = await updateDiscordServerStatus(
      id,
      body.status as 'approved' | 'rejected' | 'expired' | 'closed',
    );
    if (!updated) {
      return NextResponse.json(
        { error: '状態が変わっているため更新できませんでした。' },
        { status: 409 },
      );
    }
    return NextResponse.json({ ok: true, status: body.status });
  } catch {
    return NextResponse.json({ error: '更新できませんでした。' }, { status: 500 });
  }
}
