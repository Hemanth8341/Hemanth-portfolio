import { useEffect, useState } from 'react';

const CursorGlow = () => {
    const [position, setPosition] = useState({ x: -100, y: -100 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [isVisible]);

    // Don't render on mobile/touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
        return null;
    }

    return (
        <div
            className="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-500"
            style={{ opacity: isVisible ? 1 : 0 }}
        >
            {/* Large outer glow */}
            <div
                className="absolute w-[500px] h-[500px] rounded-full"
                style={{
                    left: position.x - 250,
                    top: position.y - 250,
                    background: 'radial-gradient(circle, rgba(255, 0, 60, 0.06) 0%, rgba(255, 0, 60, 0.02) 40%, transparent 70%)',
                    transition: 'left 0.3s cubic-bezier(0.16, 1, 0.3, 1), top 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
            />
            {/* Inner bright dot */}
            <div
                className="absolute w-[200px] h-[200px] rounded-full"
                style={{
                    left: position.x - 100,
                    top: position.y - 100,
                    background: 'radial-gradient(circle, rgba(255, 0, 60, 0.12) 0%, rgba(255, 0, 60, 0.04) 50%, transparent 70%)',
                    transition: 'left 0.15s cubic-bezier(0.16, 1, 0.3, 1), top 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
            />
        </div>
    );
};

export default CursorGlow;

