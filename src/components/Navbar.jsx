import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('about');
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    // Exact requested navigation links
    const navItems = [
        { id: 'about', label: 'Home' },
        { id: 'projects', label: 'Projects' },
        { id: 'skills', label: 'Skills' },
        { id: 'achievements', label: 'Achievements' },
        { id: 'contact', label: 'Contact' },
    ];

    // ScrollSpy + Progress: Automatically update active link and scroll progress
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 250;
            
            // Calculate scroll progress
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
            setScrollProgress(progress);
            setIsScrolled(window.scrollY > 50);

            for (let i = navItems.length - 1; i >= 0; i--) {
                const section = document.getElementById(navItems[i].id);
                if (section) {
                    const top = section.offsetTop;
                    const height = section.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(navItems[i].id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setActiveSection(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-2 sm:top-5 inset-x-0 z-50 flex justify-center px-2 pointer-events-none"
        >
            {/* Pure Floating Glass Navigation Capsule */}
            <div className={`pointer-events-auto relative px-2 sm:px-4 py-1.5 rounded-full max-w-[96vw] bg-[#120e1a]/90 backdrop-blur-2xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(255,0,60,0.25)] flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'shadow-[0_12px_40px_rgba(0,0,0,0.9),0_0_30px_rgba(255,0,60,0.35)]' : ''
            }`}>

                {/* Scroll Progress Bar */}
                <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#1a1a2e]/50 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-[#800020] via-[#ff003c] to-[#f43f5e] rounded-full"
                        style={{ width: `${scrollProgress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                {/* Navigation Links */}
                <nav className="flex items-center justify-center gap-1 sm:gap-2 max-w-[92vw] overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`relative px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold transition-all duration-300 whitespace-nowrap flex-shrink-0 flex flex-col items-center justify-center ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                <span className="pb-1">{item.label}</span>

                                {/* Animated Red Line Indicator */}
                                {isActive && (
                                    <motion.span
                                        layoutId="navIndicator"
                                        className="absolute bottom-0.5 left-2 right-2 h-[2px] bg-[#ff003c] rounded-full shadow-[0_0_8px_#ff003c]"
                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </nav>

            </div>
        </motion.header>
    );
};

export default Navbar;
