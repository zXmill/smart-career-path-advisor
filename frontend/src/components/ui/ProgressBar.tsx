export default function ProgressBar({ value }: { value: number }) {
	const pct = Math.max(0, Math.min(1, value));
	return (
		<div style={{ background: 'var(--color-elev)', borderRadius: 8, height: 10, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
			<div style={{ width: `${pct * 100}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
		</div>
	);
}
