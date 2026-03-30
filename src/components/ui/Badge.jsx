'use client';

import { motion } from 'framer-motion';
import { hoverScaleVariants } from '@/libs/animations';

export default function Badge({ label, variant = 'default', className = '', icon = null }) {
    const variantClasses = {
        default: 'bg-bg-surface border border-border text-text-primary hover:bg-bg-elevated',
        teal: 'bg-bg-surface border border-accent-teal text-accent-teal hover:bg-bg-elevated',
        violet: 'bg-bg-surface border border-accent-violet text-accent-violet hover:bg-bg-elevated',
        coral: 'bg-bg-surface border border-accent-coral text-accent-coral hover:bg-bg-elevated',
    };

    return (
        <motion.span
            initial="rest"
            whileHover="hover"
            variants={hoverScaleVariants}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${variantClasses[variant]} ${className}`}
        >
            {icon && <span className="text-xs">{icon}</span>}
            {label}
        </motion.span>
    );
}
