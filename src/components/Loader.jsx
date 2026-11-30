import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 1250;
        const start = performance.now();
        let frameId;

        const tick = (now) => {
            const elapsed = now - start;
            const ratio = Math.min(elapsed / duration, 1);
            // Smooth ease-out cubic curve
            const eased = 1 - Math.pow(1 - ratio, 3);
            setProgress(Math.round(eased * 100));
            if (ratio < 1) {
                frameId = requestAnimationFrame(tick);
            }
        };

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050508] text-white px-6 overflow-hidden select-none"
        >
            {/* Subtle ambient crimson spotlight */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle at 50% 50%, rgba(255, 0, 60, 0.16) 0%, rgba(128, 0, 32, 0.06) 35%, rgba(5, 5, 8, 1) 70%)'
                }}
            />

            {/* Subtle grid overlay matching portfolio aesthetic */}
            <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(255, 0, 60, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 0, 60, 0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 75%)',
                    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 75%)'
                }}
            />

            <div className="relative z-10 w-full max-w-xs sm:max-w-sm flex flex-col items-center text-center gap-6 sm:gap-7">
                {/* Circular HR Emblem with Full Rotating Circle Loader */}
                <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center"
                >
                    {/* Soft outer circular glow */}
                    <div className="absolute inset-0 rounded-full bg-[#ff003c]/10 blur-xl animate-pulse" />

                    {/* Full Rotating Gradient Circle Ring */}
                    <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 w-full h-full drop-shadow-[0_0_12px_rgba(255,0,60,0.65)]"
                        viewBox="0 0 100 100"
                    >
                        <defs>
                            <linearGradient id="loaderCircleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#ff003c" stopOpacity="1" />
                                <stop offset="50%" stopColor="#f43f5e" stopOpacity="0.85" />
                                <stop offset="100%" stopColor="#ff003c" stopOpacity="0.15" />
                            </linearGradient>
                        </defs>
                        {/* Full unbroken circle */}
                        <circle
                            cx="50"
                            cy="50"
                            r="46"
                            fill="none"
                            stroke="url(#loaderCircleGrad)"
                            strokeWidth="3"
                        />
                    </motion.svg>

                    {/* Inner Counter-Rotating Full Circle */}
                    <motion.svg
                        animate={{ rotate: -360 }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]"
                        viewBox="0 0 100 100"
                    >
                        <defs>
                            <linearGradient id="loaderInnerGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                                <stop offset="50%" stopColor="#ff003c" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#ff003c" stopOpacity="0.05" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="url(#loaderInnerGrad)"
                            strokeWidth="1.5"
                        />
                    </motion.svg>

                    {/* Center Circular Glass HR Badge */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0c0914]/95 backdrop-blur-xl border border-[#ff003c]/50 shadow-[0_0_25px_rgba(255,0,60,0.45),inset_0_0_12px_rgba(255,0,60,0.2)] flex items-center justify-center">
                        <span className="font-black text-lg sm:text-xl tracking-tight bg-gradient-to-br from-white via-slate-100 to-[#ff003c] bg-clip-text text-transparent">
                            HR
                        </span>
                    </div>
                </motion.div>

                {/* Clean Responsive Typography */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="space-y-1.5"
                >
                    <h1 className="text-base sm:text-xl font-black tracking-[0.18em] uppercase text-white">
                        B. HEMANTH REDDY
                    </h1>
                    <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#f43f5e]">
                        Loading Hemanth&apos;s Portfolio
                    </p>
                </motion.div>

                {/* Sleek Progress Bar + Percentage */}
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    className="w-full max-w-[220px] sm:max-w-[260px] space-y-2"
                >
                    <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#800020] via-[#ff003c] to-[#f43f5e] rounded-full shadow-[0_0_12px_rgba(255,0,60,0.85)] transition-[width] duration-75 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 tracking-widest">
                        <span>INITIALIZING</span>
                        <span className="text-[#f43f5e] font-bold">{progress}%</span>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Loader;
