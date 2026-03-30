'use client';

import { motion } from 'framer-motion';
import { marqueeSkills } from '@/libs/constants';
import Badge from '../ui/Badge';

export default function SkillMarquee() {
    // Duplicate skills array for seamless loop
    const duplicatedSkills = [...marqueeSkills, ...marqueeSkills];

    return (
        <div className="relative w-full overflow-hidden py-8">
            {/* Gradient mask */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

            {/* Marquee */}
            <motion.div
                className="flex gap-4 w-max"
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                {duplicatedSkills.map((skill, i) => (
                    <Badge
                        key={i}
                        label={skill}
                        variant="teal"
                        className="whitespace-nowrap"
                    />
                ))}
            </motion.div>
        </div>
    );
}
