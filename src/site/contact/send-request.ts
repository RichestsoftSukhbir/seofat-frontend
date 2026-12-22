'use server';

export type RequestState = { status: 'idle' | 'sent' | 'failed' | 'invalid'; errors?: { name?: string; email?: string; website?: string } };

const read = (data: FormData, key: string, max: number) => String(data.get(key) ?? '').trim().slice(0, max);

/**
 * Checks the contact form and passes it on as JSON to CONTACT_FORM_URL (for example a WordPress form endpoint or an email service).
 * Without that address nothing can be sent, and the visitor is told so.
 */
export async function sendRequest(_: RequestState, data: FormData): Promise<RequestState> {
  // Hidden field that people never see. Only bots fill it in.
  if (read(data, 'company_fax', 50)) return { status: 'sent' };

  const request = {
    name: read(data, 'name', 100),
    email: read(data, 'email', 200),
    website: read(data, 'website', 300),
    needs: data.getAll('needs').map(String).slice(0, 10).map((need) => need.slice(0, 40)),
    message: read(data, 'message', 3000),
  };
  const errors: RequestState['errors'] = {};
  if (!request.name) errors.name = 'Please tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(request.email)) errors.email = 'Please check your email address.';
  if (request.website && !/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/i.test(request.website)) errors.website = 'Please check the address, for example yourbusiness.com.';
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  const target = process.env.CONTACT_FORM_URL;
  if (!target) {
    console.error('Contact form: CONTACT_FORM_URL is not set, so the request was not sent.');
    return { status: 'failed' };
  }
  try {
    const answer = await fetch(target, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(request), signal: AbortSignal.timeout(10_000) });
    return { status: answer.ok ? 'sent' : 'failed' };
  } catch {
    return { status: 'failed' };
  }
}
