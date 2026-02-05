import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { userData } from '../data';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const stats = [
        { label: "Years Experience", value: userData.stats.yearsOfExperience },
        { label: "Projects Completed", value: userData.stats.projectsCompleted },
        { label: "Cups of Coffee", value: "∞" }, // Fun placeholder
    ];

    return (
        <section id="about" className="py-24 bg-background/50">
            <div className="container mx-auto px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center gap-12"
                >
                    {/* Image Column */}
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden border-2 border-border bg-card">
                                <img
                                    src="https://placehold.co/400x400/1e293b/64ffda?text=Profile"
                                    alt="Profile"
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="w-full md:w-2/3">
                        <h2 className="text-3xl font-bold text-text-primary mb-6 flex items-center">
                            About Me
                            <span className="ml-4 h-px bg-border flex-grow max-w-xs"></span>
                        </h2>

                        <div className="text-text-secondary space-y-4 mb-8">
                            <p>
                                Hello! My name is {userData.name} and I enjoy creating things that live on the internet.
                                My interest in web development started back in 2018 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS is pretty fun!
                            </p>
                            <p>
                                Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio.
                            </p>
                            <p>
                                {userData.bio}
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="p-4 bg-card rounded border border-border hover:border-accent/50 transition-colors">
                                    <h4 className="text-3xl font-bold text-accent mb-1">{stat.value}+</h4>
                                    <p className="text-sm text-text-secondary font-mono">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
