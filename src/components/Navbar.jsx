import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="text-2xl font-black tracking-tighter flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform">RG</div>
                    <span className="hidden sm:block">RAJ GOYAL</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    <div className="flex gap-8">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-sky-400 transition-colors">
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <div className="flex gap-5 items-center border-l border-white/10 pl-10">
                        <a href="https://github.com/rajg1412" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-sky-500 hover:text-white transition-all">
                            <Github size={18} />
                        </a>
                        <a href="https://www.linkedin.com/in/raj-goyal-baa84a263" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-sky-500 hover:text-white transition-all">
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0c] border-b border-white/10 p-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                            {link.name}
                        </a>
                    ))}
                    <div className="flex gap-4 pt-4 border-t border-white/10">
                        <a href="https://github.com/rajg1412" target="_blank" rel="noopener noreferrer"><Github /></a>
                        <a href="https://www.linkedin.com/in/raj-goyal-baa84a263" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
