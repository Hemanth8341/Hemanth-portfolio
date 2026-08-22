import { useState, useEffect } from 'react';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('about');

    // Exact requested navigation links
    const navItems = [
        { id: 'about', label: 'Home' },
        { id: 'projects', label: 'Projects' },
        { id: 'skills', label: 'Skills' },
        { id: 'achievements', label: 'Achievements' },
        { id: 'contact', label: 'Contact' },
    ];

    // ScrollSpy: Automatically update active link thin red line based on current scroll position
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 250;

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
        <header className="fixed top-2 sm:top-5 left-1/2 transform -translate-x-1/2 z-50 w-[96%] max-w-fit">
            {/* Pure Floating Glass Navigation Capsule (100% Visible on Mobile & Desktop) */}
            <div className="relative px-2 sm:px-4 py-1.5 rounded-full bg-[#120e1a]/90 backdrop-blur-2xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(255,0,60,0.25)] flex items-center justify-center">
                
                {/* Navigation Links Directly Visible on Mobile & Desktop */}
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

                                {/* Thin Sleek Red Line Indicator directly under active section title */}
                                {isActive && (
                                    <span className="absolute bottom-0.5 left-2 right-2 h-[2px] bg-[#ff003c] rounded-full shadow-[0_0_8px_#ff003c] transition-all duration-300"></span>
                                )}
                            </button>
                        );
                    })}
                </nav>

            </div>
        </header>
    );
};

export default Navbar;
