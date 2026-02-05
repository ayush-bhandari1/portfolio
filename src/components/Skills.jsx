import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: 'Frontend',
        skills: ['HTML', 'CSS', 'JS', 'TS', 'React JS', 'Next JS', 'Tailwind CSS']
    },
    {
        title: 'Backend',
        skills: ['Node.js', 'Express.js', 'MongoDB']
    },
    {
        title: 'Tools & Libraries',
        skills: ['Supabase Auth & DB', 'ShadCDN UI', 'Acertinity UI']
    },
    {
        title: 'Platforms',
        skills: ['Netlify', 'Vercel', 'Docker', 'Git & GitHub', 'WSL', 'Postman', 'Bitcoin RPC Command']
    },
    {
        title: 'Software Development',
        skills: ['Full Stack Web-Development', 'API Architecture', 'Secure Auth & RBAC', 'Debugging & Optimization']
    }
];

const Skills = () => {
    return (
        <section id="skills" className="container" style={{ paddingBottom: 'var(--space-2xl)' }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-lg)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: 'var(--space-sm)'
            }}>
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>SKILLS</h2>
                <span style={{ flexGrow: 1, height: '1px', background: 'var(--border-subtle)' }}></span>
                <span style={{ fontFamily: 'monospace', color: 'var(--fg-tertiary)' }}>TECHNICAL_ARSENAL</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {skillCategories.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <h3 style={{
                            fontSize: '1.5rem',
                            color: 'var(--accent-orange)',
                            marginBottom: 'var(--space-md)',
                            fontFamily: 'var(--font-display)'
                        }}>
                            {category.title}
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                            {category.skills.map(skill => (
                                <span key={skill} style={{
                                    padding: '8px 16px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    color: 'var(--fg-primary)'
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
