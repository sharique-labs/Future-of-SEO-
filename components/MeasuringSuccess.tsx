import React from 'react';
import { Eye, Search, BarChart, DollarSign, Star } from 'lucide-react';

export const MeasuringSuccess = () => {
    return (
        <div className="flex flex-col h-full z-10 justify-center items-center px-8">
            {/* Centered Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">

                {/* Card 1: Brand Visibility */}
                <div className="glass-card rounded-2xl p-8 card-hover group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-200 to-gray-300"></div>
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center shadow-sm group-hover:bg-white transition-colors">
                            <Eye className="w-7 h-7 text-gray-700" />
                        </div>
                        <span className="text-4xl font-bold text-gray-200 font-display">01</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Visibility</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                        Track how often you're referenced in AI responses
                    </p>
                </div>

                {/* Card 2: Brand Search Volume */}
                <div className="glass-card rounded-2xl p-8 card-hover group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-200 to-gray-300"></div>
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center shadow-sm group-hover:bg-white transition-colors">
                            <Search className="w-7 h-7 text-gray-700" />
                        </div>
                        <span className="text-4xl font-bold text-gray-200 font-display">02</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Search Volume</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                        Monitor direct brand searches from all sources
                    </p>
                </div>

                {/* Card 3: Traffic (But Don't Panic) */}
                <div className="glass-card rounded-2xl p-8 card-hover group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-300 to-blue-400"></div>
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center shadow-sm group-hover:bg-white transition-colors">
                            <BarChart className="w-7 h-7 text-blue-600" />
                        </div>
                        <span className="text-4xl font-bold text-blue-100 font-display">03</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Traffic (But Don't Panic)</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                        Still track it, but expect different patterns
                    </p>
                </div>

                {/* Card 4: Conversions & Revenue (Highlighted) */}
                <div className="glass-heavy rounded-2xl p-8 card-hover group relative overflow-hidden border-emerald-400/50 ring-4 ring-emerald-500/10">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                    <div className="absolute top-6 right-6 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1 border border-emerald-200">
                        <Star className="w-3 h-3 fill-current" /> Most Important
                    </div>
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center shadow-sm group-hover:bg-white transition-colors">
                            <DollarSign className="w-7 h-7 text-emerald-700" />
                        </div>
                        <span className="text-4xl font-bold text-emerald-100 font-display">04</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Conversions & Revenue</h3>
                    <p className="text-gray-700 font-medium leading-relaxed">
                        The ultimate truth - what really matters
                    </p>
                </div>

            </div>
        </div>
    );
};
