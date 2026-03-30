'use client';

import { motion } from 'framer-motion';
import Badge from './Badge';
import { cardLiftVariants, borderGlowVariants } from '@/libs/animations';

export default function ProjectCard({ project }) {
    const { title, description, tech, github, live, featured, gradient } = project;

    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            variants={cardLiftVariants}
            className={`group relative overflow-hidden rounded-xl border border-border bg-bg-surface p-6 transition-duration-300 ${featured ? 'lg:col-span-2 lg:row-span-2' : ''} `}
        >
            {/* Gradient background */}
            <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-linear-to-br ${gradient || 'from-teal-600/10 to-violet-600/10'}`}
            />

            {/* Glow effect on hover */}
            <motion.div
                initial="rest"
                whileHover="hover"
                variants={borderGlowVariants}
                className="absolute inset-0 rounded-xl pointer-events-none"
            />

            {/* Content */}
            <div className="relative z-10">
                {/* Title */}
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent-teal transition-colors">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted mb-4 line-clamp-3 group-hover:line-clamp-none transition-all">
                    {description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {tech.slice(0, featured ? 5 : 3).map((t, i) => (
                        <Badge key={i} label={t} variant="violet" className="text-xs" />
                    ))}
                    {tech.length > (featured ? 5 : 3) && (
                        <Badge label={`+${tech.length - (featured ? 5 : 3)}`} variant="default" className="text-xs" />
                    )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-lg border border-accent-teal text-accent-teal hover:bg-accent-teal hover:text-bg-primary transition-all text-sm font-medium"
                        >
                            GitHub
                        </a>
                    )}
                    {live && (
                        <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-lg bg-accent-teal text-bg-primary hover:bg-accent-violet transition-all text-sm font-medium"
                        >
                            Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
