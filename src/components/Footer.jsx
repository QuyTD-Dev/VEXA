import React from 'react';
import { Hexagon, Twitter, Facebook, MessageCircle, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-black pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="text-primary">
                                <Hexagon strokeWidth={2.5} size={28} />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">VEXA</span>
                        </div>
                        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                            The world's most trusted cryptocurrency exchange platform. Buy, sell, and trade over 200 cryptocurrencies securely.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                                <MessageCircle size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                                <Github size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Markets</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Exchange</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Earn</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Wallet</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Institutional</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">API Documentation</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Fees</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">© 2024 VEXA. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-slate-500 items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span>System Status: <span className="text-emerald-500 font-medium">Operational</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
