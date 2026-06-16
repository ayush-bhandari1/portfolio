import { motion } from 'framer-motion';

const achievements = [
    {
        title: 'GirlScript Summer of Code (GSSoC) \'26',
        desc: 'Successfully cleared GSSoC 2026 and actively working as a dedicated open-source contributor.'
    },
    {
        title: 'SIH, NIT Campus Hackathon',
        desc: 'Led a multidisciplinary team through ideation, system design, and delivery. Contributed as full-stack developer ensuring integration.'
    },
    {
        title: 'DU HACK Hackathon',
        desc: 'Backend and blockchain developer focusing on API design, data integrity, and decentralized components.'
    },
    {
        title: 'Bitshala Cohort (LBTC & Lightning Network)',
        desc: 'Selected participant. Gained hands-on exposure to Bitcoin protocol, Lightning Network, and real-world development workflows.'
    }
];

const contributions = [
    {
        project: 'Security Warning System for Git-Tracked Sensitive Files',
        desc: 'Engineered a detection pipeline to scan Git-tracked files against sensitive patterns, generating preemptive warnings to prevent credential leaks.',
        type: 'Backend',
        link: 'https://github.com/StatTag/StatWrap/pull/327',
        pr: '#327' ,
        concepts: ['TypeScript', 'GIT', 'Electron', 'React JS']
    },
    {
        project: 'Author Detection from RMarkdown & Quarto Files',
        desc: 'Built a recursive metadata extraction engine for RMarkdown and Quarto files, automating author discovery and unifying the parsing pipeline.',
        type: 'Backend',
        link: 'https://github.com/StatTag/StatWrap/pull/336',
        pr: '#336',
        concepts: ['Recursive Traversal', 'Metadata Extraction', 'Pattern-based Discovery']
    },
    {
        project: 'Asynchronous Webhook Processing with BullMQ',
        desc: 'Migrated synchronous webhooks to a BullMQ background worker, eliminating API bottlenecks and reducing CRUD latency through asynchronous processing.',
        type: 'Backend',
        link: 'https://github.com/geturbackend/urBackend/pull/223',
        pr: '#223',
        concepts: ['Asynchronous Processing', 'BullMQ', 'Queue Architecture', 'Optimization']
    },
    {
        project: 'API Response Standardization Across Backend',
        desc: 'Standardized the backend API contract by centralizing error handling and response structures across all Express controllers and global middleware.',
        type: 'Backend',
        link: 'https://github.com/geturbackend/urBackend/pull/304',
        pr: '#304, #299, #270',
        concepts: ['API Design', 'Middleware Architecture', 'Global Error Handling']
    },
    {
        project: 'Atomic RLS Filter Execution for Deletion Engine',
        desc: 'Optimized deletion workflows by injecting Row Level Security (RLS) checks directly into MongoDB queries, reducing DB round-trips via atomic operations.',
        type: 'Backend',
        link: 'https://github.com/geturbackend/urBackend/pull/232',
        pr: '#232',
        concepts: ['RLS', 'MongoDB Atomic Ops', 'Authorization Architecture']
    },
    {
        project: 'Migrating Legacy Electron Setup to Stable Release',
        desc: 'Upgraded Electron and ecosystem packages, modernizing the app startup lifecycle from legacy initialization to recommended promise-based workflows.',
        type: 'Dependency Migration',
        link: 'https://github.com/StatTag/StatWrap/pull/392',
        pr: '#392',
        concepts: ['Electron', 'Dependency Management', 'Async Patterns']
    },
    {
        project: 'Modernizing Legacy React Components',
        desc: 'Migrated frontend codebase to the latest React version by replacing deprecated defaultProps with ES6 default parameter destructuring across 13 components.',
        type: 'Dependency Migration',
        link: 'https://github.com/StatTag/StatWrap/pull/385',
        pr: '#385',
        concepts: ['React Modernization', 'ES6 Destructuring', 'Legacy Refactoring']
    },
    {
        project: 'Expanding Automated Test Coverage for Inngest Workflows',
        desc: 'Designed unit tests and mock harnesses for Inngest workflow functions, increasing automated coverage across critical execution paths and building reusable utilities to prevent regressions.',
        type: 'Testing',
        link: 'https://github.com/Coder-s-OG-s/MergeShip/pull/232',
        pr: '#232, #120',
        concepts: ['Unit Testing', 'Mock Harness Design', 'Assertion Patterns']
    }
];

const Achievements = () => {
    return (
        <section id="achievements" className="container" style={{ paddingBottom: 'var(--space-2xl)' }}>
            {/* Achievements Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-lg)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: 'var(--space-sm)'
            }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>ACHIEVEMENTS</h2>
                <span style={{ flexGrow: 1, height: '1px', background: 'var(--border-subtle)' }}></span>
                <span style={{ fontFamily: 'monospace', color: 'var(--fg-tertiary)' }}>RECOGNITION</span>
            </div>

            <div style={{ marginBottom: 'var(--space-2xl)', display: 'grid', gap: 'var(--space-md)' }}>
                {achievements.map((item, i) => (
                    <motion.div
                        key={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, margin: "-144px 0px -144px 0px" }}
                        variants={{
                            hidden: { opacity: 0, x: -20, transition: { duration: 0.6, ease: "easeInOut" } },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] } }
                        }}
                        whileHover={{ x: 20 }}
                        style={{
                            borderLeft: '2px solid var(--accent-orange)',
                            paddingLeft: 'var(--space-md)'
                        }}
                    >
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', fontFamily: 'var(--font-display)' }}>{item.title}</h3>
                        <p style={{ color: 'var(--fg-secondary)', lineHeight: '1.5' }}>{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Open Source Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-lg)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: 'var(--space-sm)'
            }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>OPEN SOURCE</h2>
                <span style={{ flexGrow: 1, height: '1px', background: 'var(--border-subtle)' }}></span>
                <span style={{ fontFamily: 'monospace', color: 'var(--fg-tertiary)' }}>COMMUNITY</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-md)' }}>
                {contributions.map((item, i) => (
                    <motion.div
                        key={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, margin: "-144px 0px -144px 0px" }}
                        variants={{
                            hidden: { opacity: 0, y: 20, transition: { duration: 0.6, ease: "easeInOut" } },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] } }
                        }}
                        whileHover={{ 
                            y: -12,
                            background: 'rgba(255,255,255,0.05)',
                            borderColor: 'rgba(255, 85, 0, 0.8)',
                            boxShadow: '0 10px 30px -15px rgba(255,85,0,0.2)'
                        }}
                        style={{
                            padding: 'var(--space-md)',
                            border: '1px solid var(--border-subtle)',
                            background: 'rgba(255,255,255,0.01)',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-sm)',
                            position: 'relative'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <span style={{ 
                                fontSize: '0.75rem', 
                                fontFamily: 'monospace', 
                                color: 'var(--accent-orange)',
                                border: '1px solid rgba(255, 85, 0, 0.3)',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>
                                {item.type}
                            </span>
                            <a 
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ 
                                    fontSize: '0.85rem', 
                                    color: 'var(--fg-tertiary)', 
                                    textDecoration: 'none',
                                    fontFamily: 'monospace',
                                    transition: 'color 0.2s ease, border-color 0.2s ease',
                                    lineHeight: 1,
                                    borderBottom: '1px solid transparent'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = 'var(--accent-orange)';
                                    e.target.style.borderBottomColor = 'var(--accent-orange)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = 'var(--fg-tertiary)';
                                    e.target.style.borderBottomColor = 'transparent';
                                }}
                            >
                                PR {item.pr}
                            </a>
                        </div>

                        <h3 style={{ color: 'var(--fg-primary)', fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginTop: 'var(--space-xs)' }}>
                            {item.project}
                        </h3>
                        
                        <p style={{ color: 'var(--fg-secondary)', lineHeight: '1.6', flexGrow: 1 }}>
                            {item.desc}
                        </p>

                        <div style={{ 
                            marginTop: 'var(--space-sm)', 
                            display: 'flex',
                            gap: 'var(--space-xs)',
                            flexWrap: 'wrap'
                        }}>
                            {item.concepts.map(c => (
                                <span key={c} style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--fg-secondary)',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-subtle)',
                                    padding: '4px 10px',
                                    borderRadius: '12px',
                                    fontFamily: 'monospace'
                                }}>
                                    {c}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Centered Portfolio Button */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-lg)' }}>
                <motion.a 
                    href="https://1drv.ms/w/c/9ff3070b64a6e2d0/IQCHLIPDAlVYR6YTD3w3m3MeAXlwBkUHmtRWfbDcUPaOvEk?e=LdSqrE"
                    target='_blank'
                    whileHover={{ 
                        scale: 1.05, 
                        boxShadow: '0 10px 30px -10px rgba(255, 85, 0, 0.6)' 
                    }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '16px 40px',
                        fontSize: '1.25rem',
                        fontFamily: 'monospace',
                        color: 'var(--bg-primary)',
                        background: 'var(--accent-orange)',
                        border: '1px solid var(--accent-orange)',
                        textDecoration: 'none',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    PORTFOLIO
                </motion.a>
            </div>
        </section>
    );
};

export default Achievements;
