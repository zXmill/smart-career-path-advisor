import { api } from '@/lib/api';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';

export default async function RecommendationsPage() {
	const result = await api<{ user_id: string; suggestions: { role: string; match: number }[] }>(
		`/api/recommendations/infer`,
		{ method: 'POST', body: JSON.stringify({ user_id: 'demo', skills: ['React'], interests: ['Web'] }) }
	);
	return (
		<main className="section">
			<Container>
				<h2>Rekomendasi Karier</h2>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
					{result.suggestions.map((s) => (
						<Card key={s.role}>
							<h3 style={{ marginTop: 0 }}>{s.role}</h3>
							<p style={{ color: 'var(--color-muted)' }}>Kecocokan {(s.match * 100).toFixed(0)}%</p>
						</Card>
					))}
				</div>
			</Container>
		</main>
	);
}
