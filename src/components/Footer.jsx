import React from 'react';
import { FaArrowUp } from 'react-icons/fa';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <footer className="bg-card py-8 border-t border-border text-center relative">
            <div className="container mx-auto px-6">
                <p className="text-text-secondary text-sm mb-4">
                    Built with <span className="text-accent">React</span> & <span className="text-accent">Tailwind CSS</span>
                </p>
                <p className="text-text-secondary text-xs">
                    &copy; {new Date().getFullYear()} All Rights Reserved.
                </p>

                <button
                    onClick={scrollToTop}
                    className="absolute right-8 bottom-8 p-3 bg-card border border-border rounded hover:bg-accent hover:text-background transition-colors text-accent sm:block hidden"
                    aria-label="Back to top"
                >
                    <FaArrowUp />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
