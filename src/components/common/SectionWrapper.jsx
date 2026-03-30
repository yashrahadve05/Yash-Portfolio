'use client';

import { motion } from 'framer-motion';
import { containerVariants } from '@/libs/animations';

export default function SectionWrapper({
    children,
    id = '',
    className = '',
    background = false,
}) {
    return (
        <motion.section
            id={id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className={`py-20 md:py-32 ${background ? 'bg-bg-surface' : ''} ${className}`}
        >
            <div className="container">
                {children}
            </div>
        </motion.section>
    );
}
