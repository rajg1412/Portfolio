import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: 'Frontend Developer Intern',
            company: 'Hostel Sathi',
            period: 'Mar 2025 – Jul 2025',
            points: [
                'Delivered 20+ modular React UI components adopted across multiple production screens.',
                'Integrated frontend features with 10+ REST API endpoints to support listings and service requests.',
                'Optimized component rendering and state updates, improving average page load time by 25%.',
                'Collaborated with cross-functional teams to resolve UI issues across 4 production releases.'
            ]
        }
    ];

    return (
        <section id="experience" className="bg-secondary/30">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Work <span>Experience</span></h2>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative pl-12 border-l-2 border-sky-500/20 pb-16 last:pb-0"
                        >
                            <div className="absolute -left-[11px] top-0 w-5 h-5 bg-sky-500 rounded-full border-4 border-[#030303] shadow-[0_0_15px_rgba(56,189,248,0.5)]"></div>

                            <div className="glass-card group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -z-10 group-hover:bg-sky-500/10 transition-colors"></div>

                                <div className="flex flex-wrap justify-between items-start gap-6 mb-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-white group-hover:text-sky-400 transition-colors tracking-tight mb-1">
                                            {exp.role}
                                        </h3>
                                        <p className="text-sky-400 font-bold tracking-wide uppercase text-xs">{exp.company}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
                                        <Calendar size={12} className="text-sky-500" /> {exp.period}
                                    </div>
                                </div>

                                <ul className="space-y-4">
                                    {exp.points.map((point, pIdx) => (
                                        <li key={pIdx} className="flex gap-4 text-slate-300 leading-relaxed">
                                            <div className="mt-2.5 w-1.5 h-1.5 bg-sky-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(56,189,248,0.4)]"></div>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
