import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { userData } from '../data';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.email) tempErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";
        if (!formData.message) tempErrors.message = "Message is required";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setLoading(false);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-text-primary mb-4 flex items-center justify-center">
                            Get In Touch
                        </h2>
                        <p className="text-text-secondary text-lg max-w-xl mx-auto">
                            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div>
                            <h3 className="text-2xl font-bold text-text-primary mb-6">Contact Info</h3>
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4 text-text-secondary hover:text-accent transition-colors">
                                    <div className="p-3 bg-card rounded-full text-accent shadow-sm border border-border">
                                        <FaEnvelope size={20} />
                                    </div>
                                    <a
                                        href={`mailto:${userData.email}`}
                                        className="text-lg"
                                    >
                                        {userData.email}
                                    </a>
                                </div>
                                <div className="flex items-center space-x-4 text-text-secondary">
                                    <div className="p-3 bg-card rounded-full text-accent shadow-sm border border-border">
                                        <FaMapMarkerAlt size={20} />
                                    </div>
                                    <p className="text-lg">{userData.location}</p>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h4 className="text-lg font-bold text-text-primary mb-4">Follow Me</h4>
                                <div className="flex space-x-4">
                                    {[
                                        { icon: FaGithub, url: userData.socialLinks.github },
                                        { icon: FaLinkedin, url: userData.socialLinks.linkedin },
                                        { icon: FaTwitter, url: userData.socialLinks.twitter },
                                    ].map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            className="p-3 bg-card rounded-full text-text-secondary hover:text-accent hover:bg-slate-700 transition-all hover:-translate-y-1 shadow-sm border border-border"
                                        >
                                            <social.icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-card p-8 rounded-lg border border-border">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full bg-background border ${errors.name ? 'border-red-500' : 'border-border focus:border-accent'} rounded px-4 py-3 text-text-primary focus:outline-none transition-colors`}
                                        placeholder="Your Name"
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full bg-background border ${errors.email ? 'border-red-500' : 'border-border focus:border-accent'} rounded px-4 py-3 text-text-primary focus:outline-none transition-colors`}
                                        placeholder="your@email.com"
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        className={`w-full bg-background border ${errors.message ? 'border-red-500' : 'border-border focus:border-accent'} rounded px-4 py-3 text-text-primary focus:outline-none transition-colors resize-none`}
                                        placeholder="Your message..."
                                    />
                                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || submitted}
                                    className="w-full bg-transparent border-2 border-accent text-accent hover:bg-accent/10 py-3 rounded font-mono font-bold transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <span className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin"></span>
                                    ) : submitted ? (
                                        <span>Message Sent!</span>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <FaPaperPlane size={14} />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
