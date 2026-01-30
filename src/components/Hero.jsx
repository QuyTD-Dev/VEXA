import React from 'react';
import { ArrowRight, Bitcoin, TrendingUp } from 'lucide-react';
import { IMAGES } from '../constants';

const Hero = () => {
    return (
        <header className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
            {/* Background Gradients */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px]"></div>
                <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] bg-blue-500/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Left Content */}
                <div className="flex-1 text-center lg:text-left z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm group cursor-default hover:bg-white/10 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#2DBD85]"></span>
                        <span className="text-xs font-bold text-primary uppercase tracking-wider group-hover:text-emerald-300 transition-colors">VEXA 2.0 Is Live</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
                        Trade Crypto with <br />
                        <span className="bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent">
                            Confidence & Speed
                        </span>
                    </h1>

                    <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Join VEXA, the world's fastest growing crypto exchange. Experience lightning-fast execution, bank-grade security, and 24/7 support.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-14">
                        <button className="w-full sm:w-auto h-14 px-8 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-xl transition-all shadow-[0_0_25px_-5px_rgba(45,189,133,0.5)] hover:shadow-[0_0_35px_-5px_rgba(45,189,133,0.6)] hover:translate-y-[-2px] flex items-center justify-center gap-2 group">
                            Start Trading
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="w-full sm:w-auto h-14 px-8 bg-surface-dark border border-white/10 hover:border-primary/50 hover:bg-white/5 text-white font-bold text-lg rounded-xl transition-all hover:translate-y-[-2px] flex items-center justify-center">
                            View Markets
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                        <div>
                            <p className="text-3xl font-bold text-white mb-1">$2B+</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Quarterly Vol</p>
                        </div>
                        <div className="border-l border-white/10 pl-6">
                            <p className="text-3xl font-bold text-white mb-1">500K+</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Verified Users</p>
                        </div>
                        <div className="border-l border-white/10 pl-6">
                            <p className="text-3xl font-bold text-white mb-1">200+</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Listed Coins</p>
                        </div>
                    </div>
                </div>

                {/* Right Content - 3D Visual */}
                <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative z-10 perspective-[1000px]">
                    <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-surface-dark/50 backdrop-blur-sm group transform transition-transform duration-700 hover:rotate-y-2 hover:rotate-x-2">

                        <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-slate-900/50 z-0"></div>
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#2DBD85 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                        {/* Glowing orbs behind image */}
                        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse-slow"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse-slow delay-700"></div>

                        <img
                            src={IMAGES.HERO_3D}
                            alt="3D abstract representation of cryptocurrency"
                            className="relative z-10 w-full h-full object-cover mix-blend-lighten opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
                        />

                        {/* Floating Card */}
                        <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] z-20 hover:border-primary/30 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/20">
                                    <Bitcoin className="text-orange-500 fill-orange-500" size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-white text-lg">Bitcoin</p>
                                    <p className="text-xs text-slate-400 font-medium">BTC/USDT</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-mono font-bold text-white text-xl">$64,230.50</p>
                                <p className="text-sm text-primary flex items-center justify-end gap-1 font-bold">
                                    <TrendingUp size={16} />
                                    +2.4%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Hero;
