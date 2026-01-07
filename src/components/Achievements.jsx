import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Users } from 'lucide-react';

const Achievements = () => {
    const items = [
        {
            title: 'NPTEL Certifications',
            description: 'Certified in Java and Data Structures & Algorithms (DSA).',
            icon: <Award className="text-sky-400" />
        },
        {
            title: 'Hackathon Success',
            description: 'Secured 3rd place in GL Bajaj Hackathon among 40+ competing teams.',
            icon: <Trophy className="text-yellow-400" />
        },
        {
            title: 'Leadership Roles',
            description: 'Class Representative (60+ students) and Placement Coordinator (100+ students).',
            icon: <Users className="text-purple-400" />
        }
    ];

    return (
        <section id="achievements" className="bg-secondary/30">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Achievements <span>& Certs</span></h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {items.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card text-center flex flex-col items-center group"
                        >
                            <div className="mb-6 p-5 bg-white/5 rounded-2xl group-hover:rotate-12 transition-transform duration-500 border border-white/5">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 tracking-tight">{item.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
