// Framer Motion animation variants

// Container animations
export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

// Item animations (used inside containers)
export const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

// Text reveal animations
export const textRevealVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.05,
            duration: 0.4,
            ease: 'easeOut',
        },
    }),
};

// Floating animation (for badges, elements)
export const floatingVariants = {
    initial: { y: 0 },
    animate: (delay) => ({
        y: [-10, 10, -10],
        transition: {
            duration: 3 + delay * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay * 0.2,
        },
    }),
};

// Glow pulse animation
export const glowPulseVariants = {
    initial: { boxShadow: 'none', opacity: 0.7 },
    animate: {
        boxShadow: [
            '0 0 20px rgba(0, 229, 204, 0.3)',
            '0 0 40px rgba(0, 229, 204, 0.6)',
            '0 0 20px rgba(0, 229, 204, 0.3)',
        ],
        opacity: [0.7, 1, 0.7],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
};

// Hover scale animation
export const hoverScaleVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.3, ease: 'easeOut' } },
    tap: { scale: 0.98 },
};

// Card lift on hover
export const cardLiftVariants = {
    rest: {
        y: 0,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
    hover: {
        y: -8,
        boxShadow: '0 20px 40px rgba(0, 229, 204, 0.2)',
        transition: { duration: 0.3, ease: 'easeOut' },
    },
};

// Border glow animation
export const borderGlowVariants = {
    rest: {
        borderColor: '#1e1e38',
        boxShadow: 'inset 0 0 0 0px rgba(0, 229, 204, 0)',
    },
    hover: {
        borderColor: '#00e5cc',
        boxShadow: 'inset 0 0 10px rgba(0, 229, 204, 0.3), 0 0 20px rgba(0, 229, 204, 0.2)',
        transition: { duration: 0.4, ease: 'easeOut' },
    },
};

// Stagger text animation (for headlines)
export const staggerTextVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.15,
        },
    },
};

// Individual letter animation
export const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

// Fade in from left
export const fadeInLeftVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

// Fade in from right
export const fadeInRightVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

// Scale up from center
export const scaleUpVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

// Marquee scroll animation
export const marqueeVariants = {
    animate: {
        x: ['0%', '-100%'],
        transition: {
            x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 20,
                ease: 'linear',
            },
        },
    },
};

// Scroll-triggered fade in
export const scrollFadeInVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: 'easeOut' },
    },
};

// Rotate animation (for decorative elements)
export const rotateVariants = {
    animate: {
        rotate: 360,
        transition: {
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
        },
    },
};

// Button animation
export const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.02 },
    tap: { scale: 0.98 },
};

// Exit animations
export const exitVariants = {
    initial: { opacity: 1 },
    exit: {
        opacity: 0,
        transition: { duration: 0.3 },
    },
};
