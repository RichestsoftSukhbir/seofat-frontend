import { timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { CACHE_TAG } from '@/lib/wordpress';

/** Called by WordPress after a page or post is saved, so the change shows on the next visit. */
export async function POST(request: Request) {
  const expected = Buffer.from(process.env.REVALIDATE_SECRET ?? '');
  const given = Buffer.from(request.headers.get('x-revalidate-secret') ?? '');
  if (!expected.length || expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return Response.json({ error: 'Invalid secret' }, { status: 401 });
  }
  revalidateTag(CACHE_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
