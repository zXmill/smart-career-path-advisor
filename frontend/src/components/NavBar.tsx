import Link from 'next/link';

export default function NavBar() {
	return (
		<header className="sticky top-0 z-50 bg-surface-900/80 backdrop-blur-lg border-b border-surface-700">
			<div className="max-w-7xl mx-auto px-6">
				<nav className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link href="/" className="flex items-center space-x-2">
						<div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
							<div className="w-4 h-4 bg-white rounded-sm"></div>
						</div>
						<span className="text-xl font-bold text-white">Smart Career Path Advisor</span>
					</Link>

					{/* Navigation Links */}
					<div className="hidden md:flex items-center space-x-8">
						<NavLink href="/" active>Home</NavLink>
						<NavLink href="/profile">Profile</NavLink>
						<NavLink href="/trends">Trends</NavLink>
						<NavLink href="/recommendations">Recommendations</NavLink>
						<NavLink href="/learning">Learning Path</NavLink>
						<NavLink href="/notifications">Notifications</NavLink>
						<NavLink href="/dashboard">Dashboard</NavLink>
					</div>

					{/* Mobile Menu Button */}
					<button className="md:hidden p-2 text-surface-300 hover:text-white">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>
				</nav>
			</div>
		</header>
	);
}

function NavLink({ href, children, active = false }: { href: string; children: React.ReactNode; active?: boolean }) {
	return (
		<Link 
			href={href} 
			className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
				active 
					? 'bg-primary-600 text-white' 
					: 'text-surface-300 hover:text-white hover:bg-surface-800'
			}`}
		>
			{children}
		</Link>
	);
}
