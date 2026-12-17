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
        project: 'In-Tree CEL MutatingAdmissionPolicy',
        desc: 'Resolved cluster node-join bootstrap deadlocks in kubernetes-sigs/node-readiness-controller using CEL MutatingAdmissionPolicy rules to inject DaemonSet tolerations.',
        type: 'Cloud Native',
        link: 'https://github.com/kubernetes-sigs/node-readiness-controller/pull/494',
        pr: '#494',
        concepts: ['Go', 'Kubernetes', 'CEL', 'Admission Control']
    },
    {
        project: 'NodeReconciler State Fix & E2E Tests',
        desc: 'Eliminated a NodeReconciler status state leak where transient evaluation failures persisted in Status.FailedNodes, and added E2E coverage for finalizer cleanup.',
        type: 'Cloud Native',
        link: 'https://github.com/kubernetes-sigs/node-readiness-controller/pull/381',
        pr: '#381, #359',
        concepts: ['Go', 'Reconcilers', 'E2E Testing', 'Kubernetes']
    },
    {
        project: 'Helm Webhook caBundle & Multi-Zone HA',
        desc: 'Hardened Kubernetes Helm deployments with explicit webhook caBundle injection when cert-manager is disabled and multi-zone topologySpreadConstraints.',
        type: 'Cloud Native',
        link: 'https://github.com/kubernetes-sigs/node-readiness-controller/pull/470',
        pr: '#470, #437',
        concepts: ['Helm', 'High Availability', 'Webhooks', 'TLS']
    },
    {
        project: 'Context Propagation in Velero Core',
        desc: 'Refactored context.Context propagation across core Kubernetes Secret and Namespace utilities in velero-io/velero to preserve cancellation signals and tracing.',
        type: 'Cloud Native',
        link: 'https://github.com/velero-io/velero/pull/10385',
        pr: '#10385',
        concepts: ['Go', 'Velero', 'context.Context', 'Kubernetes']
    },
    {
        project: 'Nostr NIP-87 Discovery & UniFFI Bindings',
        desc: 'Built end-to-end Nostr NIP-87 federation discovery in fedimint-sdk: event parsers, native/WASM relay clients, and UniFFI mobile APIs.',
        type: 'Bitcoin / L2',
        link: 'https://github.com/fedimint/fedimint-sdk/pull/471',
        pr: '#470, #471, #472',
        concepts: ['Rust', 'UniFFI', 'Nostr', 'WASM']
    },
    {
        project: 'SHA-256 Binary & Release Verification',
        desc: 'Replaced stubbed binary verification with real SHA-256 checksum checks in fedimint-sdk and built @fedimint/sdk-web release tarball verification.',
        type: 'Security',
        link: 'https://github.com/fedimint/fedimint-sdk/pull/321',
        pr: '#321, #324, #501',
        concepts: ['SHA-256', 'Supply Chain', 'TypeScript', 'Nix']
    },
    {
        project: 'Consensus Facade & Scanner Timeouts',
        desc: 'Implemented durable federation metadata storage and consensus projection facades in fedimint-sdk, and separated network vs CPU timeouts in walletv2.',
        type: 'Bitcoin / L2',
        link: 'https://github.com/fedimint/fedimint-sdk/pull/389',
        pr: '#389, #428',
        concepts: ['Rust', 'Storage', 'Consensus', 'Failure Isolation']
    },
    {
        project: 'Replay Determinism & Security Audits',
        desc: 'Fixed >= 2^53 JSON integer divergence and built credential redaction filters in Trajectory-IR; led 48+ peer reviews on TOCTOU CWE-367 and Scorecard pinning.',
        type: 'Security',
        link: 'https://github.com/Coder-s-OG-s/Trajectory-IR/pull/510',
        pr: '#510, #356',
        concepts: ['Security Reviews', 'CWE-367', 'OpenSSF Scorecard', 'Determinism']
    },
    {
        project: '50x Search Cache & 10k AST Circuit Breaker',
        desc: 'Hardened SearchService query caching with race guards for a 50x speedup and decoupled O(N * H) AST parsing with a 10k-file circuit breaker in StatWrap.',
        type: 'Performance',
        link: 'https://github.com/StatTag/StatWrap/pull/479',
        pr: '#479, #446',
        concepts: ['Caching', 'Concurrency', 'AST Parsing', 'Circuit Breaker']
    },
    {
        project: 'BullMQ Rate Limiter & Atomic RLS Engine',
        desc: 'Built sliding-window BullMQ worker rate limiting, async webhook offloading, PAT auth (#336), and atomic Row-Level Security deletions in urBackend.',
        type: 'Backend',
        link: 'https://github.com/geturbackend/urBackend/pull/346',
        pr: '#346, #223, #232',
        concepts: ['BullMQ', 'Rate Limiting', 'RLS', 'MongoDB']
    },
    {
        project: 'Docker Socket Resilience in Stratum V2 UI',
        desc: 'Hardened Docker daemon orchestration edge cases and surfaced contextual connection-failure diagnostics in stratum-mining/sv2-ui.',
        type: 'Bitcoin / Mining',
        link: 'https://github.com/stratum-mining/sv2-ui/pull/283',
        pr: '#283, #273',
        concepts: ['Stratum V2', 'Docker', 'Error Diagnostics', 'Observability']
    },
    {
        project: 'Centralized DLQ & Inngest Test Harnesses',
        desc: 'Implemented a centralized Dead Letter Queue with manual retry triggers and built deterministic unit test harnesses for Inngest workflows in MergeShip.',
        type: 'Testing',
        link: 'https://github.com/Coder-s-OG-s/MergeShip/pull/541',
        pr: '#541, #232',
        concepts: ['DLQ', 'Inngest', 'Unit Testing', 'Mock Harnesses']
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
