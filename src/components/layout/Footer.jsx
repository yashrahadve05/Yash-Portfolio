'use client';

import { motion } from 'framer-motion';
import { socials, siteMetadata } from '@/libs/constants';
import { itemVariants, containerVariants } from '@/libs/animations';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-bg-surface border-t border-border py-12">
            <div className="container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="flex flex-col md:flex-row justify-between items-center gap-8"
                >
                    {/* Left Section */}
                    <motion.div variants={itemVariants} className="text-center md:text-left">
                        <p className="text-text-muted text-sm">
                            © {currentYear} {siteMetadata.author}. All rights reserved.
                        </p>
                        <p className="text-text-muted text-xs mt-2">
                            Crafted with passion for AI & Full-Stack Development
                        </p>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div variants={itemVariants} className="flex gap-4">
                        {socials.map((social) => (
                            <motion.a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, color: '#00e5cc' }}
                                whileTap={{ scale: 0.9 }}
                                className="text-text-primary hover:text-accent-teal transition-colors"
                                title={social.name}
                            >
                                <span className="text-lg">
                                    {social.icon === 'github' && '⚙️'}
                                    {social.icon === 'linkedin' && '💼'}
                                    {social.icon === 'twitter' && '𝕏'}
                                    {social.icon === 'mail' && '✉️'}
                                </span>
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Right Section */}
                    <motion.div variants={itemVariants}>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="text-text-muted hover:text-accent-teal transition-colors text-sm font-medium"
                        >
                            Back to Top ↑
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </footer>
    );
}

