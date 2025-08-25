"use client";
import { useState } from 'react';

export default function NotificationsPage() {
	const [status, setStatus] = useState<string>('');

	async function send() {
		setStatus('');
		const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/notify/send`, {
			method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: 'user@example.com', subject: 'Welcome', message: 'Hello!' })
		});
		setStatus(res.ok ? 'Terkirim' : 'Gagal');
	}

	return (
		<main className="section" style={{ padding: 24 }}>
			<h2>Notifikasi</h2>
			<div className="surface" style={{ padding: 16, maxWidth: 560, display: 'grid', gap: 12 }}>
				<button onClick={send} style={{ padding: '10px 16px', borderRadius: 10, background: 'var(--color-primary)', border: '1px solid var(--color-primary)', color: 'white' }}>Kirim Contoh</button>
				{status && <p>Status: {status}</p>}
			</div>
		</main>
	);
}
