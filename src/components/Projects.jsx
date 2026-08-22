import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = ({ projects = [] }) => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'AI / ML & RAG', 'Full Stack', 'Automation & Tools'];

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase() || p.tags.some(t => t.toLowerCase().includes(selectedCategory.toLowerCase())));

    return (
        <section id="projects" className="py-16 px-2 sm:px-4 relative">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-10"
                >
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                                Featured Projects <span className="text-[#ff003c] font-light text-2xl md:text-3xl">({projects.length})</span>
                            </h2>
                            <p className="text-slate-300 text-sm max-w-2xl font-light mt-1">
                                Highlighting full-stack apps, AI/ML models, local LLM applications, RAG systems, and web automation tools
                            </p>
                        </div>

                        {/* Category Filter Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <motion.button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                                        selectedCategory === cat
                                            ? 'bg-[#ff003c] text-white shadow-[0_0_20px_rgba(255,0,60,0.6)] border border-[#ff003c]'
                                            : 'bg-[#0d0a14] text-slate-300 border border-[#ff003c]/20 hover:border-[#ff003c] hover:text-white'
                                    }`}
                                >
                                    {cat}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Projects Grid with Interactive Zoom-In Hover */}
                <motion.div 
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
                >
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.title}
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                whileHover={{ 
                                    scale: 1.05, 
                                    y: -8, 
                                    boxShadow: "0 20px 45px rgba(255, 0, 60, 0.6)", 
                                    borderColor: "#ff003c" 
                                }}
                                viewport={{ once: true, margin: "-30px" }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/30 shadow-[0_4px_20px_rgba(255,0,60,0.15)] overflow-hidden group flex flex-col justify-between cursor-pointer"
                            >
                                <div>
                                    {/* Project Header Banner */}
                                    <div className="relative p-5 bg-gradient-to-br from-[#120e1a] to-[#1a1224] border-b border-[#ff003c]/20">
                                        <div className="flex justify-between items-center gap-2 mb-3">
                                            <span className="px-2.5 py-0.5 bg-slate-800/80 text-slate-300 border border-slate-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                                                {project.subtitle || 'Project'}
                                            </span>
                                            {project.category && (
                                                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900/60 text-slate-400 border border-slate-800 text-right whitespace-nowrap">
                                                    {project.category}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#ff003c] transition-colors duration-300 leading-tight">
                                            {project.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <div className="p-5">
                                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal line-clamp-4">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="px-5 pb-5">
                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-0.5 bg-slate-900/50 text-slate-300 text-[10px] font-medium rounded-full border border-slate-700"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2">
                                        {project.link && project.link !== '#' && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#ff003c] text-white rounded-full text-xs font-bold hover:bg-white hover:text-[#050508] transition-all duration-300 shadow-sm"
                                            >
                                                <i className="bi bi-box-arrow-up-right text-xs"></i>
                                                Live Demo
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-transparent border border-[#ff003c]/40 text-slate-200 rounded-full text-xs font-bold hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white transition-all duration-300"
                                            >
                                                <i className="bi bi-github text-xs"></i>
                                                GitHub
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* GitHub Callout Banner with Zoom Hover */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.03, boxShadow: "0 0 50px rgba(255, 0, 60, 0.5)", borderColor: "#ff003c" }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4 }}
                    className="bg-[#0c0914]/90 backdrop-blur-xl border border-[#ff003c]/40 rounded-2xl p-8 text-center shadow-[0_0_35px_rgba(255,0,60,0.25)] relative overflow-hidden cursor-pointer"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff003c]/15 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
                    <div className="relative z-10 space-y-3">
                        <h3 className="text-xl md:text-2xl font-black text-white">Explore Complete Repositories on GitHub</h3>
                        <p className="text-slate-200 text-xs md:text-sm max-w-lg mx-auto font-normal">
                            Discover open-source codebases, experimental models, scripts, and updates on GitHub.
                        </p>
                        <a
                            href="https://github.com/Hemanth8341"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff003c] text-white font-black rounded-xl hover:bg-white hover:text-[#050508] transition-all duration-300 text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,0,60,0.6)]"
                        >
                            <i className="bi bi-github"></i>
                            Visit Hemanth's GitHub Profile
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
