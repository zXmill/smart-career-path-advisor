"use client";
import { ReactNode } from 'react';

interface CardProps {
	children: ReactNode;
	className?: string;
	variant?: 'default' | 'elevated' | 'outlined';
	padding?: 'sm' | 'md' | 'lg';
}

export default function Card({ 
	children, 
	className = '', 
	variant = 'default',
	padding = 'md'
}: CardProps) {
	const baseStyles = {
		borderRadius: 'var(--radius-xl)',
		transition: 'all 0.2s ease-in-out',
		fontFamily: 'var(--font-family)',
	};

	const variantStyles = {
		default: {
			background: 'var(--color-surface)',
			border: '1px solid var(--color-border)',
			boxShadow: 'var(--shadow-md)',
		},
		elevated: {
			background: 'var(--gradient-surface)',
			border: '1px solid var(--color-border)',
			boxShadow: 'var(--shadow-lg)',
		},
		outlined: {
			background: 'transparent',
			border: '1px solid var(--color-border)',
			boxShadow: 'none',
		},
	};

	const paddingStyles = {
		sm: { padding: 'var(--space-4)' },
		md: { padding: 'var(--space-6)' },
		lg: { padding: 'var(--space-8)' },
	};

	const hoverStyles = {
		default: {
			transform: 'translateY(-2px)',
			boxShadow: 'var(--shadow-lg)',
		},
		elevated: {
			transform: 'translateY(-4px)',
			boxShadow: 'var(--shadow-xl)',
		},
		outlined: {
			background: 'var(--color-surface)',
			transform: 'translateY(-1px)',
		},
	};

	return (
		<div
			className={`card ${className}`.trim()}
			style={{
				...baseStyles,
				...variantStyles[variant],
				...paddingStyles[padding],
			}}
			onMouseEnter={(e) => {
				Object.assign(e.currentTarget.style, hoverStyles[variant]);
			}}
			onMouseLeave={(e) => {
				Object.assign(e.currentTarget.style, {
					...baseStyles,
					...variantStyles[variant],
					...paddingStyles[padding],
				});
			}}
		>
			{children}
		</div>
	);
}
