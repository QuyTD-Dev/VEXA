import React from 'react';
import { MOCK_ASSETS } from '../constants';
import { ChevronRight, Bitcoin, Hexagon, Gem, Triangle } from 'lucide-react';

const MarketList = () => {
    // Limited list for display
    const assets = MOCK_ASSETS.slice(0, 5);

    const getIcon = (symbol) => {
        switch (symbol) {
            case 'BTC': return <Bitcoin className="text-orange-500 fill-orange-500/20" size={20} />;
            case 'ETH': return <Gem className="text-indigo-400 fill-indigo-400/20" size={20} />;
            case 'SOL': return <Hexagon className="text-purple-400 fill-purple-400/20" size={20} />;
            case 'BNB': return <Hexagon className="text-yellow-400 fill-yellow-400/20" size={20} />;
            default: return <div className="w-5 h-5 rounded-full bg-slate-700" />;
        }
    };

    const getBgColor = (symbol) => {
        switch (symbol) {
            case 'BTC': return 'bg-orange-500/10';
            case 'ETH': return 'bg-indigo-500/10';
            case 'SOL': return 'bg-purple-500/10';
            case 'BNB': return 'bg-yellow-500/10';
            default: return 'bg-slate-500/10';
        }
    }

    return (
        <section className="mb-24 px-6 max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Market Hot List</h2>
                    <p className="text-slate-400">Top performing assets in the last 24 hours</p>
                </div>
                <a href="#" className="text-primary hover:text-white transition-colors text-sm font-bold flex items-center gap-1 group">
                    View All Markets
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
            </div>

            <div className="overflow-x-auto bg-surface-dark border border-white/5 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                            <th className="p-6">Asset</th>
                            <th className="p-6">Price</th>
                            <th className="p-6">24h Change</th>
                            <th className="p-6 hidden md:table-cell">Market Cap</th>
                            <th className="p-6 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {assets.map((asset) => (
                            <tr key={asset.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                                <td className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl ${getBgColor(asset.symbol)} flex items-center justify-center`}>
                                            {getIcon(asset.symbol)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-base">{asset.name}</p>
                                            <p className="text-xs text-slate-500 font-semibold">{asset.symbol}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6 font-mono text-white font-medium">
                                    ${asset.price.toLocaleString()}
                                </td>
                                <td className={`p-6 font-bold ${asset.change24h >= 0 ? 'text-primary' : 'text-red-500'}`}>
                                    {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                                </td>
                                <td className="p-6 text-slate-400 hidden md:table-cell font-medium">
                                    {asset.marketCap}
                                </td>
                                <td className="p-6 text-right">
                                    <button className="px-6 py-2 rounded-lg bg-white/5 text-white text-sm font-bold border border-white/10 hover:bg-primary hover:border-transparent hover:shadow-[0_0_15px_rgba(45,189,133,0.4)] transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                                        Trade
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default MarketList;
