"use client";
import { useState } from 'react';

export default function ProfilePage() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [major, setMajor] = useState('');
	const [msg, setMsg] = useState('');

	async function submit() {
		setMsg('');
		const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile/users`, {
			method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, email, major, interests: [], skills: [] })
		});
		if (res.ok) setMsg('Tersimpan.'); else setMsg('Gagal menyimpan.');
	}

	return (
		<main className="section" style={{ padding: 24 }}>
			<h2>Profil Pengguna</h2>
			<div className="surface" style={{ padding: 16, maxWidth: 560, display: 'grid', gap: 12 }}>
				<label>Nama<input value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--color-border)', background: 'var(--color-elev)', color: 'var(--color-text)' }} /></label>
				<label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--color-border)', background: 'var(--color-elev)', color: 'var(--color-text)' }} /></label>
				<label>Jurusan<input value={major} onChange={(e) => setMajor(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--color-border)', background: 'var(--color-elev)', color: 'var(--color-text)' }} /></label>
				<button onClick={submit} style={{ padding: '10px 16px', borderRadius: 10, background: 'var(--color-primary)', border: '1px solid var(--color-primary)', color: 'white' }}>Simpan</button>
				{msg && <p>{msg}</p>}
			</div>
		</main>
	);
}
