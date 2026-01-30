import React from 'react';
import { ShieldCheck, Zap, Percent, Headset, Globe } from 'lucide-react';
import { IMAGES } from '../constants';

const Features = () => {
    return (
        <section className="mb-20 px-6 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Trade with VEXA?</h2>
                <p className="text-slate-400 text-lg">We've built a platform that puts power, speed, and security in your hands.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Feature 1: Security - Large Card */}
                <div className="md:col-span-2 lg:col-span-2 bg-surface-dark border border-white/5 p-8 lg:p-10 rounded-3xl relative overflow-hidden group hover:border-primary/30 transition-all duration-500">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
                        <ShieldCheck size={200} />
                    </div>
                    <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-8 text-primary shadow-[0_0_20px_rgba(45,189,133,0.1)]">
                            <ShieldCheck size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Bank-Grade Security</h3>
                        <p className="text-slate-400 max-w-lg text-lg leading-relaxed">
                            Your funds are protected by industry-leading encryption and cold storage protocols. We prioritize your asset safety above everything else with 1:1 reserve assets.
                        </p>
                    </div>
                </div>

                {/* Feature 2: Speed */}
                <div className="bg-surface-dark border border-white/5 p-8 lg:p-10 rounded-3xl relative overflow-hidden group hover:border-accent/30 transition-all duration-500">
                    <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:rotate-12 duration-700 pointer-events-none">
                        <Zap size={180} />
                    </div>
                    <div className="relative z-10 h-full flex flex-col">
                        <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-8 text-accent shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                            <Zap size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Lightning Speed</h3>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Ultra-low latency matching engine capable of 100,000 TPS.
                        </p>
                    </div>
                </div>

                {/* Feature 3: Fees */}
                <div className="bg-surface-dark border border-white/5 p-8 lg:p-10 rounded-3xl group hover:border-white/20 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                        <Percent size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">Lowest Fees</h3>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Enjoy 0% maker fees on spot trading and competitive rates on derivatives.
                    </p>
                </div>

                {/* Feature 4: Support - Wide */}
                <div className="bg-surface-dark border border-white/5 p-8 lg:p-10 rounded-3xl group hover:border-white/20 transition-all duration-500 md:col-span-2 lg:col-span-2">
                    <div className="flex flex-col md:flex-row md:items-center gap-8 justify-between">
                        <div className="flex-1">
                            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-8 text-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                                <Headset size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">24/7 Global Support</h3>
                            <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
                                Our dedicated team is always here to help you, day or night, in over 30 languages.
                            </p>
                        </div>

                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 pr-8">
                            <div className="flex -space-x-4">
                                <img src={IMAGES.AVATAR_1} alt="Support Agent 1" className="w-12 h-12 rounded-full border-2 border-surface-dark object-cover" />
                                <img src={IMAGES.AVATAR_2} alt="Support Agent 2" className="w-12 h-12 rounded-full border-2 border-surface-dark object-cover" />
                                <img src={IMAGES.AVATAR_3} alt="Support Agent 3" className="w-12 h-12 rounded-full border-2 border-surface-dark object-cover" />
                                <div className="w-12 h-12 rounded-full border-2 border-surface-dark bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                                    +20
                                </div>
                            </div>
                            <div>
                                <p className="text-white font-bold">Online Now</p>
                                <p className="text-primary text-sm flex items-center gap-1">
                                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                                    Typical reply &lt; 2m
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Features;
