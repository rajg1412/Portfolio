import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 5000);
            e.target.reset();
        }, 1500);
    };

    return (
        <section id="contact">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Get In <span>Touch</span></h2>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-6">Let's build something together</h3>
                        <p className="text-slate-400 mb-8">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div className="text-xs uppercase tracking-widest text-slate-500">Email</div>
                                    <a href="mailto:rajg50103@gmail.com" className="text-lg font-medium hover:text-sky-400 transition-colors">rajg50103@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div className="text-xs uppercase tracking-widest text-slate-500">Phone</div>
                                    <a href="tel:+919630824016" className="text-lg font-medium hover:text-sky-400 transition-colors">+91 96308-24016</a>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-12">
                            <a href="https://github.com/rajg1412" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-sky-500/20 hover:text-sky-400 transition-all">
                                <Github />
                            </a>
                            <a href="https://www.linkedin.com/in/raj-goyal-baa84a263" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-sky-500/20 hover:text-sky-400 transition-all">
                                <Linkedin />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card relative overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {submitted ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="text-center py-10"
                                >
                                    <div className="w-20 h-20 bg-sky-500/20 text-sky-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-slate-400">Thank you for reaching out. I'll get back to you soon.</p>
                                </motion.div>
                            ) : (
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Name</label>
                                            <input required type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:border-sky-500/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-slate-600" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email</label>
                                            <input required type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:border-sky-500/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-slate-600" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Subject</label>
                                        <input required type="text" placeholder="Project Inquiry" className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:border-sky-500/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-slate-600" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Message</label>
                                        <textarea required rows="4" placeholder="Your message here..." className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:border-sky-500/50 focus:bg-white/[0.08] outline-none transition-all resize-none placeholder:text-slate-600"></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full btn-primary justify-center py-4 rounded-xl text-lg ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={20} className={isSubmitting ? 'animate-bounce' : ''} />
                                    </button>
                                </form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
