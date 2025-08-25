import { api } from '@/lib/api';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';

export default async function TrendsPage() {
	const data = await api<{ skills: string[] }>(`/api/trends/popular-skills`);
	return (
		<main className="section">
			<Container>
				<h2>Tren Industri</h2>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
					{data.skills.map((s) => (
						<Card key={s}><h3 style={{ margin: 0 }}>{s}</h3></Card>
					))}
				</div>
			</Container>
		</main>
	);
}
