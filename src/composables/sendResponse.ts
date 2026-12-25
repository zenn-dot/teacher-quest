export interface TeacherResponse {
  decision: string
  assignment: string
  message: string
}

const endpoint = (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim()
const accessKey = (import.meta.env.VITE_FORM_ACCESS_KEY ?? '').trim()

export const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim()
export const isConfigured = endpoint.length > 0

export function asText(r: TeacherResponse): string {
  return [
    'TEACHER QUEST - response',
    `Decision: ${r.decision}`,
    `Assignment: ${r.assignment || 'not specified'}`,
    `Message: ${r.message || '-'}`,
  ].join('\n')
}

/** Resolves only when the form service confirms it accepted the response. */
export async function sendResponse(r: TeacherResponse): Promise<void> {
  if (!isConfigured) throw new Error('Sending is not configured')
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...(accessKey && { access_key: accessKey }),
      subject: `Teacher Quest: ${r.decision}`,
      ...r,
    }),
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok || data?.success === false) throw new Error(`Form service answered ${res.status}`)
}
