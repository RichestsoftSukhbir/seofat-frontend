import { templates } from '@/templates';

export const dynamic = 'force-static';

/** Design list for the Template dropdown in the WordPress page editor. */
export function GET() {
  return Response.json(Object.entries(templates).map(([key, { name }]) => ({ key, name })));
}
