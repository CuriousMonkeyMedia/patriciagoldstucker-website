// Sends a form to Netlify Forms. The matching hidden form lives in index.html so Netlify detects it.
export async function submitNetlifyForm(formName: string, fields: Record<string, string>) {
  const body = new URLSearchParams({ 'form-name': formName, ...fields });
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
}
