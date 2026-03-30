'use client';

import { motion } from 'framer-motion';
import { textRevealVariants } from '@/libs/animations';

export default function AnimatedText({
    text,
    as = 'p',
    className = '',
    stagger = true,
    delay = 0,
    variant = 'default',
}) {
    const Tag = as;

    // Split text into words or characters based on variant
    const elements =
        variant === 'words' ? text.split(' ') : variant === 'chars' ? text.split('') : [text];

    return (
        <Tag className={className}>
            {elements.map((element, i) => (
                <motion.span
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={textRevealVariants}
                    transition={{
                        delay: delay + (stagger ? i * 0.05 : 0),
                    }}
                    style={{ display: variant === 'words' ? 'inline-block' : 'inline' }}
                >
                    {element}
                    {variant === 'words' && i < elements.length - 1 && '\u00A0'}
                </motion.span>
            ))}
        </Tag>
    );
}
