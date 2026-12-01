// Sends a form to Patricia's inbox through FormSubmit (works on any host).
// The very first submission triggers a one-time "Activate form" email to the address below.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/pgoldstucker@gmail.com';

const SUBJECTS: Record<string, string> = {
  contact: 'New message from patriciagoldstucker.com',
  newsletter: 'New newsletter signup on patriciagoldstucker.com',
};

export async function submitNetlifyForm(formName: string, fields: Record<string, string>) {
  // Honeypot: real visitors never fill this hidden field, bots do.
  if (fields['bot-field']) return;
  const { 'bot-field': _ignored, ...data } = fields;
  void _ignored;
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...data,
      _subject: SUBJECTS[formName] ?? `New ${formName} form on patriciagoldstucker.com`,
      _template: 'table',
      _captcha: 'false',
      ...(data.email ? { _replyto: data.email } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
  const json = await res.json().catch(() => ({}));
  if (json && json.success === 'false') throw new Error(json.message || 'Form submit failed');
}
