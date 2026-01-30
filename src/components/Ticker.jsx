import React from 'react';
import { MOCK_ASSETS } from '../constants';

const Ticker = () => {
    // Create multiple duplicates for seamless infinite scroll
    // Duplicate 4 times to ensure smooth loop
    const displayAssets = [
        ...MOCK_ASSETS,
        ...MOCK_ASSETS,
        ...MOCK_ASSETS,
        ...MOCK_ASSETS
    ];

    return (
        <div className="w-full bg-surface-dark border-y border-white/5 py-3 overflow-hidden relative z-20">
            <div className="flex gap-8 whitespace-nowrap animate-marquee">
                {displayAssets.map((asset, index) => (
                    <div key={`${asset.id}-${index}`} className="flex items-center gap-3 px-2">
                        <span className="font-bold text-slate-400 text-sm">{asset.symbol}</span>
                        <span className="text-white font-mono tracking-tight font-medium text-sm">
                            ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className={`text-xs font-bold ${asset.change24h >= 0 ? 'text-primary' : 'text-red-500'}`}>
                            {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                        </span>
                        <div className="w-px h-4 bg-white/10 ml-4"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Ticker;
