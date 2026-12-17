import { motion } from 'framer-motion';

const projects = [
    {
        id: '01',
        title: 'DualGuard',
        desc: 'Go distributed dual-write consistency & chaos-testing framework eliminating Postgres-to-Kafka dual-writes via atomic pgx.Tx outbox staging, FOR UPDATE SKIP LOCKED workers, and Toxiproxy/SIGKILL verification (8,877 events/sec, 0 discrepancy).',
        tags: ['Go', 'PostgreSQL', 'Kafka', 'Toxiproxy', 'OpenTelemetry'],
        repo: 'https://github.com/Ayush4958/dualguard',
    },
    {
        id: '02',
        title: 'NIP-87 Federation Discovery',
        desc: 'End-to-end Nostr NIP-87 federation discovery stack in fedimint-sdk: event types & parsers, native/WASM relay query client, and cross-language UniFFI bindings for Android and iOS.',
        tags: ['Rust', 'UniFFI', 'Nostr', 'WASM', 'TypeScript'],
        repo: 'https://github.com/fedimint/fedimint-sdk/pull/471',
    },
    {
        id: '03',
        title: 'CEL Admission Controller',
        desc: 'Resolved cluster bootstrap deadlocks in kubernetes-sigs/node-readiness-controller using in-tree MutatingAdmissionPolicy CEL rules to auto-inject infrastructure DaemonSet tolerations without webhook deadlocks.',
        tags: ['Go', 'Kubernetes', 'CEL', 'Helm', 'Admission Control'],
        repo: 'https://github.com/kubernetes-sigs/node-readiness-controller/pull/494',
    }
];

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-200px 0px -200px 0px" }}
            variants={{
                hidden: { 
                    opacity: 0, 
                    y: 30, 
                    transition: { duration: 0.6, ease: "easeInOut" } 
                },
                visible: { 
                    opacity: 1, 
                    y: 0, 
                    transition: { duration: 0.6, delay: index * 0.1, ease: [0.2, 0.8, 0.2, 1] } 
                }
            }}
            whileHover={{ 
                y: -15, 
                borderColor: 'var(--accent-orange)',
                boxShadow: '0 15px 40px -10px rgba(255,85,0,0.3)'
            }}
            style={{
                border: '1px solid var(--border-subtle)',
                padding: 'var(--space-md)',
                background: 'rgba(255,255,255,0.02)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-sm)',
                transition: 'border-color 0.3s ease'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>{project.title}</h3>
                <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        fontFamily: 'monospace',
                        color: 'var(--accent-orange)',
                        whiteSpace: 'nowrap',
                        borderBottom: '1px solid transparent',
                        transition: 'border-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderBottomColor = 'var(--accent-orange)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderBottomColor = 'transparent'; }}
                >
                    // {project.id} ↗
                </a>
            </div>

            <p style={{ color: 'var(--fg-secondary)', lineHeight: '1.4' }}>{project.desc}</p>

            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)', display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                {project.tags.map(tag => (
                    <span key={tag} style={{
                        fontSize: '0.75rem',
                        border: '1px solid var(--fg-tertiary)',
                        padding: '2px 8px',
                        borderRadius: '12px'
                    }}>
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    )
}

const Projects = () => {
    return (
        <section id="projects" className="container" style={{ paddingBottom: 'var(--space-2xl)' }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-lg)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: 'var(--space-sm)'
            }}>
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>WORKS</h2>
                <span style={{ flexGrow: 1, height: '1px', background: 'var(--border-subtle)' }}></span>
                <span style={{ fontFamily: 'monospace', color: 'var(--fg-tertiary)' }}>SELECTED_PROJECTS</span>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--space-md)'
            }}>
                {projects.map((p, index) => (
                    <ProjectCard key={p.id} project={p} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
