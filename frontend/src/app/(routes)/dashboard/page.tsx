import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';

export default function DashboardPage() {
	return (
		<main className="section">
			<Container>
				<h2>Dashboard</h2>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
					<Card>
						<h3>Kelengkapan Profil</h3>
						<ProgressBar value={0.7} />
					</Card>
					<Card>
						<h3>Match Rekomendasi</h3>
						<ProgressBar value={0.86} />
					</Card>
					<Card>
						<h3>Progress Learning</h3>
						<ProgressBar value={0.4} />
					</Card>
				</div>
			</Container>
		</main>
	);
}
