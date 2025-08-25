import './globals.css';
import { ReactNode } from 'react';
import NavBar from '@/components/NavBar';

export const metadata = {
	title: 'Smart Career Path Advisor',
	viewport: 'width=device-width, initial-scale=1'
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="id">
			<body>
				<NavBar />
				{children}
			</body>
		</html>
	);
}
