import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '6vh'
        }}>
            <div className="container">

                {/* Role Ticker / Meta info */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-100px 0px 0px 0px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.15 }
                        }
                    }}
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
                    {[':: SYSTEMS_ENGINEER', ':: OPEN_SOURCE', ':: DISTRIBUTED_SYSTEMS'].map((tag) => (
                        <motion.span 
                            key={tag}
                            variants={{
                                hidden: { opacity: 0, y: 10, transition: { duration: 0.6, ease: "easeInOut" } },
                                visible: { opacity: 1, y: 0, transition: { ease: [0.2, 0.8, 0.2, 1], duration: 0.6 } }
                            }}
                            whileHover={{ y: -8, color: 'var(--fg-primary)', cursor: 'crosshair' }}
                        >
                            {tag}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Main Title - Split for animation */}
                <motion.h1 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-200px 0px 0px 0px" }}
                    style={{
                    fontSize: 'clamp(3rem, 15vw, 12rem)',
                    lineHeight: '0.85',
                    marginLeft: '-0.05em' /* Optical adjustment */
                }}>
                    <div style={{ overflow: 'hidden' }}>
                        <motion.div
                            variants={{
                                hidden: { y: '100%', transition: { duration: 0.8, ease: "easeInOut" } },
                                visible: { y: 0, transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 } }
                            }}
                        >
                            AYUSH
                        </motion.div>
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                        <motion.div
                            variants={{
                                hidden: { y: '100%', transition: { duration: 0.8, ease: "easeInOut" } },
                                visible: { y: 0, transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 } }
                            }}
                            style={{ color: 'transparent', WebkitTextStroke: '2px var(--fg-primary)' }}
                        >
                            BHANDARI
                        </motion.div>
                    </div>
                </motion.h1>

                <motion.p
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-200px 0px 0px 0px" }}
                    variants={{
                        hidden: { opacity: 0, y: 20, transition: { duration: 0.8, ease: "easeInOut" } },
                        visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.4 } }
                    }}
                    style={{
                        maxWidth: '600px',
                        marginTop: 'var(--space-lg)',
                        fontSize: '1.25rem',
                        lineHeight: '1.5',
                        color: 'var(--fg-secondary)'
                    }}
                >
                    Engineering fault-tolerant systems in Go, Rust, and TypeScript.
                    <br />
                    Shipping upstream across Kubernetes, Bitcoin L2, and security tooling.
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
