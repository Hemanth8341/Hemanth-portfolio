import { motion } from 'framer-motion';

const Skills = ({ skills = {}, additionalStrengths = [] }) => {
    const categories = [
        {
            title: 'Programming Languages',
            icon: 'bi-code-slash',
            skills: skills.programming || ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS']
        },
        {
            title: 'Frontend Development',
            icon: 'bi-window-sidebar',
            skills: skills.frontend || ['React.js', 'Next.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design']
        },
        {
            title: 'Backend Development',
            icon: 'bi-server',
            skills: skills.backend || ['Node.js', 'FastAPI', 'REST APIs', 'Django', 'API Development']
        },
        {
            title: 'Databases',
            icon: 'bi-database-fill-gear',
            skills: skills.databases || ['MySQL', 'SQLite', 'PostgreSQL (Familiar)', 'NoSQL Concepts']
        },
        {
            title: 'AI / Machine Learning',
            icon: 'bi-cpu-fill',
            skills: skills.ai_ml || ['Machine Learning', 'Deep Learning', 'NLP', 'LLM Applications', 'RAG', 'Prompt Engineering', 'Ollama', 'Llama 3', 'OpenCV', 'scikit-learn']
        },
        {
            title: 'Data Science & Visualization',
            icon: 'bi-bar-chart-line-fill',
            skills: skills.data_science || ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Analysis', 'Exploratory Data Analysis']
        },
        {
            title: 'Automation & Web Scraping',
            icon: 'bi-terminal-split',
            skills: skills.automation || ['Selenium', 'BeautifulSoup', 'Web Scraping', 'Web Automation']
        },
        {
            title: 'DevOps & Deployment',
            icon: 'bi-box-seam-fill',
            skills: skills.devops || ['Git', 'GitHub', 'Docker', 'Docker Compose', 'CI/CD Concepts', 'Netlify', 'Vercel']
        },
        {
            title: 'Core Computer Science',
            icon: 'bi-terminal',
            skills: skills.core_cs || ['Data Structures & Algorithms', 'OOP', 'DBMS', 'REST Architecture', 'Software Engineering', 'System Design']
        }
    ];

    const proficiencies = [
        { name: 'Full-Stack Web Engineering (React, Next, Node)', level: 95 },
        { name: 'AI / Machine Learning & RAG Architectures', level: 92 },
        { name: 'Python Backend & FastAPI REST APIs', level: 90 },
        { name: 'Data Structures & Algorithms (DSA Trainer)', level: 94 },
    ];

    return (
        <section id="skills" className="py-16 px-2 sm:px-4 relative">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center space-y-2"
                >
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        Tech Stack & Skills Matrix
                    </h2>
                    <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light">
                        Comprehensive skill matrix across full-stack engineering, AI/ML, local LLMs, and automation
                    </p>
                </motion.div>

                {/* Visual Proficiency Progress Meters */}
                <motion.div
                    initial={{ opacity: 0, y: 35, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 hover:border-[#ff003c] p-6 md:p-8 shadow-[0_4px_25px_rgba(255,0,60,0.15)] hover:shadow-[0_12px_40px_rgba(255,0,60,0.5)] transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                >
                    <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                        <i className="bi bi-speedometer2 text-[#ff003c] animate-bounce"></i> Core Proficiency Meters
                    </h3>
                    <div className="space-y-5">
                        {proficiencies.map((item, idx) => (
                            <div key={idx} className="space-y-1.5">
                                <div className="flex justify-between items-center text-xs sm:text-sm font-bold">
                                    <span className="text-slate-200">{item.name}</span>
                                    <span className="text-[#f43f5e] font-mono">{item.level}%</span>
                                </div>
                                <div className="w-full h-2.5 bg-[#050508] rounded-full overflow-hidden border border-[#ff003c]/30">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, delay: idx * 0.15, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-[#800020] via-[#ff003c] to-[#f43f5e] rounded-full shadow-[0_0_15px_rgba(255,0,60,0.8)]"
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* 9 Categorized Skills Grid with Floating Dynamic Buttons */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 35, scale: 0.96 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                            className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/30 hover:border-[#ff003c] p-6 shadow-[0_4px_20px_rgba(255,0,60,0.15)] hover:shadow-[0_12px_40px_rgba(255,0,60,0.5)] transition-all duration-300 transform hover:scale-[1.03] hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer group"
                        >
                            <div>
                                <div className="flex items-center gap-3 mb-5 border-b border-[#ff003c]/20 pb-3">
                                    <motion.div 
                                        animate={{ y: [0, -4, 0] }}
                                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: idx * 0.2 }}
                                        className="w-10 h-10 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 flex items-center justify-center flex-shrink-0 text-[#f43f5e] text-xl font-bold group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(255,0,60,0.4)]"
                                    >
                                        <i className={`bi ${category.icon}`}></i>
                                    </motion.div>
                                    <h3 className="text-base font-black text-white group-hover:text-[#f43f5e] transition-colors">
                                        {category.title}
                                    </h3>
                                </div>

                                {/* Floating Dynamic Skill Buttons */}
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, i) => (
                                        <motion.span
                                            key={i}
                                            animate={{ y: [0, i % 2 === 0 ? -3 : 3, 0] }}
                                            transition={{ repeat: Infinity, duration: 2.8 + (i % 3) * 0.4, ease: "easeInOut", delay: i * 0.15 }}
                                            whileHover={{ 
                                                scale: 1.12, 
                                                y: -5,
                                                rotate: i % 2 === 0 ? 2 : -2,
                                                backgroundColor: 'rgba(255, 0, 60, 0.3)',
                                                borderColor: '#ff003c',
                                                color: '#ffffff',
                                                boxShadow: '0 0 20px rgba(255, 0, 60, 0.8)'
                                            }}
                                            className="px-3 py-1.5 bg-[#050508] text-slate-200 text-xs font-bold rounded-xl border border-[#ff003c]/30 cursor-pointer transition-colors duration-200 inline-block shadow-sm"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Technical Strengths Grid with Floating Cards */}
                {additionalStrengths && additionalStrengths.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.6 }}
                        className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 hover:border-[#ff003c] p-8 shadow-[0_4px_25px_rgba(255,0,60,0.15)] hover:shadow-[0_12px_40px_rgba(255,0,60,0.5)] transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                    >
                        <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                            <i className="bi bi-shield-check text-[#ff003c] animate-pulse"></i> Key Technical Strengths & Capabilities
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                            {additionalStrengths.map((strength, idx) => (
                                <motion.div
                                    key={idx}
                                    animate={{ y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
                                    transition={{ repeat: Infinity, duration: 3.2 + (idx % 3) * 0.3, ease: "easeInOut", delay: idx * 0.1 }}
                                    whileHover={{ 
                                        scale: 1.08, 
                                        y: -5,
                                        borderColor: '#ff003c',
                                        backgroundColor: 'rgba(255, 0, 60, 0.2)',
                                        boxShadow: '0 0 20px rgba(255, 0, 60, 0.6)'
                                    }}
                                    className="p-3.5 bg-[#050508] rounded-xl border border-[#ff003c]/30 flex items-center gap-2.5 text-xs font-bold text-slate-200 transition-all cursor-pointer shadow-sm"
                                >
                                    <i className="bi bi-check-circle-fill text-[#ff003c] text-sm flex-shrink-0"></i>
                                    <span>{strength}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Skills;
