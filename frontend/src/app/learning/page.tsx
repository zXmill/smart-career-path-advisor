import { api } from '@/lib/api';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';

export default async function LearningPage() {
	const data = await api<{ user_id: string; items: { id: string; title: string; type: string }[] }>(
		`/api/learning/path`,
		{ method: 'POST', body: JSON.stringify({ user_id: 'demo' }) }
	);
	return (
		<main className="section">
			<Container>
				<h2>Learning Path</h2>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
					{data.items.map((i) => (
						<Card key={i.id}>
							<h3 style={{ marginTop: 0 }}>{i.title}</h3>
							<p style={{ color: 'var(--color-muted)' }}>{i.type}</p>
						</Card>
					))}
				</div>
			</Container>
		</main>
	);
}
