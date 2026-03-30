'use client';

import { motion } from 'framer-motion';

export default function GlowingBorder({
    children,
    className = '',
    glowColor = 'teal',
    animated = true,
}) {
    const glowColorMap = {
        teal: 'rgba(0, 229, 204, 0.5)',
        violet: 'rgba(123, 97, 255, 0.5)',
        coral: 'rgba(255, 107, 107, 0.5)',
    };

    return (
        <motion.div
            className={`relative ${className}`}
            animate={animated ? { boxShadow: ['none', `0 0 20px ${glowColorMap[glowColor]}`] } : {}}
            transition={animated ? { duration: 2, repeat: Infinity } : {}}
        >
            <div
                className="absolute inset-0 rounded-lg pointer-events-none"
                style={{
                    border: `1px solid ${glowColorMap[glowColor]}`,
                    boxShadow: `inset 0 0 10px ${glowColorMap[glowColor]}33`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
