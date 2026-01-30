import React, { useState, useEffect } from 'react';
import { Menu, X, Hexagon } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 z-50 w-full transition-all duration-300 border-b ${isScrolled || isMobileMenuOpen ? 'glass-nav border-white/5' : 'bg-transparent border-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3 cursor-pointer z-50">
                    <div className="w-8 h-8 text-primary flex items-center justify-center">
                        <Hexagon strokeWidth={2.5} size={32} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white font-display">VEXA</span>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-slate-400 hover:text-primary transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <a href="#" className="text-sm font-medium text-white hover:text-primary transition-colors">
                        Log In
                    </a>
                    <a href="#" className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(45,189,133,0.3)] hover:shadow-[0_0_25px_rgba(45,189,133,0.5)]">
                        Register
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white z-50"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                <div className={`fixed inset-0 bg-black/95 backdrop-blur-xl transition-transform duration-300 md:hidden flex flex-col justify-center items-center gap-8 z-40 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-2xl font-bold text-white hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex flex-col gap-4 mt-8 w-64">
                        <a href="#" className="w-full py-4 text-center text-lg font-medium text-white border border-white/10 rounded-xl hover:bg-white/5">
                            Log In
                        </a>
                        <a href="#" className="w-full py-4 text-center text-lg font-bold text-black bg-primary rounded-xl">
                            Register
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
