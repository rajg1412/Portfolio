import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 text-center md:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 font-semibold text-xs tracking-widest uppercase mb-6"
                    >
                        Available for Opportunities
                    </motion.div>
                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-[1.1]">
                        I'm <span className="gradient-text">Raj Goyal</span>
                    </h1>
                    <p className="text-xl text-slate-400 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
                        A results-driven <span className="text-white font-medium">Frontend / Full-Stack Developer</span> crafting high-performance web applications with a focus on impact and user experience.
                    </p>
                    <div className="flex flex-wrap gap-5 justify-center md:justify-start items-center">
                        <a href="#projects" className="btn-primary">
                            View Projects <ArrowRight size={18} />
                        </a>
                        <a href="#contact" className="btn-outline">
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="flex-1 flex justify-center"
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full opacity-20 group-hover:opacity-40 transition duration-500 blur-xl"></div>
                        <div className="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full overflow-hidden border-2 border-white/10 relative z-10 p-2 bg-gradient-to-b from-white/10 to-transparent">
                            <img src={profileImg} alt="Raj Goyal" className="w-full h-full object-cover rounded-full" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
