import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Terminal } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: <Layout className="text-sky-400" />,
            skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'Responsive Design']
        },
        {
            title: 'Backend',
            icon: <Database className="text-purple-400" />,
            skills: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'SQL']
        },
        {
            title: 'Programming',
            icon: <Terminal className="text-green-400" />,
            skills: ['Java', 'C++', 'Data Structures', 'Algorithms']
        },
        {
            title: 'Tools',
            icon: <Code2 className="text-orange-400" />,
            skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'JWT Authentication']
        }
    ];

    return (
        <section id="skills">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Technical <span>Skills</span></h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card flex flex-col items-center text-center group"
                        >
                            <div className="p-4 bg-white/5 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500">
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-6 tracking-tight">{category.title}</h3>
                            <div className="flex flex-wrap justify-center gap-2">
                                {category.skills.map((skill, sIdx) => (
                                    <span key={sIdx} className="px-3 py-1.5 bg-white/5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-white/5 group-hover:border-sky-500/20 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
