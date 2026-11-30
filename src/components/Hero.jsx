import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';
import Typewriter from './Typewriter';
import AnimatedCounter from './AnimatedCounter';

const ParticleField = lazy(() => import('./ParticleField'));

const Hero = ({ profile = {} }) => {
    const roles = [
        "AI/ML ENGINEER",
        "FULL-STACK DEVELOPER",
        "DSA TRAINER",
        "LLM ARCHITECT",
    ];

    return (
        <section id="about" className="relative min-h-screen w-full bg-[#050508] overflow-hidden flex flex-col justify-between p-3 sm:p-6 md:p-8">
            {/* Three.js Particle Background */}
            <Suspense fallback={null}>
                <ParticleField />
            </Suspense>

            {/* Dark Red Radial Vignette Overlay */}
            <div
                className="absolute inset-0 z-[1] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at 50% 30%, rgba(160, 0, 30, 0.35) 0%, rgba(60, 0, 12, 0.2) 55%, rgba(5, 5, 8, 0.95) 90%)'
                }}
            />

            {/* DESKTOP BACKGROUND TEXT: PORTFOLIO */}
            <div className="hidden lg:flex absolute top-[25%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-[2] pointer-events-none select-none justify-center items-center overflow-hidden">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.8, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[15vw] font-black tracking-tighter leading-none uppercase w-full"
                    style={{
                        fontFamily: "'Outfit', sans-serif",
                        color: '#8b001a',
                        transform: 'scaleY(1.7)'
                    }}
                >
                    PORTFOLIO
                </motion.h1>
            </div>

            {/* DESKTOP CENTERED PORTRAIT CUTOUT */}
            <div className="hidden lg:flex absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[620px] h-[84%] z-10 pointer-events-none justify-center items-end opacity-100 transition-opacity duration-300">
                <motion.img
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    src="/assets/images/my-photo-landing.png"
                    alt={profile.name || "B. Hemanth Reddy"}
                    className="w-auto h-full object-contain object-bottom drop-shadow-[0_-15px_45px_rgba(128,0,32,0.6)]"
                />
                <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-[#050508] to-transparent" />
            </div>

            {/* MOBILE & TABLET STACKED LAYOUT (< lg) */}
            <div className="lg:hidden relative z-20 w-full pt-20 sm:pt-24 space-y-6">

                {/* 1. PORTFOLIO Title */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full text-center py-2 select-none"
                >
                    <h1
                        className="text-[16vw] sm:text-[14vw] font-black tracking-tighter leading-none uppercase w-full"
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            color: '#8b001a',
                            opacity: 0.85
                        }}
                    >
                        PORTFOLIO
                    </h1>
                </motion.div>

                {/* 2. Pure Seamless Portrait Cutout */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full flex justify-center py-0"
                >
                    <img
                        src="/assets/images/my-photo-landing.png"
                        alt={profile.name || "B. Hemanth Reddy"}
                        className="w-auto h-[320px] sm:h-[390px] object-contain mx-auto"
                        style={{
                            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 95%)',
                            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 95%)'
                        }}
                    />
                </motion.div>

                {/* 3. Hello I'm Container with Zoom Hover */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.04, y: -6, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                    transition={{ duration: 0.35 }}
                    className="bg-[#0c0914]/90 backdrop-blur-xl p-5 rounded-2xl border border-[#ff003c]/30 shadow-[0_4px_25px_rgba(255,0,60,0.15)] space-y-3 cursor-pointer"
                >
                    <div className="space-y-1">
                        <h3 className="font-cursive text-[#ff003c] text-3xl font-normal leading-none">
                            Hello, I'm
                        </h3>
                        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tighter uppercase leading-tight whitespace-nowrap">
                            B. HEMANTH REDDY
                        </h1>
                        <h2 className="text-lg font-black tracking-tighter uppercase leading-none pt-1">
                            <Typewriter
                                words={roles}
                                speed={80}
                                deleteSpeed={40}
                                pauseTime={2500}
                                className="text-[#f43f5e]"
                            />
                        </h2>
                    </div>

                    <p className="text-xs text-slate-200 font-normal leading-relaxed pt-1">
                        I design and build intelligent digital systems that are data-driven, highly optimized, and built to solve complex problems. I craft scalable AI solutions that connect and convert.
                    </p>

                    <div className="inline-flex items-center gap-2 text-[11px] font-bold text-slate-200 uppercase tracking-widest pt-2 border-t border-[#ff003c]/20 w-full">
                        <i className="bi bi-geo-alt-fill text-[#ff003c] text-sm" />
                        BASED IN HYDERABAD, INDIA
                    </div>

                    <div className="flex gap-3 pt-4 w-full">
                        <a
                            href="/assets/docs/Hemanth_Reddy_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 bg-transparent border border-[#ff003c]/40 text-slate-200 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white transition-all"
                        >
                            <i className="bi bi-file-earmark-text" /> View Resume
                        </a>
                        <a
                            href="/assets/docs/Hemanth_Reddy_Resume.pdf"
                            download="B_Hemanth_Reddy_Resume.pdf"
                            className="flex-1 py-2.5 bg-[#ff003c] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white hover:text-[#050508] transition-all shadow-md"
                        >
                            <i className="bi bi-download" /> Download
                        </a>
                    </div>
                </motion.div>

                {/* 4. Turning Complex Algorithms Container & Pillars with Zoom Hover */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.04, y: -6, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                    transition={{ duration: 0.35, delay: 0.1 }}
                    className="bg-[#0c0914]/90 backdrop-blur-xl p-5 rounded-2xl border border-[#ff003c]/30 shadow-[0_4px_25px_rgba(255,0,60,0.15)] space-y-4 cursor-pointer"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-9 h-9 rounded-full border border-[#ff003c] flex items-center justify-center text-[#ff003c] text-lg font-light bg-[#ff003c]/10">
                            +
                        </div>
                        <p className="text-xs text-slate-200 font-medium leading-snug">
                            Turning complex algorithms into powerful digital experiences.
                        </p>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[#ff003c]/20 text-xs font-bold text-slate-200">
                        <div className="flex items-center gap-3">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>AI & LLM Integration</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>Full-Stack Architecture</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>Scalable RAG Systems</span>
                        </div>
                    </div>
                </motion.div>

                {/* 5. Stats Counter Card (Mobile & Tablet) */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.03, y: -4, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                    className="bg-[#0c0914]/90 backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-[#ff003c]/30 shadow-[0_4px_25px_rgba(255,0,60,0.15)] cursor-pointer"
                >
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 items-center">
                        <AnimatedCounter end={11} suffix="+" label="Projects" />
                        <AnimatedCounter end={4} suffix="+" label="Internships" />
                        <AnimatedCounter end={120} suffix="+" label="Students Trained" />
                    </div>
                </motion.div>

            </div>

            {/* DESKTOP BEHANCE GRID LAYOUT (lg:) */}
            <div className="hidden lg:grid relative z-20 w-full max-w-[98%] mx-auto grid-cols-12 gap-6 my-auto pt-72 pb-4 items-start">

                {/* Left Column: Greeting, Name, Role, Bio, Location */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="col-span-6 space-y-3 text-left pl-4"
                >
                    <div className="space-y-1">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="font-cursive text-[#ff003c] text-5xl font-normal leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
                        >
                            Hello, I'm
                        </motion.h3>
                        <motion.h1
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="text-5xl font-black text-white tracking-tighter uppercase leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] whitespace-nowrap"
                        >
                            B. HEMANTH REDDY
                        </motion.h1>
                        <motion.h2
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 1 }}
                            className="text-4xl font-black tracking-tighter uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] leading-none pt-1"
                        >
                            <Typewriter
                                words={roles}
                                speed={80}
                                deleteSpeed={40}
                                pauseTime={2500}
                                className="text-[#f43f5e]"
                            />
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="text-sm text-slate-200 font-normal max-w-md leading-relaxed drop-shadow-md pt-1"
                    >
                        I design and build intelligent digital systems that are data-driven, highly optimized, and built to solve complex problems. I craft scalable AI solutions that connect and convert.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1.4 }}
                        className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-widest pt-2"
                    >
                        <i className="bi bi-geo-alt-fill text-[#ff003c] text-base" />
                        BASED IN HYDERABAD, INDIA
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.6 }}
                        className="flex gap-4 pt-6"
                    >
                        <a
                            href="/assets/docs/Hemanth_Reddy_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-7 py-3 bg-transparent border border-[#ff003c]/50 text-slate-200 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2.5 hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white transition-all"
                        >
                            <i className="bi bi-file-earmark-text text-sm" /> View Resume
                        </a>
                        <a
                            href="/assets/docs/Hemanth_Reddy_Resume.pdf"
                            download="B_Hemanth_Reddy_Resume.pdf"
                            className="px-7 py-3 bg-[#ff003c] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2.5 hover:bg-white hover:text-[#050508] transition-all shadow-lg"
                        >
                            <i className="bi bi-download text-sm" /> Download
                        </a>
                    </motion.div>
                </motion.div>

                {/* Right Column: Plus Tagline & Straight Aligned Bullets with Zoom Hover */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                    className="col-span-5 col-start-8 space-y-4 flex flex-col justify-start items-end text-left pr-4"
                >
                    {/* Circle plus tagline box */}
                    <motion.div
                        whileHover={{ scale: 1.05, y: -6, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-4 bg-[#0a0810]/90 p-4 rounded-2xl border border-[#ff003c]/30 max-w-[340px] w-full backdrop-blur-xl shadow-[0_0_20px_rgba(255,0,60,0.25)] cursor-pointer"
                    >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full border border-[#ff003c] flex items-center justify-center text-[#ff003c] text-xl font-light bg-[#ff003c]/10">
                            +
                        </div>
                        <p className="text-sm text-slate-200 font-medium leading-snug text-left">
                            Turning complex algorithms into powerful digital experiences.
                        </p>
                    </motion.div>

                    {/* Feature Bullets */}
                    <motion.div
                        whileHover={{ scale: 1.05, y: -6, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-[340px] space-y-3 bg-[#0a0810]/90 p-4 rounded-2xl border border-[#ff003c]/30 backdrop-blur-xl shadow-lg cursor-pointer text-left"
                    >
                        <div className="flex items-center gap-3 text-sm font-bold text-slate-200">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>AI & LLM Integration</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-slate-200">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>Full-Stack Architecture</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-slate-200">
                            <span className="text-[#ff003c] text-base font-light">+</span>
                            <span>Scalable RAG Systems</span>
                        </div>
                    </motion.div>

                    {/* Stats Counter Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        whileHover={{ scale: 1.05, y: -6, boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", borderColor: "#ff003c" }}
                        className="w-full max-w-[340px] bg-[#0a0810]/90 p-4 rounded-2xl border border-[#ff003c]/30 backdrop-blur-xl shadow-lg cursor-pointer"
                    >
                        <div className="grid grid-cols-3 gap-2">
                            <AnimatedCounter end={11} suffix="+" label="Projects" />
                            <AnimatedCounter end={4} suffix="+" label="Internships" />
                            <AnimatedCounter end={120} suffix="+" label="Students Trained" />
                        </div>
                    </motion.div>
                </motion.div>

            </div>

        </section>
    );
};

export default Hero;
