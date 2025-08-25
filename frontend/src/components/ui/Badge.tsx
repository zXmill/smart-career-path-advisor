import { ReactNode } from 'react';

export default function Badge({ children }: { children: ReactNode }) {
	return (
		<span style={{
			background: 'rgba(34, 211, 238, 0.12)', color: 'var(--color-accent)',
			border: '1px solid rgba(34, 211, 238, 0.35)',
			padding: '4px 10px', borderRadius: '999px', fontSize: 12, display: 'inline-block'
		}}>{children}</span>
	);
}
