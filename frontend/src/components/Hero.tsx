import Link from 'next/link';

export default function Hero() {
	return (
		<section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 py-24 overflow-hidden">
			{/* Background Pattern */}
			<div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 opacity-30" />
			<div className="absolute top-20 right-20 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl" />
			<div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />
			
			<div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
				<div className="max-w-4xl mx-auto">
					<h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
						Find Your Perfect{' '}
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
							Career Path
						</span>
					</h1>
					
					<p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed max-w-3xl mx-auto">
						AI-powered career guidance platform that helps students and fresh graduates navigate their professional journey with confidence and clarity.
					</p>
					
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Link href="/profile" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl">
							Get Started
						</Link>
						<Link href="/trends" className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-200">
							Explore Trends
						</Link>
					</div>
				</div>
				
				{/* AI Career Analytics Icon */}
				<div className="absolute top-1/2 right-8 transform -translate-y-1/2 hidden xl:block">
					<div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
						<div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
							<div className="w-8 h-8 bg-white rounded-full"></div>
						</div>
					</div>
					<p className="text-white/80 text-sm mt-2 text-center">AI Career Analytics</p>
				</div>
			</div>
		</section>
	);
}
