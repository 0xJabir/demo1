import React from 'react';
import { motion } from 'framer-motion';
import { userData } from '../data';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
    };

    const socialLinks = [
        { icon: <FaGithub />, url: userData.socialLinks.github },
        { icon: <FaLinkedin />, url: userData.socialLinks.linkedin },
        { icon: <FaTwitter />, url: userData.socialLinks.twitter },
    ];

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
        >
            {/* Background Gradient/Particles */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-background">
                <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto px-6 z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl"
                >
                    <motion.p variants={itemVariants} className="text-accent font-mono mb-4 text-lg">
                        Hi, my name is
                    </motion.p>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-text-primary mb-4">
                        {userData.name}
                    </motion.h1>

                    <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-text-secondary mb-6">
                        {userData.tagline}
                    </motion.h2>

                    <motion.p variants={itemVariants} className="text-text-secondary text-lg max-w-2xl mb-10 leading-relaxed">
                        {userData.bio}
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
                        <a
                            href="#projects"
                            className="px-8 py-4 bg-transparent border-2 border-accent text-accent rounded hover:bg-accent/10 transition-colors font-mono font-bold text-center"
                        >
                            View Projects
                        </a>
                        <a
                            href="#" // Placeholder for CV
                            className="px-8 py-4 bg-slate-800 text-white rounded hover:bg-slate-700 transition-colors font-mono font-bold text-center"
                        >
                            Download CV
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex gap-6">
                        {socialLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-text-secondary hover:text-accent text-2xl transition-transform hover:-translate-y-1"
                            >
                                {link.icon}
                            </a>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
