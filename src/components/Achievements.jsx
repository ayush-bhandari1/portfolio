import { motion } from 'framer-motion';

const achievements = [
    {
        title: 'Summer of Bitcoin 2026 (Developer Track)',
        desc: 'Selected participant in the Developer Track, contributing to Bitcoin and Layer-2 open-source infrastructure across Fedimint SDK and Stratum V2.'
    },
    {
        title: 'Smart India Hackathon 2026 — Internal Winner',
        desc: 'Internal winner; led system architecture, backend engineering, and end-to-end delivery across a multidisciplinary team.'
    },
    {
        title: 'Polaris Fellowship (Round 2)',
        desc: 'Advanced to Round 2 of the Polaris Fellowship on systems engineering and open-source track record.'
    },
    {
        title: 'Open Source Connect India 2026 — Mentor',
        desc: 'Selected as a Mentor to guide contributors through production open-source workflows, architecture decisions, and PR reviews.'
    },
    {
        title: 'GirlScript Summer of Code (GSSoC) \'26',
        desc: 'Selected open-source contributor; delivered backend, testing, and architectural improvements across partner repositories.'
    },
    {
        title: 'Bitshala Cohort (LBTC & Lightning Network)',
        desc: 'Selected participant. Gained hands-on exposure to Bitcoin protocol, Lightning Network, and real-world development workflows.'
    }
];

const contributions = [
    {
        project: 'Fedimint (fedimint)',
        desc: 'Built end-to-end Nostr NIP-87 federation discovery across Rust, WASM, and UniFFI mobile bindings, durable metadata storage, SHA-256 binary/tarball verification, and single-ABI Android Nix targets.',
        type: 'Bitcoin / L2',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3Afedimint',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/fedimint.md',
        pr: 'PRs ↗',
        concepts: ['Rust', 'UniFFI', 'Nostr NIP-87', 'Nix', 'SHA-256']
    },
    {
        project: 'CNCF (Kubernetes SIGs & Velero)',
        desc: 'Resolved cluster bootstrap deadlocks in node-readiness-controller with in-tree MutatingAdmissionPolicy CEL rules, fixed NodeReconciler FailedNodes state leaks, hardened Helm HA, and refactored context.Context in Velero.',
        type: 'Cloud Native',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3Akubernetes-sigs+org%3Avelero-io+org%3Aheadlamp-k8s',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/cncf.md',
        pr: 'PRs ↗',
        concepts: ['Go', 'Kubernetes', 'CEL', 'Helm', 'Velero']
    },
    {
        project: 'Trajectory-IR (Coder-s-OG-s)',
        desc: 'Fixed >= 2^53 JSON integer replay divergence and credential/trace redaction filters, and conducted 48+ peer security reviews covering TOCTOU CWE-367, zip-bomb limits, SQLite lock contention, and OpenSSF Scorecard.',
        type: 'Security',
        link: 'https://github.com/Coder-s-OG-s/Trajectory-IR/pulls?q=is%3Apr+author%3AAyush4958',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/coder-s-ogs.md',
        pr: 'PRs ↗',
        concepts: ['CWE-367', 'OpenSSF Scorecard', 'Determinism', 'Security Reviews']
    },
    {
        project: 'MergeShip (Coder-s-OG-s)',
        desc: 'Implemented a centralized Dead Letter Queue (DLQ) with manual retry triggers, built deterministic unit test harnesses for Inngest background workflows, and added action authorization and CI telemetry.',
        type: 'Backend / Testing',
        link: 'https://github.com/Coder-s-OG-s/MergeShip/pulls?q=is%3Apr+author%3AAyush4958',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/coder-s-ogs.md',
        pr: 'PRs ↗',
        concepts: ['DLQ', 'Inngest', 'Unit Testing', 'Mock Harnesses']
    },
    {
        project: 'StatWrap (StatTag)',
        desc: 'Achieved a 50x search query speedup via race-safe caching, decoupled O(N * H) AST parsing with a 10k-file circuit breaker, added Rust/Go/SQL/Java parsers, and led Electron/React migrations.',
        type: 'Performance',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3AStatTag',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/statwrap.md',
        pr: 'PRs ↗',
        concepts: ['Caching', 'AST Parsing', 'Circuit Breaker', 'Electron']
    },
    {
        project: 'urBackend (geturbackend)',
        desc: 'Implemented sliding-window BullMQ worker rate limiting, asynchronous webhook queue offloading, Personal Access Token auth, API error standardization, and atomic RLS deletion cascading.',
        type: 'Backend',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3Ageturbackend',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/urbackend.md',
        pr: 'PRs ↗',
        concepts: ['BullMQ', 'Rate Limiting', 'RLS', 'MongoDB', 'API Design']
    },
    {
        project: 'Stratum V2 (stratum-mining)',
        desc: 'Hardened Docker daemon socket timeout handling and orchestration edge cases, centralized UI error states, and added log severity diagnostics in sv2-ui.',
        type: 'Bitcoin / Mining',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3Astratum-mining',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/bitcoin-ecosystem.md',
        pr: 'PRs ↗',
        concepts: ['Stratum V2', 'Docker', 'Error Diagnostics', 'Observability']
    },
    {
        project: 'Processing Foundation (processing)',
        desc: 'Fixed static p5.Vector Friendly Error System bindings, documented accessibility best practices, localized v2 docs, and reviewed AST transpiler and pixel-loop performance PRs in p5.js.',
        type: 'Open Source',
        link: 'https://github.com/pulls?q=is%3Apr+author%3AAyush4958+org%3Aprocessing',
        docLink: 'https://github.com/Ayush4958/Ayush4958/blob/main/processing.md',
        pr: 'PRs ↗',
        concepts: ['JavaScript', 'AST Reviews', 'Performance', 'Accessibility']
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
                            <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center' }}>
                                {item.docLink && (
                                    <a 
                                        href={item.docLink}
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
                                        DOCS ↗
                                    </a>
                                )}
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
                                    {item.pr}
                                </a>
                            </div>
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

            {/* Centered GitHub & OSS Directory Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', flexWrap: 'wrap', marginTop: 'var(--space-lg)' }}>
                <motion.a 
                    href="https://github.com/Ayush4958"
                    target='_blank'
                    rel="noopener noreferrer"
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
                    GITHUB ↗
                </motion.a>
                <motion.a 
                    href="https://github.com/Ayush4958/Ayush4958"
                    target='_blank'
                    rel="noopener noreferrer"
                    whileHover={{ 
                        scale: 1.05,
                        borderColor: 'var(--accent-orange)',
                        color: 'var(--accent-orange)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '16px 32px',
                        fontSize: '1.1rem',
                        fontFamily: 'monospace',
                        color: 'var(--fg-primary)',
                        background: 'transparent',
                        border: '1px solid var(--border-subtle)',
                        textDecoration: 'none',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    OSS INDEX ↗
                </motion.a>
            </div>
        </section>
    );
};

export default Achievements;
