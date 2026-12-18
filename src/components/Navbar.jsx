import { motion } from 'framer-motion';

const navItems = [
    { name: 'OPEN SOURCE', id: 'open-source' },
    // { name: 'PROJECTS', id: 'projects' },
    { name: 'SKILLS', id: 'skills' },
    { name: 'ACHIEVEMENTS', id: 'achievements' },
];

const Navbar = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'circOut' }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                padding: 'var(--space-md)',
                background: 'rgba(5, 5, 5, 0.8)',
                backdropFilter: 'blur(10px)',
                zIndex: 100,
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'center' // Centered nav as per modern aesthetic
            }}
        >
            <ul style={{
                display: 'flex',
                gap: 'var(--space-lg)',
                listStyle: 'none',
                margin: 0,
                padding: 0
            }}>
                {navItems.map((item) => (
                    <li key={item.name}>
                        <button
                            onClick={() => scrollToSection(item.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--fg-secondary)',
                                fontFamily: 'var(--font-display)',
                                fontSize: '0.9rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--fg-secondary)'}
                        >
                            {item.name}
                        </button>
                    </li>
                ))}
            </ul>
        </motion.nav>
    );
};

export default Navbar;
