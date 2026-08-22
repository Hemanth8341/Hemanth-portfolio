import { motion } from 'framer-motion';

const Experience = ({ experience = [], education = [], positionsOfResponsibility = [] }) => {
    return (
        <section id="experience" className="py-16 px-2 sm:px-4 relative">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                        Work Experience, Education & Leadership
                    </h2>
                    <p className="text-slate-300 text-sm md:text-base max-w-2xl font-light mt-1">
                        Practical industry internships, academic record, and technical leadership
                    </p>
                </motion.div>

                {/* Work Experience Timeline */}
                <div>
                    <h3 className="text-xl font-black text-white mb-8 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                        <i className="bi bi-briefcase text-[#ff003c]"></i> Industry Internships & Roles
                    </h3>
                    <div className="space-y-6">
                        {experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                whileHover={{ 
                                    scale: 1.04, 
                                    y: -6, 
                                    boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                                    borderColor: "#ff003c" 
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.35, delay: index * 0.05 }}
                                className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/30 p-6 md:p-8 shadow-[0_4px_20px_rgba(255,0,60,0.15)] border-l-4 border-l-[#ff003c] cursor-pointer group"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <h4 className="text-xl font-bold text-white group-hover:text-[#ff003c] transition-colors">
                                                {exp.company}
                                            </h4>
                                            {exp.type && (
                                                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700">
                                                    {exp.type}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm font-semibold text-[#f43f5e] mt-1">{exp.role}</p>
                                    </div>
                                    <div className="px-3 py-1 bg-slate-900/60 text-slate-400 border border-slate-800 rounded-full text-xs font-semibold whitespace-nowrap self-start md:self-center">
                                        {exp.duration}
                                    </div>
                                </div>
                                <ul className="space-y-2.5">
                                    {exp.points.map((point, idx) => (
                                        <li key={idx} className="flex gap-3 text-slate-200">
                                            <i className="bi bi-caret-right-fill text-[#ff003c] text-xs flex-shrink-0 mt-1"></i>
                                            <span className="text-xs sm:text-sm leading-relaxed font-normal">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Education Section */}
                <div>
                    <h3 className="text-xl font-black text-white mb-8 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                        <i className="bi bi-mortarboard-fill text-[#f43f5e]"></i> Academic Background
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                whileHover={{ 
                                    scale: 1.05, 
                                    y: -6, 
                                    boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                                    borderColor: "#ff003c" 
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.35, delay: index * 0.05 }}
                                className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/30 p-6 shadow-[0_4px_20px_rgba(255,0,60,0.15)] border-t-4 border-t-[#ff003c] flex flex-col justify-between cursor-pointer group"
                            >
                                <div>
                                    <span className="px-3 py-1 bg-slate-900/60 text-slate-400 rounded-full text-[10px] font-bold uppercase mb-3 inline-block border border-slate-800">
                                        {edu.year}
                                    </span>
                                    <h4 className="text-base font-black text-white group-hover:text-[#f43f5e] transition-colors mb-1">{edu.school}</h4>
                                    <p className="text-slate-300 text-xs font-medium">{edu.degree}</p>
                                </div>
                                {edu.score && (
                                    <div className="pt-4 border-t border-slate-800 mt-4">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/60 text-slate-300 text-xs font-bold rounded-full border border-slate-700">
                                            <i className="bi bi-award text-[#ff003c] text-sm"></i> {edu.score}
                                        </span>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Positions of Responsibility */}
                {positionsOfResponsibility && positionsOfResponsibility.length > 0 && (
                    <div>
                        <h3 className="text-xl font-black text-white mb-8 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                            <i className="bi bi-lightning text-[#ff003c]"></i> Leadership & Positions of Responsibility
                        </h3>
                        <div className="space-y-6">
                            {positionsOfResponsibility.map((pos, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 35, scale: 0.96 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    whileHover={{ 
                                        scale: 1.04, 
                                        y: -6, 
                                        boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                                        borderColor: "#ff003c" 
                                    }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.35, delay: index * 0.05 }}
                                    className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/30 p-6 md:p-8 shadow-[0_4px_20px_rgba(255,0,60,0.15)] border-l-4 border-l-[#ff003c] cursor-pointer group"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                                        <div>
                                            <h4 className="text-lg font-bold text-white group-hover:text-[#ff003c] transition-colors">{pos.role}</h4>
                                            <p className="text-xs font-semibold text-[#f43f5e] mt-1">{pos.organization}</p>
                                        </div>
                                        <span className="px-3 py-1 bg-slate-900/60 text-slate-400 font-semibold rounded-full text-xs self-start md:self-center border border-slate-800">
                                            {pos.duration}
                                        </span>
                                    </div>
                                    <ul className="space-y-2">
                                        {pos.points.map((point, idx) => (
                                            <li key={idx} className="flex gap-3 text-slate-200">
                                                <i className="bi bi-check2-circle text-[#ff003c] text-sm flex-shrink-0 mt-0.5"></i>
                                                <span className="text-xs sm:text-sm leading-relaxed font-normal">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Experience;
