"use client";
import { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { 
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 'sm' | 'md' | 'lg';
};

export default function Button({ 
	variant = 'primary', 
	size = 'md', 
	className = '', 
	...rest 
}: Props) {
	const baseStyles = {
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		fontWeight: 'var(--font-weight-medium)',
		borderRadius: 'var(--radius-lg)',
		border: 'none',
		cursor: 'pointer',
		transition: 'all 0.2s ease-in-out',
		fontFamily: 'var(--font-family)',
		textDecoration: 'none',
	};

	const sizeStyles = {
		sm: { padding: '8px 16px', fontSize: '0.875rem' },
		md: { padding: '12px 24px', fontSize: '1rem' },
		lg: { padding: '16px 32px', fontSize: '1.125rem' },
	};

	const variantStyles = {
		primary: {
			background: 'var(--gradient-primary)',
			color: 'white',
			boxShadow: 'var(--shadow-md)',
		},
		secondary: {
			background: 'var(--color-surface)',
			color: 'var(--color-text)',
			border: '1px solid var(--color-border)',
			boxShadow: 'var(--shadow-sm)',
		},
		ghost: {
			background: 'transparent',
			color: 'var(--color-text-secondary)',
			border: '1px solid var(--color-border)',
		},
	};

	const hoverStyles = {
		primary: {
			transform: 'translateY(-1px)',
			boxShadow: 'var(--shadow-lg)',
		},
		secondary: {
			background: 'var(--color-elev)',
			transform: 'translateY(-1px)',
		},
		ghost: {
			background: 'var(--color-surface)',
			color: 'var(--color-text)',
		},
	};

	return (
		<button
			style={{
				...baseStyles,
				...sizeStyles[size],
				...variantStyles[variant],
			}}
			className={className}
			onMouseEnter={(e) => {
				Object.assign(e.currentTarget.style, hoverStyles[variant]);
			}}
			onMouseLeave={(e) => {
				Object.assign(e.currentTarget.style, {
					...baseStyles,
					...sizeStyles[size],
					...variantStyles[variant],
				});
			}}
			{...rest}
		/>
	);
}
