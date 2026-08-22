import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = ({ contact = {} }) => {
    const email = contact.email || 'bhemanthreddy65@gmail.com';
    const phone = contact.phone || '+91-8341988272';
    const location = contact.location || 'Hyderabad, Telangana, India';

    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [formSent, setFormSent] = useState(false);

    const whatsappUrl = `https://wa.me/918341988272?text=${encodeURIComponent("Hi Hemanth, I am from your portfolio!")}`;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        const subjectText = formData.subject || 'Portfolio Collaboration Inquiry';
        const bodyText = `Hi Hemanth,\n\n${formData.message}\n\nBest regards,\n${formData.name}\nEmail: ${formData.email}`;

        const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
        
        window.open(mailtoUrl, '_blank');
        setFormSent(true);

        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setFormSent(false);
        }, 4000);
    };

    return (
        <section id="contact" className="py-16 px-2 sm:px-4 relative bg-gradient-to-b from-[#ff003c]/5 via-[#ff003c]/15 to-[#800020]/25 rounded-3xl border border-[#ff003c]/30 shadow-[0_0_50px_rgba(255,0,60,0.2)]">
            <div className="max-w-7xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                        Let's Connect & Collaborate
                    </h2>
                    <p className="text-slate-200 text-sm md:text-base max-w-2xl mx-auto font-normal mt-1">
                        Open for full-stack software development, AI/ML roles, hackathons, and engineering projects.
                    </p>
                </motion.div>

                {/* Contact Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Email Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.05, 
                            y: -6, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35, delay: 0.1 }}
                        className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 text-center shadow-[0_4px_20px_rgba(255,0,60,0.15)] flex flex-col justify-between cursor-pointer group"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 flex items-center justify-center mx-auto mb-3 text-[#ff003c] text-xl font-black group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(255,0,60,0.4)]">
                                <i className="bi bi-envelope-fill"></i>
                            </div>
                            <h3 className="text-base font-black text-white mb-1">Email</h3>
                            <p className="text-slate-300 text-xs mb-3 font-normal">Direct Correspondence</p>
                            <p className="text-[#f43f5e] font-bold text-xs break-all mb-2">{email}</p>
                        </div>
                        <a
                            href={`mailto:${email}?subject=Portfolio%20Inquiry`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 py-2.5 px-3 bg-[#ff003c] hover:bg-white text-white hover:text-[#050508] rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-[0_0_15px_rgba(255,0,60,0.5)]"
                        >
                            <i className="bi bi-send-fill text-xs"></i>
                            Send Me Message
                        </a>
                    </motion.div>

                    {/* Phone / WhatsApp Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.05, 
                            y: -6, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35, delay: 0.15 }}
                        className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 text-center shadow-[0_4px_20px_rgba(255,0,60,0.15)] flex flex-col justify-between cursor-pointer group"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 flex items-center justify-center mx-auto mb-3 text-[#ff003c] text-xl font-black group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(255,0,60,0.4)]">
                                <i className="bi bi-whatsapp"></i>
                            </div>
                            <h3 className="text-base font-black text-white mb-1">WhatsApp & Call</h3>
                            <p className="text-slate-300 text-xs mb-3 font-normal">Instant Messaging</p>
                            <p className="text-[#f43f5e] font-bold text-xs mb-2">{phone}</p>
                        </div>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 py-2.5 px-3 bg-[#ff003c] hover:bg-white text-white hover:text-[#050508] rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-[0_0_15px_rgba(255,0,60,0.5)]"
                        >
                            <i className="bi bi-whatsapp text-xs"></i>
                            Chat on WhatsApp
                        </a>
                    </motion.div>

                    {/* Location Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.05, 
                            y: -6, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35, delay: 0.2 }}
                        className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 text-center shadow-[0_4px_20px_rgba(255,0,60,0.15)] flex flex-col justify-between cursor-pointer group"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 flex items-center justify-center mx-auto mb-3 text-[#ff003c] text-xl font-black group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(255,0,60,0.4)]">
                                <i className="bi bi-geo-alt-fill"></i>
                            </div>
                            <h3 className="text-base font-black text-white mb-1">Location</h3>
                            <p className="text-slate-300 text-xs mb-3 font-normal">Base Location</p>
                            <p className="text-white font-bold text-xs mb-2">{location}</p>
                        </div>
                        <div className="mt-4 py-2 px-3 bg-[#050508] border border-[#ff003c]/30 text-slate-200 text-xs font-medium rounded-xl">
                            <i className="bi bi-pin-map text-[#ff003c] me-1"></i> Hyderabad, Telangana
                        </div>
                    </motion.div>

                    {/* Social Profiles Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 35, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.05, 
                            y: -6, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35, delay: 0.25 }}
                        className="bg-[#0c0914]/90 backdrop-blur-xl rounded-2xl border border-[#ff003c]/40 p-6 text-center shadow-[0_4px_20px_rgba(255,0,60,0.15)] flex flex-col justify-between cursor-pointer group"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#ff003c]/20 border border-[#ff003c]/40 flex items-center justify-center mx-auto mb-3 text-[#ff003c] text-xl font-black group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(255,0,60,0.4)]">
                                <i className="bi bi-share-fill"></i>
                            </div>
                            <h3 className="text-base font-black text-white mb-1">Social Networks</h3>
                            <p className="text-slate-300 text-[11px] mb-4 font-bold tracking-wide uppercase">Follow these verified profiles</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-2">
                            {contact.github && (
                                <a
                                    href={contact.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-2 bg-transparent border border-[#ff003c]/20 text-slate-300 rounded-xl text-[11px] font-bold hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white flex items-center justify-center gap-2 transition-all"
                                >
                                    <i className="bi bi-github text-sm"></i> GitHub
                                </a>
                            )}
                            {contact.linkedin && (
                                <a
                                    href={contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-2 bg-transparent border border-[#ff003c]/20 text-slate-300 rounded-xl text-[11px] font-bold hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white flex items-center justify-center gap-2 transition-all"
                                >
                                    <i className="bi bi-linkedin text-sm"></i> LinkedIn
                                </a>
                            )}
                            {contact.instagram && (
                                <a
                                    href={contact.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-2 bg-transparent border border-[#ff003c]/20 text-slate-300 rounded-xl text-[11px] font-bold hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white flex items-center justify-center gap-2 transition-all"
                                >
                                    <i className="bi bi-instagram text-sm"></i> Instagram
                                </a>
                            )}
                            {contact.x && (
                                <a
                                    href={contact.x}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-2 bg-transparent border border-[#ff003c]/20 text-slate-300 rounded-xl text-[11px] font-bold hover:bg-[#ff003c]/10 hover:border-[#ff003c] hover:text-white flex items-center justify-center gap-2 transition-all"
                                >
                                    <i className="bi bi-twitter-x text-sm"></i> X (Twitter)
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Form & Banner Grid */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Banner */}
                    <motion.div
                        initial={{ opacity: 0, x: -25, scale: 0.96 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.03, 
                            y: -4, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35 }}
                        className="lg:col-span-5 bg-[#0c0914]/90 backdrop-blur-xl border border-[#ff003c]/50 rounded-2xl shadow-[0_0_35px_rgba(255,0,60,0.3)] p-8 relative overflow-hidden h-full flex flex-col justify-between space-y-6 cursor-pointer"
                    >
                        <div className="space-y-4">
                            <span className="px-3.5 py-1 bg-[#ff003c]/20 text-white border border-[#ff003c]/40 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,0,60,0.3)]">
                                <i className="bi bi-envelope-check-fill"></i> Direct Gmail Outreach
                            </span>
                            <h3 className="text-2xl font-black text-white tracking-tight">
                                Send a Direct Query or Collaboration Proposal
                            </h3>
                            <p className="text-slate-200 text-xs sm:text-sm font-normal leading-relaxed">
                                Fill out your details below and click send. It will launch your default email client / Gmail with pre-filled content directly addressed to {email}.
                            </p>
                        </div>

                        <div className="space-y-3 pt-6 border-t border-[#ff003c]/30">
                            <div className="flex items-center gap-3 text-xs text-slate-200 font-semibold">
                                <i className="bi bi-check-circle-fill text-[#ff003c] text-sm"></i>
                                <span>Direct delivery to {email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-200 font-semibold">
                                <i className="bi bi-check-circle-fill text-[#ff003c] text-sm"></i>
                                <span>Open for Full-Stack, AI & ML roles</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Form Container */}
                    <motion.div
                        initial={{ opacity: 0, x: 25, scale: 0.96 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        whileHover={{ 
                            scale: 1.02, 
                            y: -4, 
                            boxShadow: "0 20px 45px rgba(255, 0, 60, 0.55)", 
                            borderColor: "#ff003c" 
                        }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35 }}
                        className="lg:col-span-7 bg-[#0c0914]/90 backdrop-blur-xl border border-[#ff003c]/40 rounded-2xl shadow-[0_4px_30px_rgba(255,0,60,0.2)] p-8 cursor-pointer"
                    >
                        <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                            <i className="bi bi-envelope-paper-fill text-[#ff003c]"></i> Email Inquiry Form
                        </h3>

                        {formSent ? (
                            <div className="p-6 bg-[#ff003c]/20 border border-[#ff003c]/40 rounded-xl text-center space-y-2">
                                <i className="bi bi-check-circle-fill text-[#f43f5e] text-3xl"></i>
                                <h4 className="text-base font-bold text-white">Email Client Dispatched!</h4>
                                <p className="text-xs text-slate-200">
                                    Your email draft has been opened in your email application addressed to {email}.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-200 mb-1">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your Full Name"
                                            className="w-full px-3.5 py-2.5 bg-[#050508] border border-[#ff003c]/30 focus:border-[#ff003c] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#ff003c]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-200 mb-1">
                                            Your Email *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="your.email@example.com"
                                            className="w-full px-3.5 py-2.5 bg-[#050508] border border-[#ff003c]/30 focus:border-[#ff003c] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#ff003c]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-200 mb-1">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        placeholder="Project Collaboration / Opportunity Inquiry"
                                        className="w-full px-3.5 py-2.5 bg-[#050508] border border-[#ff003c]/30 focus:border-[#ff003c] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#ff003c]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-200 mb-1">
                                        Message *
                                    </label>
                                    <textarea
                                        required
                                        rows="4"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Hi Hemanth, I would like to discuss..."
                                        className="w-full px-3.5 py-2.5 bg-[#050508] border border-[#ff003c]/30 focus:border-[#ff003c] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#ff003c]"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-[#ff003c] text-white font-black rounded-xl hover:bg-white hover:text-[#050508] transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,0,60,0.6)]"
                                >
                                    <i className="bi bi-envelope-paper-fill"></i>
                                    Send Message via Email / Gmail
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
