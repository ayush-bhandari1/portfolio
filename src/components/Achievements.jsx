import { motion } from 'framer-motion';

const achievements = [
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
        project: 'Bitcoin Keeper Community',
        desc: 'Improved project documentation and visual structure, enhancing onboarding and developer experience.'
    },
    {
        project: 'AsyncAPI Website',
        desc: 'Fixed frontend rendering bugs for empty data arrays, ensuring predictable UI behavior.'
    },
    {
        project: 'KubeStellar (CNCF)',
        desc: 'Resolved UI overlap issues improving form usability and visual consistency.'
    },
    {
        project: 'AsyncAPI Repository',
        desc: 'Identified and reported Tailwind CSS typo and animation consistency issues.'
    },
    {
        project: 'UI Enhancements (AsyncAPI)',
        desc: 'Raised feature enhancement proposals for more interactive and dynamic interfaces.'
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
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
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
                        whileHover={{ background: 'rgba(255,255,255,0.02)' }}
                        style={{
                            padding: 'var(--space-md)',
                            border: '1px solid var(--border-subtle)'
                        }}
                    >
                        <h3 style={{ color: 'var(--accent-orange)', marginBottom: 'var(--space-sm)', fontFamily: 'monospace' }}>{item.project}</h3>
                        <p style={{ color: 'var(--fg-secondary)', lineHeight: '1.4' }}>{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Achievements;
