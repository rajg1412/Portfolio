import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Skill Swap Platform',
            tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
            desc: 'Architected a platform for skill exchange with structured swap workflows and secured access using JWT.',
            metrics: 'Managed 50+ skill swap interactions during testing.',
            link: 'https://skill-swap-ubi8.onrender.com/',
            github: 'https://github.com/rajg1412/Skill-Swap-Frontend'
        },
        {
            title: 'CA Consultant Service App',
            tech: ['React', 'Node.js', 'API Integration', 'Formik'],
            desc: 'Engineering a service app for GST and compliance-related requests with validated form workflows.',
            metrics: 'Reduced incorrect submissions by 30% through 15+ validated forms.',
            link: 'https://consultance-service-app.vercel.app/',
            github: 'https://github.com/rajg1412'
        },
        {
            title: 'Decision Memory Platform',
            tech: ['React', 'Context API', 'Local Storage', 'CSS3'],
            desc: 'Designed a platform to store and review structured decisions with session-based state handling.',
            metrics: 'Successfully managed 50+ decision records.',
            link: 'https://decision-memory-ydzm.onrender.com/',
            github: 'https://github.com/rajg1412/Decision-Memory-Platform'
        },
        {
            title: 'Job Tracker Web App',
            tech: ['React', 'Responsive Design', 'Local API', 'State Mgmt'],
            desc: 'Created a responsive system for tracking applications (Applied, Interview, Offer, Rejected).',
            metrics: 'Includes a clean, user-centric dashboard for career management.',
            link: 'https://job-tracker-xi-teal.vercel.app/',
            github: 'https://github.com/rajg1412'
        }
    ];

    return (
        <section id="projects">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Featured <span>Projects</span></h2>

                <div className="grid md:grid-cols-2 gap-10">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card group flex flex-col h-full relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500/0 via-sky-500/50 to-sky-500/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-2xl font-bold group-hover:text-sky-400 transition-colors tracking-tight">{project.title}</h3>
                                <div className="flex gap-3">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><ExternalLink size={18} /></a>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2.5 mb-6">
                                {project.tech.map((tag, tIdx) => (
                                    <span key={tIdx} className="text-[10px] uppercase tracking-[0.1em] font-bold text-sky-400 bg-sky-400/5 border border-sky-400/10 px-2.5 py-1 rounded-md">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <p className="text-slate-400 mb-8 flex-grow leading-relaxed">{project.desc}</p>

                            <div className="pt-6 border-t border-white/5">
                                <div className="flex items-center gap-2 text-sm font-semibold text-sky-400/90">
                                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></div>
                                    {project.metrics}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
