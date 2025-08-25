const PUBLIC_BASE = process.env.NEXT_PUBLIC_API_BASE || '';
const INTERNAL_BASE = process.env.NEXT_INTERNAL_API_BASE || 'http://localhost:8080';

function getApiBase() {
	// On server (including Next.js server components), use internal base (Docker service DNS)
	if (typeof window === 'undefined') return INTERNAL_BASE;
	// In the browser, use public base or relative path
	return PUBLIC_BASE;
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
	const base = getApiBase();
	const url = `${base}${path}`;
	const res = await fetch(url, {
		headers: { 'content-type': 'application/json', ...(init?.headers || {}) },
		...init,
	});
	if (!res.ok) {
		throw new Error(`API ${url} failed: ${res.status}`);
	}
	return (await res.json()) as T;
}
