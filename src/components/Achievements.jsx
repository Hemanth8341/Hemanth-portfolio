import { motion } from 'framer-motion';

const Achievements = ({ achievements = [], certifications = [] }) => {
    return (
        <section id="achievements" className="py-16 px-2 sm:px-4 relative bg-gradient-to-b from-transparent via-[#ff003c]/5 to-[#ff003c]/10">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        Achievements & Certified Credentials
                    </h2>
                    <p className="text-slate-300 text-sm md:text-base max-w-2xl font-light mt-1">
                        Hackathon victories, national pitchfest recognitions, and certified tech courses
                    </p>
                </motion.div>

                {/* Achievements Grid */}
                <div>
                    <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                        <i className="bi bi-trophy text-[#ff003c]"></i> Key Achievements & Competition Wins
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {achievements.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                whileHover={{ 
                                    scale: 1.05, 
                                    y: -6, 
                                    boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                                    borderColor: "#ff003c" 
                                }}
                                viewport={{ once: true, margin: "-30px" }}
                                transition={{ duration: 0.35, delay: idx * 0.05 }}
                                className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 shadow-[0_4px_20px_rgba(255,0,60,0.15)] border-l-4 border-l-[#ff003c] flex flex-col justify-between cursor-pointer group"
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-3">
                                        <span className="px-2.5 py-1 bg-[#ff003c]/20 text-white border border-[#ff003c]/40 rounded text-[10px] font-black uppercase tracking-wider shadow-[0_0_8px_rgba(255,0,60,0.3)]">
                                            {item.category || 'Award'}
                                        </span>
                                        <i className="bi bi-trophy-fill text-[#ff003c] text-xl group-hover:scale-125 transition-transform"></i>
                                    </div>
                                    <h4 className="text-base font-black text-white group-hover:text-[#f43f5e] transition-colors mb-2">
                                        {item.title}
                                    </h4>
                                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certifications Grid */}
                <div>
                    <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2 border-b border-[#ff003c]/30 pb-3">
                        <i className="bi bi-patch-check text-[#ff003c]"></i> Verified Professional Certifications
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {certifications.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                whileHover={{ 
                                    scale: 1.05, 
                                    y: -6, 
                                    boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                                    borderColor: "#ff003c" 
                                }}
                                viewport={{ once: true, margin: "-30px" }}
                                transition={{ duration: 0.35, delay: idx * 0.05 }}
                                className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 shadow-[0_4px_20px_rgba(255,0,60,0.15)] border-l-4 border-l-[#ff003c] flex items-start gap-4 cursor-pointer group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 text-[#ff003c] flex items-center justify-center flex-shrink-0 text-xl font-black group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(255,0,60,0.3)]">
                                    <i className="bi bi-shield-check"></i>
                                </div>
                                <div>
                                    <span className="text-[10px] font-black text-[#f43f5e] uppercase tracking-wider block mb-1">
                                        {cert.issuer}
                                    </span>
                                    <h4 className="text-base font-black text-white group-hover:text-[#f43f5e] transition-colors mb-1">
                                        {cert.title}
                                    </h4>
                                    <p className="text-slate-300 text-xs font-normal">
                                        {cert.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
