import Hero from '@/components/Hero';

const challenges = [
	{ icon: '⏰', stat: '75%', desc: 'of graduates change their career path within 2 years due to skill mismatch' },
	{ icon: '📈', stat: '60%', desc: 'of job seekers don\'t know which skills are in demand in their field' },
	{ icon: '👥', stat: '80%', desc: 'of students want personalized career guidance but lack access to it' }
];

const solutions = [
	{
		icon: '🎯',
		title: 'AI-Powered Career Matching',
		description: 'Get personalized career recommendations based on your skills, interests, and market trends.'
	},
	{
		icon: '📊',
		title: 'Industry Trend Analysis',
		description: 'Stay ahead with real-time insights on job market trends and in-demand skills.'
	},
	{
		icon: '📚',
		title: 'Adaptive Learning Paths',
		description: 'Follow customized learning journeys that adapt to your progress and career goals.'
	}
];

const steps = [
	{
		step: '01',
		title: 'Create Your Profile',
		description: 'Tell us about your skills, interests, and educational background.',
		icon: '👤'
	},
	{
		step: '02',
		title: 'Get AI Analysis',
		description: 'Our AI analyzes your profile against current market trends.',
		icon: '📊'
	},
	{
		step: '03',
		title: 'Receive Recommendations',
		description: 'Get personalized career paths and skill development suggestions.',
		icon: '🎯'
	},
	{
		step: '04',
		title: 'Follow Learning Path',
		description: 'Complete courses and track your progress towards your career goals.',
		icon: '✅'
	}
];

export default function HomePage() {
	return (
		<main>
			<Hero />
			
			{/* Career Challenge Section */}
			<section className="py-20 bg-surface-800">
				<div className="max-w-7xl mx-auto px-6 text-center">
					<h2 className="text-4xl font-bold mb-6">The Career Challenge</h2>
					<p className="text-xl text-surface-300 mb-16 max-w-3xl mx-auto">
						Many students and fresh graduates struggle with career decisions due to lack of market insights and personalized guidance.
					</p>
					
					<div className="grid md:grid-cols-3 gap-8">
						{challenges.map((challenge, index) => (
							<div key={index} className="text-center">
								<div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-2xl">
									{challenge.icon}
								</div>
								<div className="text-4xl font-bold text-white mb-2">{challenge.stat}</div>
								<p className="text-surface-300">{challenge.desc}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Our Solution Section */}
			<section className="py-20">
				<div className="max-w-7xl mx-auto px-6 text-center">
					<h2 className="text-4xl font-bold mb-6">Our Solution</h2>
					<p className="text-xl text-surface-300 mb-16 max-w-3xl mx-auto">
						Comprehensive AI-driven platform that provides personalized career guidance and skill development paths.
					</p>
					
					<div className="grid md:grid-cols-3 gap-8">
						{solutions.map((solution, index) => (
							<div key={index} className="bg-surface-800 p-8 rounded-2xl border border-surface-700 hover:border-primary-500 transition-colors">
								<div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-2xl">
									{solution.icon}
								</div>
								<h3 className="text-2xl font-semibold mb-4">{solution.title}</h3>
								<p className="text-surface-300">{solution.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* How It Works Section */}
			<section className="py-20 bg-surface-800">
				<div className="max-w-7xl mx-auto px-6 text-center">
					<h2 className="text-4xl font-bold mb-6">How It Works</h2>
					<p className="text-xl text-surface-300 mb-16">
						Simple 4-step process to discover your ideal career path and start your journey.
					</p>
					
					<div className="grid md:grid-cols-4 gap-8">
						{steps.map((step, index) => (
							<div key={index} className="relative">
								<div className="mb-6">
									<div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-2xl mb-4">
										{step.icon}
									</div>
									<div className="text-sm font-semibold text-yellow-400 mb-2">Step {step.step}</div>
								</div>
								<h3 className="text-xl font-semibold mb-3">{step.title}</h3>
								<p className="text-surface-300 text-sm">{step.description}</p>
								
								{index < steps.length - 1 && (
									<div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent transform translate-x-4"></div>
								)}
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
				<div className="max-w-4xl mx-auto px-6 text-center">
					<h2 className="text-4xl font-bold mb-6">Ready to Start Your Career Journey?</h2>
					<p className="text-xl text-blue-100 mb-8">
						Join thousands of students who have discovered their perfect career path with our AI-powered platform.
					</p>
					<button className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl">
						Start Now - It's Free
					</button>
				</div>
			</section>
		</main>
	);
}
