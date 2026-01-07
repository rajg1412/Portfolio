import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="bg-secondary/30">
            <div className="container mx-auto px-6">
                <h2 className="section-title">About <span>Me</span></h2>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card text-lg text-slate-300 space-y-6"
                    >
                        <p>
                            I am a <span className="text-white font-medium">B.Tech Computer Science Engineering student (2022-2026)</span> at Galgotias College of Engineering and Technology, passionate about building scalable and efficient web applications.
                        </p>
                        <p>
                            With a strong foundation in <span className="text-sky-400">Data Structures and Algorithms</span>—having solved over <span className="text-white font-bold">400+ problems</span>—I bring a logic-driven approach to frontend and full-stack development.
                        </p>
                        <p>
                            My experience as a <span className="text-white font-medium">Frontend Developer Intern at Hostel Sathi</span> allowed me to deliver <span className="text-white font-medium">20+ modular React components</span> and optimize application performance by <span className="text-sky-400 font-bold">25%</span>, demonstrating my commitment to delivering tangible impact through code.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                            <div className="group text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-sky-500/20 transition-all">
                                <div className="text-4xl font-black gradient-text group-hover:scale-110 transition-transform">400+</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">DSA Solved</div>
                            </div>
                            <div className="group text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-sky-500/20 transition-all">
                                <div className="text-4xl font-black gradient-text group-hover:scale-110 transition-transform">20+</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">UI Components</div>
                            </div>
                            <div className="group text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-sky-500/20 transition-all">
                                <div className="text-4xl font-black gradient-text group-hover:scale-110 transition-transform">25%</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">Perf Boost</div>
                            </div>
                            <div className="group text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-sky-500/20 transition-all">
                                <div className="text-4xl font-black gradient-text group-hover:scale-110 transition-transform">3+</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-2">Live Apps</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
