import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            minHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '10vh'
        }}>
            <div className="container">

                {/* Role Ticker / Meta info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{
                        display: 'flex',
                        gap: 'var(--space-md)',
                        color: 'var(--accent-orange)',
                        fontFamily: 'monospace', /* Keep monospace for technical feel */
                        marginBottom: 'var(--space-lg)',
                        fontSize: '0.9rem',
                        letterSpacing: '0.05em',
                        flexWrap: 'wrap'
                    }}
                >
                    <span>:: FULL_STACK_DEV</span>
                    <span>:: OPEN_SOURCE</span>
                    <span>:: DISTRIBUTED_SYSTEMS</span>
                </motion.div>

                {/* Main Title - Split for animation */}
                <h1 style={{
                    fontSize: 'clamp(3rem, 15vw, 12rem)',
                    lineHeight: '0.85',
                    marginLeft: '-0.05em' /* Optical adjustment */
                }}>
                    <div style={{ overflow: 'hidden' }}>
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
                        >
                            AYUSH
                        </motion.div>
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 }}
                            style={{ color: 'transparent', WebkitTextStroke: '2px var(--fg-primary)' }}
                        >
                            BHANDARI
                        </motion.div>
                    </div>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    style={{
                        maxWidth: '600px',
                        marginTop: 'var(--space-lg)',
                        fontSize: '1.25rem',
                        lineHeight: '1.5',
                        color: 'var(--fg-secondary)'
                    }}
                >
                    Turning broken systems into reliable products.
                    <br />
                    Focused on Scalable Backend, Kubernetes, and API Architecture.
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
