import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data';
import {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaDocker, FaFigma
} from 'react-icons/fa';
import {
    SiJavascript, SiTailwindcss, SiExpress, SiMongodb, SiPostgresql
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const iconMap = {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaDocker, FaFigma,
    SiJavascript, SiTailwindcss, SiExpress, SiMongodb, SiPostgresql,
    SiVisualstudiocode: VscVscode
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-background/50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-text-primary mb-12 flex items-center">
                    Technical Skills
                    <span className="ml-4 h-px bg-slate-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid gap-12">
                    {skills.map((category, catIndex) => (
                        <div key={catIndex}>
                            <h3 className="text-xl font-bold text-text-primary mb-6 text-center md:text-left">
                                {category.category}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                                {category.items.map((skill, index) => {
                                    const IconComponent = iconMap[skill.icon] || FaReact;
                                    return (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.05 }}
                                            whileHover={{ scale: 1.1, color: skill.color }}
                                            className="bg-card p-6 rounded-lg text-center shadow-lg border border-border hover:border-accent/50 group cursor-pointer transition-colors"
                                        >
                                            <div className="text-4xl text-text-secondary group-hover:text-current transition-colors mb-3 flex justify-center">
                                                <IconComponent />
                                            </div>
                                            <p className="text-text-primary font-medium group-hover:text-current transition-colors">
                                                {skill.name}
                                            </p>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
