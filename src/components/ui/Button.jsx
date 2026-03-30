'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { buttonVariants } from '@/libs/animations';

export default function Button({
    href = null,
    onClick = null,
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    ...props
}) {
    const variantClasses = {
        primary: 'bg-accent-teal text-bg-primary hover:bg-accent-violet glow-teal',
        secondary: 'border border-accent-violet text-accent-violet hover:bg-bg-elevated',
        ghost: 'text-accent-teal hover:text-accent-violet',
    };

    const sizeClasses = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    const baseClasses = `
    inline-flex items-center justify-center font-semibold rounded-lg
    transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
    ${variantClasses[variant]} ${sizeClasses[size]} ${className}
  `;

    const MotionComponent = href ? motion(Link) : motion.button;

    return (
        <MotionComponent
            href={href}
            onClick={onClick}
            className={baseClasses}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            variants={buttonVariants}
            disabled={disabled}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}
