import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import {
    Search,
    Brain,
    ShoppingCart,
    Target,
    Users,
    Globe,
    TrendingUp,
    FileText,
    Layers,
    Network,
    ArrowRight,
    Database,
    BarChart,
    MessageSquare,
    MousePointer,
    ArrowUpRight,
    CheckCircle,
    XCircle,
    Clock,
    Zap,
    AlertCircle
} from 'lucide-react';
import { GoogleLogo, AmazonLogo, RedditLogo, PerplexityLogo, ChatGPTLogo } from './PlatformLogos';

// --- Intro Visuals (3D Blobs) ---
export const IntroBlobs: React.FC = () => {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            {/* Main Blob 1 */}
            <motion.div
                animate={{
                    x: [0, 100, -50, 0],
                    y: [0, -50, 100, 0],
                    scale: [1, 1.1, 0.9, 1],
                    rotate: [0, 45, -45, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-purple-300/40 to-indigo-300/40 rounded-full blur-[80px] mix-blend-multiply filter"
            />

            {/* Main Blob 2 */}
            <motion.div
                animate={{
                    x: [0, -100, 50, 0],
                    y: [0, 100, -50, 0],
                    scale: [1, 1.2, 0.8, 1],
                    rotate: [0, -30, 30, 0]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-tr from-blue-200/40 to-cyan-200/40 rounded-full blur-[90px] mix-blend-multiply filter"
            />

            {/* Floating Accent Blob */}
            <motion.div
                animate={{
                    x: [0, 50, -50, 0],
                    y: [0, -30, 30, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-amber-100/30 to-rose-100/30 rounded-full blur-[60px] mix-blend-multiply"
            />
        </div>
    )
}

// --- Zero Click Search Simulation ---
export const SearchSimulation: React.FC = () => {
    return (
        <div className="glass-card rounded-2xl p-6 w-full max-w-lg mx-auto relative overflow-hidden">
            <div className="flex items-center space-x-3 bg-white/50 p-3 rounded-full mb-6 border border-white/60 shadow-inner">
                <Search className="w-5 h-5 text-gray-500" />
                <span className="text-gray-800 font-medium">project management software with time tracking</span>
            </div>

            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="bg-gradient-to-br from-white to-indigo-50/50 rounded-xl p-5 mb-4 border border-indigo-100 relative overflow-hidden shadow-sm"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400" />
                <div className="flex items-center space-x-2 mb-3">
                    <div className="w-6 h-6 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
                        <span className="text-xs text-white">✨</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider">AI Overview</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    Top project management tools with time tracking include <span className="font-semibold text-gray-900 bg-indigo-50 px-1 rounded border border-indigo-100">Monday.com</span>, <span className="font-semibold text-gray-900 bg-indigo-50 px-1 rounded border border-indigo-100">ClickUp</span>, and <span className="font-semibold text-gray-900 bg-indigo-50 px-1 rounded border border-indigo-100">Asana</span>. These platforms offer integrated timers, timesheets, and reporting features suitable for agencies and startups.
                </p>

                {/* Source Cards (Carousel simulation) */}
                <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                    {[
                        { title: "Best PM Tools 2025", domain: "g2.com", img: "bg-orange-100" },
                        { title: "Time Tracking Guide", domain: "zapier.com", img: "bg-blue-100" },
                        { title: "Top 10 Software", domain: "capterra.com", img: "bg-green-100" },
                        { title: "Agency Tools", domain: "hubspot.com", img: "bg-red-100" }
                    ].map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 + (i * 0.1) }}
                            className="flex-shrink-0 w-36 bg-white rounded-lg p-2 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                        >
                            <div className={`w-full h-16 ${card.img} rounded mb-2`} />
                            <div className="text-[9px] text-gray-500 mb-0.5 flex items-center">
                                <div className="w-2 h-2 rounded-full bg-gray-300 mr-1"></div>
                                {card.domain}
                            </div>
                            <div className="text-[10px] font-semibold leading-tight text-gray-900">{card.title}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5 }}
                className="space-y-4 opacity-40 blur-[1px] grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-100 hover:blur-0"
            >
                {[1, 2].map(i => (
                    <div key={i} className="border-b border-gray-100 pb-3 last:border-0">
                        <div className="flex items-center space-x-2 mb-1">
                            <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px]">G</div>
                            <div className="text-xs text-gray-500">google.com</div>
                        </div>
                        <div className="text-blue-700 text-sm font-medium mb-1 hover:underline cursor-pointer">Traditional Blue Link Result #{i}</div>
                        <div className="text-xs text-gray-400 line-clamp-2">This is the content that used to get clicks but is now pushed down below the fold...</div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};



// --- Messy Middle Diagram (Simple Static Version) ---
export const MessyMiddleDiagram: React.FC = () => {
    return (
        <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] flex items-center justify-center">
            <svg viewBox="0 0 800 600" className="w-full h-full">
                <defs>
                    <linearGradient id="exploreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FCD34D" />
                        <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                    <linearGradient id="evaluateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6EE7B7" />
                        <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                </defs>

                {/* Triggers Line */}
                <motion.line
                    x1="400" y1="100" x2="400" y2="280"
                    stroke="#EF4444"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8 }}
                />
                <circle cx="400" cy="100" r="5" fill="#EF4444" />

                {/* TRIGGERS Label */}
                <text x="400" y="80" textAnchor="middle" className="text-xs font-bold uppercase tracking-[0.3em] fill-gray-500">
                    TRIGGERS
                </text>

                {/* Exploration Circle (Left) */}
                <motion.circle
                    cx="280"
                    cy="330"
                    r="110"
                    fill="none"
                    stroke="url(#exploreGrad)"
                    strokeWidth="8"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                />
                <text x="280" y="340" textAnchor="middle" className="text-2xl font-bold fill-gray-800">
                    Exploration
                </text>

                {/* Evaluation Circle (Right) */}
                <motion.circle
                    cx="520"
                    cy="330"
                    r="110"
                    fill="none"
                    stroke="url(#evaluateGrad)"
                    strokeWidth="8"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                />
                <text x="520" y="340" textAnchor="middle" className="text-2xl font-bold fill-gray-800">
                    Evaluation
                </text>

                {/* Connecting paths to show infinity loop flow */}
                <motion.path
                    d="M 400 280 Q 340 280, 280 280"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="3"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                />
                <motion.path
                    d="M 390 330 L 410 330"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 1.5 }}
                />

                {/* Purchase Line */}
                <motion.line
                    x1="400" y1="380" x2="400" y2="500"
                    stroke="#6B7280"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 1.8 }}
                />
                <circle cx="400" cy="500" r="5" fill="#6B7280" />

                {/* PURCHASE Label */}
                <text x="400" y="535" textAnchor="middle" className="text-xs font-bold uppercase tracking-[0.3em] fill-gray-700">
                    PURCHASE
                </text>

                {/* Exposure Label (curved) */}
                <text x="180" y="250" className="text-xs font-bold uppercase tracking-widest fill-gray-400" transform="rotate(-35 180 250)">
                    Exposure
                </text>

                {/* Experience Label */}
                <text x="540" y="500" className="text-xs font-bold uppercase tracking-widest fill-gray-400">
                    Experience
                </text>
            </svg>
        </div>
    );
};


// --- SEO Paradox (Declining Metrics vs Reality) ---
export const SEOParadox: React.FC = () => {
    return (
        <div className="w-full space-y-6 px-4">
            {/* The Paradox Header */}
            <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">The SEO Paradox</h3>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto font-medium">
                    Surface metrics are declining, yet SEO's influence has never been stronger
                </p>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left: What You See (Declining Metrics) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-2xl p-8 border-red-200 bg-red-50/20 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-red-400"></div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-red-100 rounded-xl">
                            <TrendingUp className="w-6 h-6 text-red-600 transform rotate-180" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">What You See</h4>
                    </div>

                    <div className="space-y-4">
                        {/* Traffic Declining */}
                        <div className="bg-white/60 rounded-xl p-4 border border-red-100 backdrop-blur-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold text-gray-700">Organic Traffic</span>
                                <div className="flex items-center gap-1 text-red-600">
                                    <ArrowUpRight className="w-4 h-4 transform rotate-180" />
                                    <span className="text-xs font-bold uppercase">Declining</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: "100%" }}
                                    whileInView={{ width: "45%" }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                    className="bg-red-500 h-2 rounded-full"
                                />
                            </div>
                        </div>

                        {/* CTR Declining */}
                        <div className="bg-white/60 rounded-xl p-4 border border-red-100 backdrop-blur-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold text-gray-700">Click-Through Rate</span>
                                <div className="flex items-center gap-1 text-red-600">
                                    <ArrowUpRight className="w-4 h-4 transform rotate-180" />
                                    <span className="text-xs font-bold uppercase">Declining</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: "100%" }}
                                    whileInView={{ width: "35%" }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="bg-red-500 h-2 rounded-full"
                                />
                            </div>
                        </div>

                        {/* Zero-Click Searches */}
                        <div className="bg-white/60 rounded-xl p-4 border border-red-100 backdrop-blur-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold text-gray-700">Zero-Click Searches</span>
                                <div className="flex items-center gap-1 text-red-600">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase">Rising</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: "40%" }}
                                    whileInView={{ width: "60%" }}
                                    transition={{ duration: 1, delay: 0.7 }}
                                    className="bg-red-500 h-2 rounded-full"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right: The Reality (Influence) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-heavy rounded-2xl p-8 border-emerald-400 bg-emerald-50/20 relative overflow-hidden shadow-xl"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-emerald-100 rounded-xl">
                            <Target className="w-6 h-6 text-emerald-600" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">The Reality</h4>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white/80 rounded-xl p-5 border border-emerald-100 shadow-sm backdrop-blur-sm">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 bg-emerald-100 p-1 rounded-full">
                                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900 text-sm">Brand Visibility</h5>
                                    <p className="text-xs text-gray-600 mt-1">AI models are training on your content</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 rounded-xl p-5 border border-emerald-100 shadow-sm backdrop-blur-sm">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 bg-emerald-100 p-1 rounded-full">
                                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900 text-sm">Higher Intent</h5>
                                    <p className="text-xs text-gray-600 mt-1">Users who click are ready to buy</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 rounded-xl p-5 border border-emerald-100 shadow-sm backdrop-blur-sm">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 bg-emerald-100 p-1 rounded-full">
                                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900 text-sm">Omnichannel Impact</h5>
                                    <p className="text-xs text-gray-600 mt-1">Influencing decisions across all platforms</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

// --- Fragmented User Journey (Updated Flow) ---

export const FragmentedJourney: React.FC = () => {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-4">

            <div className="flex items-center justify-between w-full max-w-6xl mb-12 relative z-10">
                {[
                    { title: "Discovery Phase", sub: "User asks AI", desc: "\"What should I look for in project management software?\"", icon: Brain, color: "bg-purple-100 text-purple-600" },
                    { title: "Research Phase", sub: "Google Search", desc: "\"Project management software with time tracking\"", icon: Search, color: "bg-blue-100 text-blue-600" },
                    { title: "Validation Phase", sub: "Brand Check", desc: "Sees brand in AI/SERP → Reads about you", icon: Globe, color: "bg-indigo-100 text-indigo-600" },
                    { title: "Comparison Phase", sub: "Social Proof", desc: "Reddit/YouTube Reviews vs Alternatives", icon: Users, color: "bg-orange-100 text-orange-600" },
                    { title: "Decision Phase", sub: "Direct Search", desc: "Types brand name directly into browser", icon: Target, color: "bg-gray-900 text-white" }
                ].map((step, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className="flex flex-col items-center text-center relative group"
                        style={{ width: '18%' }}
                    >
                        <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-6 shadow-lg border border-white/50 group-hover:scale-110 transition-transform duration-300 relative z-20`}>
                            <step.icon className="w-7 h-7" />
                            {/* Step Number Badge */}
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm border border-gray-100 text-gray-500">
                                {i + 1}
                            </div>
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-400">{step.title}</div>
                        <div className="font-serif text-lg text-gray-900 mb-2 leading-tight">{step.sub}</div>
                        <div className="text-xs text-gray-500 italic px-2">{step.desc}</div>

                        {/* Connecting Line */}
                        {i < 4 && (
                            <div className="absolute top-8 left-1/2 w-full h-[2px] bg-gray-200 -z-10" style={{ left: '50%', width: '100%' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    transition={{ delay: 0.5 + (i * 0.15), duration: 0.5 }}
                                    className="h-full bg-indigo-500"
                                />
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* The "Punchline" Box */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="glass-card border-l-4 border-red-500 p-6 rounded-r-xl max-w-3xl w-full relative z-20 flex items-center justify-between"
            >
                <div className="flex items-start">
                    <div className="mr-5 mt-1">
                        <div className="bg-red-100 p-3 rounded-full">
                            <BarChart className="w-6 h-6 text-red-600" />
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">The Attribution Lie</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Analytics tracks this as <span className="font-bold text-gray-900 bg-gray-100 px-1 rounded">1 Direct Visit</span> & <span className="font-bold text-gray-900 bg-gray-100 px-1 rounded">1 Conversion</span>.
                            <br />In reality, <span className="text-indigo-600 font-bold">SEO influenced every single step</span> of this fragmented journey.
                        </p>
                    </div>
                </div>

                <div className="hidden md:block pl-6 border-l border-gray-200 ml-6">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Reality Check</div>
                    <div className="text-2xl font-serif font-bold text-gray-900">Broken</div>
                    <div className="text-xs text-red-500 font-medium">Channel Attribution</div>
                </div>
            </motion.div>

        </div>
    )
}

// --- ROI Charts (Glassmorphism) ---
// --- Lead Close Rates Bar Chart (Vertical) ---
export const LeadCloseRates: React.FC = () => {
    const data = [
        { channel: 'Outbound', rate: 1.7, color: '#E5E7EB', textColor: '#6B7280', highlight: false },
        { channel: 'Social Media', rate: 2.0, color: '#FCA5A5', textColor: '#DC2626', highlight: false },
        { channel: 'Email', rate: 4.0, color: '#FCD34D', textColor: '#D97706', highlight: false },
        { channel: 'SEO', rate: 14.6, color: '#6366F1', textColor: '#4F46E5', highlight: true }
    ];

    const maxRate = 16;

    return (
        <div className="glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent pointer-events-none" />

            <div className="relative z-10 mb-6">
                <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-2">Lead Close Rates</h3>
                <p className="text-sm text-gray-500">Source: HubSpot State of Marketing 2024</p>
            </div>

            {/* Vertical Bar Chart */}
            <div className="flex-1 relative z-10 flex items-end justify-around gap-4 pb-4">
                {data.map((item, index) => (
                    <div key={item.channel} className="flex flex-col items-center flex-1 max-w-[120px]">
                        {/* Percentage Above Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.2 }}
                            className={`mb-3 font-bold ${item.highlight ? 'text-3xl text-indigo-600' : 'text-xl text-gray-600'}`}
                        >
                            {item.rate}%
                        </motion.div>

                        {/* Animated Bar */}
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: `${(item.rate / maxRate) * 100}%`, opacity: 1 }}
                            transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                            className={`w-full rounded-t-xl relative ${item.highlight ? 'shadow-xl shadow-indigo-200' : ''}`}
                            style={{ backgroundColor: item.color }}
                        >
                            {/* Shine effect for SEO bar */}
                            {item.highlight && (
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent rounded-t-xl"
                                    initial={{ y: '-100%' }}
                                    animate={{ y: '100%' }}
                                    transition={{
                                        duration: 2,
                                        delay: 1,
                                        repeat: Infinity,
                                        repeatDelay: 3
                                    }}
                                />
                            )}
                        </motion.div>

                        {/* Channel Label */}
                        <div className={`mt-4 text-center font-${item.highlight ? 'bold' : 'medium'} text-sm ${item.highlight ? 'text-indigo-700' : 'text-gray-600'}`}>
                            {item.channel}
                        </div>
                    </div>
                ))}
            </div>

            {/* 8.5x Better Callout */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="relative z-10 mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-600 rounded-lg"
            >
                <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-sm text-gray-800">
                        <span className="font-bold text-indigo-600 text-lg">8.5× higher conversion</span>
                        <span className="text-gray-600"> — SEO leads convert significantly better than traditional outbound methods</span>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

// --- ROI Comparison Table ---
export const ROITable: React.FC = () => {
    return (
        <div className="glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent pointer-events-none" />

            <div className="relative z-10 mb-6">
                <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-2">The Compound Effect</h3>
                <p className="text-sm text-gray-500">Why renting attention is a losing game.</p>
            </div>

            <div className="flex-1 relative z-10">
                <div className="grid grid-cols-3 gap-4 mb-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-200 pb-2">
                    <div>Metric</div>
                    <div>Paid Ads (PPC)</div>
                    <div className="text-indigo-600">SEO (Organic)</div>
                </div>

                <div className="space-y-4">
                    {[
                        { metric: "Cost Trend", paid: "Increases over time", seo: "Decreases over time", highlight: true },
                        { metric: "Traffic Asset", paid: "Rented (Stop paying = 0)", seo: "Owned (Compounding)", highlight: true },
                        { metric: "Click Quality", paid: "Lower Intent", seo: "High Intent", highlight: false },
                        { metric: "CAC", paid: "$150 - $300+", seo: "$25 - $50", highlight: true },
                        { metric: "ROAS", paid: "2:1 (Linear)", seo: "22:1 (Exponential)", highlight: true }
                    ].map((row, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + (i * 0.1) }}
                            className="grid grid-cols-3 gap-4 text-sm items-center py-2 border-b border-gray-100 last:border-0"
                        >
                            <div className="font-medium text-gray-700">{row.metric}</div>
                            <div className="text-gray-500">{row.paid}</div>
                            <div className={`font-bold ${row.highlight ? 'text-indigo-600' : 'text-gray-900'}`}>{row.seo}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// --- Topical Funnel (Enhanced) ---
export const TopicalFunnel: React.FC = () => {
    return (
        <div className="h-full w-full flex items-center justify-center relative">
            <div className="relative w-full max-w-2xl">
                {/* Level 1: Brand Bible */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="glass-card mb-4 p-6 rounded-2xl border-t-4 border-indigo-600 relative z-30"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-serif font-bold text-xl text-gray-900">Brand Bible</h4>
                            <p className="text-sm text-gray-500">The Source of Truth</p>
                        </div>
                        <div className="bg-indigo-100 p-2 rounded-lg">
                            <Database className="w-6 h-6 text-indigo-600" />
                        </div>
                    </div>
                </motion.div>

                {/* Arrow */}
                <div className="flex justify-center -my-2 relative z-20">
                    <div className="h-8 w-0.5 bg-gray-300"></div>
                </div>

                {/* Level 2: Strategy Pillars */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card mb-4 p-6 rounded-2xl border-t-4 border-purple-600 relative z-20 mx-8"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-serif font-bold text-xl text-gray-900">Strategy Pillars</h4>
                            <p className="text-sm text-gray-500">Core Topics & Entities</p>
                        </div>
                        <div className="bg-purple-100 p-2 rounded-lg">
                            <BarChart className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </motion.div>

                {/* Arrow */}
                <div className="flex justify-center -my-2 relative z-10">
                    <div className="h-8 w-0.5 bg-gray-300"></div>
                </div>

                {/* Level 3: Content Network */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6 rounded-2xl border-t-4 border-pink-600 relative z-10 mx-16"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-serif font-bold text-xl text-gray-900">Content Network</h4>
                            <p className="text-sm text-gray-500">Interlinked Clusters (Money Pages)</p>
                        </div>
                        <div className="bg-pink-100 p-2 rounded-lg">
                            <Globe className="w-6 h-6 text-pink-600" />
                        </div>
                    </div>

                    {/* Internal Linking Visual */}
                    <div className="mt-4 flex space-x-2 justify-center">
                        {[1, 2, 3, 4].map(i => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.8 + (i * 0.1) }}
                                className="w-2 h-2 rounded-full bg-pink-400"
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

// --- Content Network Graph (Terminal Style) ---
export const ContentNetworkGraph: React.FC = () => {
    // Central Hub
    const center = { id: 'root', x: 50, y: 50, color: '#10B981', size: 25, border: true };

    // Sub-hubs (Level 1)
    const subHubs = Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const dist = 25;
        return {
            id: `sub-${i}`,
            x: 50 + Math.cos(angle) * dist,
            y: 50 + Math.sin(angle) * dist,
            color: '#10B981', // Green
            size: 12,
            parent: 'root'
        };
    });

    // Leaves (Level 2)
    const leaves = subHubs.flatMap((hub, i) => {
        const count = 3 + Math.floor(Math.random() * 3); // 3-5 leaves per hub
        return Array.from({ length: count }).map((_, j) => {
            const angle = (j / count) * Math.PI * 2 + (Math.random() * 0.5);
            const dist = 12 + Math.random() * 5;
            // Occasional red node (broken link/error)
            const isError = Math.random() > 0.85;
            return {
                id: `leaf-${hub.id}-${j}`,
                x: hub.x + Math.cos(angle) * dist,
                y: hub.y + Math.sin(angle) * dist,
                color: isError ? '#EF4444' : '#10B981', // Red or Green
                size: 6,
                parent: hub.id
            };
        });
    });

    const nodes = [center, ...subHubs, ...leaves];
    const links = [...subHubs, ...leaves].map(node => ({ source: node.parent, target: node.id }));

    return (
        <div className="w-full h-full flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-5xl aspect-video bg-[#1E1E1E] rounded-lg shadow-2xl overflow-hidden flex flex-col border border-gray-800 font-sans">
                {/* Title Bar */}
                <div className="h-8 bg-[#2D2D2D] flex items-center px-4 space-x-2 border-b border-gray-700 shrink-0">
                    <div className="flex space-x-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                        <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="ml-4 text-[10px] text-gray-400 font-mono opacity-80">Force-Directed Crawl Diagram</span>
                </div>

                {/* Graph Area */}
                <div className="flex-1 relative bg-[#1E1E1E] overflow-hidden">
                    <svg className="w-full h-full absolute inset-0 pointer-events-none">
                        {/* Links */}
                        {links.map((link, i) => {
                            const source = nodes.find(n => n.id === link.source)!;
                            const target = nodes.find(n => n.id === link.target)!;
                            return (
                                <motion.line
                                    key={i}
                                    x1={`${source.x}%`}
                                    y1={`${source.y}%`}
                                    x2={`${target.x}%`}
                                    y2={`${target.y}%`}
                                    stroke="#4B5563"
                                    strokeWidth="1"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.6 }}
                                    transition={{ duration: 1, delay: i * 0.01 }}
                                />
                            );
                        })}

                        {/* Nodes */}
                        {nodes.map((node, i) => (
                            <motion.circle
                                key={node.id}
                                cx={`${node.x}%`}
                                cy={`${node.y}%`}
                                r={node.size / 2} // SVG radius
                                fill={node.color}
                                stroke={node.border ? '#FFFFFF' : 'none'}
                                strokeWidth={node.border ? 2 : 0}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.5 + (i * 0.02) }}
                            />
                        ))}
                    </svg>

                    {/* Top Right Controls Overlay */}
                    <div className="absolute top-4 right-4 bg-[#252526] p-3 rounded border border-gray-700 font-mono text-[10px] text-gray-400 w-40 shadow-lg z-10">
                        <div className="flex justify-between mb-1"><span>Scale Item:</span> <span className="text-[#10B981]">Depth</span></div>
                        <div className="flex justify-between mb-1"><span>Link Length:</span> <span>30</span></div>
                        <div className="flex justify-between"><span>Node Size:</span> <span>5</span></div>
                    </div>

                    {/* Simulated Tooltip & Cursor */}
                    <motion.div
                        initial={{ opacity: 0, x: 20, y: 20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 2, duration: 0.5 }}
                        className="absolute top-[35%] left-[55%] z-20"
                    >
                        {/* Cursor */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="absolute -top-3 -left-3 drop-shadow-md">
                            <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" fill="black" stroke="white" />
                        </svg>

                        {/* Tooltip Box */}
                        <div className="bg-[#1E1E1E]/95 text-white p-3 rounded border border-gray-600 font-mono text-[10px] shadow-xl ml-4 mt-4 w-48">
                            <div className="text-gray-400 mb-1">URL: <span className="text-white">/blog/strategy</span></div>
                            <div className="text-gray-400 mb-1">Inlinks: <span className="text-white">142</span></div>
                            <div className="text-gray-400">Status: <span className="text-[#10B981]">200 OK</span></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

// --- System Mockup (Dashboard Simulation) ---
export const SystemMockup: React.FC = () => {
    return (
        <div className="w-full h-full bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col">
            {/* Window Header */}
            <div className="bg-gray-50 border-b border-gray-200 p-3 flex items-center justify-between">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs text-gray-500 font-medium">Ben AI - Content Network Generator</div>
                <div className="w-16" />
            </div>

            {/* App Layout */}
            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col space-y-6">
                    <div>
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Project</div>
                        <div className="bg-white border border-gray-200 p-2 rounded shadow-sm text-sm font-medium text-gray-700 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                            Acme Corp SEO
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Modules</div>
                        {['Brand Bible', 'Keyword Research', 'Content Planner', 'Article Writer', 'Internal Linking'].map((item, i) => (
                            <div key={i} className={`text-sm px-3 py-2 rounded-md cursor-pointer ${i === 2 ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                                {item}
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto">
                        <div className="bg-indigo-600 text-white text-center py-2 rounded-md text-sm font-bold shadow-md">
                            Generate Network
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 bg-gray-50/50 p-8 overflow-y-auto">
                    <div className="mb-8 flex justify-between items-end">
                        <div>
                            <h2 className="text-2xl font-serif text-gray-900">Content Planner</h2>
                            <p className="text-gray-500 text-sm">Automated pillar and cluster generation based on Brand Bible.</p>
                        </div>
                        <div className="flex space-x-2">
                            <span className="bg-white border border-gray-200 px-3 py-1 rounded text-xs font-medium text-gray-600 shadow-sm">Status: Ready</span>
                        </div>
                    </div>

                    {/* Simulation of rows being generated */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                        <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200 py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                            <div className="col-span-1">#</div>
                            <div className="col-span-5">Topic Title</div>
                            <div className="col-span-2">Type</div>
                            <div className="col-span-2">Vol</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {[
                                { title: "Project Management Software for Startups", type: "Pillar", vol: "12.5k" },
                                { title: "Best Agile Tools 2025", type: "Cluster", vol: "3.2k" },
                                { title: "Kanban vs Scrum Methodology", type: "Cluster", vol: "8.1k" },
                                { title: "Time Tracking Integration Guide", type: "Cluster", vol: "1.5k" },
                                { title: "Remote Team Collaboration Strategies", type: "Cluster", vol: "5.4k" }
                            ].map((row, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="grid grid-cols-12 py-3 px-4 items-center hover:bg-gray-50 transition-colors"
                                >
                                    <div className="col-span-1 text-gray-400 text-xs">{i + 1}</div>
                                    <div className="col-span-5 text-sm font-medium text-gray-800">{row.title}</div>
                                    <div className="col-span-2">
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${row.type === 'Pillar' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {row.type}
                                        </span>
                                    </div>
                                    <div className="col-span-2 text-xs text-gray-500">{row.vol}</div>
                                    <div className="col-span-2 text-right">
                                        <button className="text-indigo-600 text-xs font-bold hover:underline">Edit</button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Fake "Loading" rows */}
                        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center">
                            <div className="flex items-center space-x-2">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full"
                                />
                                <span className="text-xs text-gray-400">AI Generating more topics...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
// --- Three Key Changes ---
// --- Three Key Changes ---
export const ThreeKeyChanges: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col justify-center space-y-8 px-4">
            {/* Three Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1: Fragmented Search */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card rounded-2xl p-8 border-red-200 bg-red-50/20 relative"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-red-400 rounded-t-2xl"></div>
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg border-4 border-white">
                        1
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4 text-center">Fragmented Search</h3>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-white/80 border border-red-100 text-gray-800 rounded-lg px-4 py-3 text-sm font-bold text-center shadow-sm">
                            ChatGPT
                        </div>
                        <div className="bg-white/80 border border-emerald-100 text-gray-800 rounded-lg px-4 py-3 text-sm font-bold text-center shadow-sm">
                            Google
                        </div>
                        <div className="bg-gray-900 text-white rounded-lg px-4 py-3 text-sm font-bold text-center shadow-sm">
                            Reddit
                        </div>
                        <div className="bg-white/80 border border-amber-100 text-gray-800 rounded-lg px-4 py-3 text-sm font-bold text-center shadow-sm">
                            Perplexity
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 text-center font-medium">
                        People use multiple sources to find information
                    </p>
                </motion.div>

                {/* Card 2: More Informed Users */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card rounded-2xl p-8 border-emerald-200 bg-emerald-50/20 relative"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 rounded-t-2xl"></div>
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg border-4 border-white">
                        2
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4 text-center">More Informed Users</h3>

                    <div className="space-y-4 mb-6">
                        {/* Traditional Search Era */}
                        <div className="bg-white/60 border border-red-100 rounded-xl p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <XCircle className="w-4 h-4 text-red-600" />
                                <span className="text-xs font-bold text-red-900 uppercase">Traditional Search Era</span>
                            </div>
                            <div className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full inline-block">
                                30% Informed
                            </div>
                        </div>

                        {/* AI Search Era */}
                        <div className="bg-white/80 border border-emerald-100 rounded-xl p-4 backdrop-blur-sm shadow-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <CheckCircle className="w-4 h-4 text-emerald-600" />
                                <span className="text-xs font-bold text-emerald-900 uppercase">AI Search Era</span>
                            </div>
                            <div className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full inline-block">
                                85% Informed
                            </div>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 text-center font-medium">
                        Users arrive pre-educated about your product
                    </p>
                </motion.div>

                {/* Card 3: Conversational Search */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card rounded-2xl p-8 border-blue-200 bg-blue-50/20 relative"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 rounded-t-2xl"></div>
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg border-4 border-white">
                        3
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4 text-center">Conversational Search</h3>

                    <div className="space-y-3 mb-6">
                        {/* Keywords */}
                        <div className="bg-white/80 border border-blue-100 rounded-lg p-3 backdrop-blur-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="w-4 h-4 text-blue-600" />
                                <span className="text-xs font-bold text-blue-900 uppercase">Keywords</span>
                            </div>
                            <p className="text-xs text-gray-600 italic">
                                "project management software"
                            </p>
                        </div>

                        {/* Conversations */}
                        <div className="bg-emerald-50 border-l-4 border-emerald-400 rounded-r-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <MessageSquare className="w-4 h-4 text-emerald-600" />
                                <span className="text-xs font-bold text-emerald-900">Conversations</span>
                            </div>
                            <p className="text-xs text-gray-600 italic">
                                "What should I look for in PM tools for remote teams?"
                            </p>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 text-center">
                        Natural language replaces keyword thinking
                    </p>
                </motion.div>
            </div>

            {/* Bottom Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-r from-emerald-50 via-white to-red-50 rounded-2xl p-6 border border-gray-200 shadow-md"
            >
                <div className="flex items-center justify-center gap-3">
                    <Zap className="w-6 h-6 text-indigo-600" />
                    <p className="text-lg font-bold text-gray-900">
                        The Future: AI Will Dominate More of the User Journey
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

// --- Buyer Journey Flow ---

export const BuyerJourneyFlow: React.FC = () => {
    return (
        <div className="w-full space-y-8">
            {/* Three Search Types */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Informational Searches */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-5 border-t-4 border-red-400 shadow-md"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Search className="w-5 h-5 text-red-500" />
                        <h4 className="font-bold text-gray-900">Informational Searches</h4>
                    </div>
                    <div className="bg-red-50 rounded-lg px-3 py-2 border border-red-100">
                        <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4 text-red-600" />
                            <span className="text-sm font-semibold text-red-900">AI Taking Over</span>
                        </div>
                    </div>
                </motion.div>

                {/* Navigational Searches */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-5 border-t-4 border-gray-400 shadow-md"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Target className="w-5 h-5 text-gray-600" />
                        <h4 className="font-bold text-gray-900">Navigational Searches</h4>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
                        <div className="flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-semibold text-gray-900">Google → AI Shift</span>
                        </div>
                    </div>
                </motion.div>

                {/* Commercial Searches */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-2xl p-5 border-t-4 border-emerald-400 shadow-md"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <ShoppingCart className="w-5 h-5 text-emerald-600" />
                        <h4 className="font-bold text-gray-900">Commercial Searches</h4>
                    </div>
                    <div className="bg-emerald-50 rounded-lg px-3 py-2 border border-emerald-100">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm font-semibold text-emerald-900">Google Dominant</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Example Buyer Journey */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center gap-2 mb-6">
                    <BarChart className="w-6 h-6 text-indigo-600" />
                    <h4 className="font-bold text-gray-900 text-lg">Example Buyer Journey: Project Management Software</h4>
                </div>

                {/* Journey Steps */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {/* Step 1: Discovery */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 bg-red-500 text-white rounded-full text-sm font-bold mb-3 mx-auto">
                            1
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mb-2 text-center">Discovery</h5>
                        <div className="bg-red-500 text-white rounded-lg px-3 py-2 text-xs font-semibold text-center mb-3">
                            AI Chat
                        </div>
                        <p className="text-xs text-gray-500 italic text-center leading-relaxed">
                            "What should I look for in project management software?"
                        </p>
                    </motion.div>

                    {/* Step 2: Research */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 bg-emerald-500 text-white rounded-full text-sm font-bold mb-3 mx-auto">
                            2
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mb-2 text-center">Research</h5>
                        <div className="bg-emerald-500 text-white rounded-lg px-3 py-2 text-xs font-semibold text-center mb-3">
                            Google
                        </div>
                        <p className="text-xs text-gray-500 italic text-center leading-relaxed">
                            "Project management software with time tracking"
                        </p>
                    </motion.div>

                    {/* Step 3: Validation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 bg-emerald-500 text-white rounded-full text-sm font-bold mb-3 mx-auto">
                            3
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mb-2 text-center">Validation</h5>
                        <div className="bg-emerald-500 text-white rounded-lg px-3 py-2 text-xs font-semibold text-center mb-3">
                            Google + AI
                        </div>
                        <p className="text-xs text-gray-500 italic text-center leading-relaxed">
                            Sees brand in search results & AI suggestions
                        </p>
                    </motion.div>

                    {/* Step 4: Comparison */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 bg-gray-900 text-white rounded-full text-sm font-bold mb-3 mx-auto">
                            4
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mb-2 text-center">Comparison</h5>
                        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 text-xs font-semibold text-center mb-3">
                            Reddit/YouTube
                        </div>
                        <p className="text-xs text-gray-500 italic text-center leading-relaxed">
                            Reviews and comparisons with alternatives
                        </p>
                    </motion.div>

                    {/* Step 5: Decision */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 bg-gray-900 text-white rounded-full text-sm font-bold mb-3 mx-auto">
                            5
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mb-2 text-center">Decision</h5>
                        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 text-xs font-semibold text-center mb-3">
                            Direct
                        </div>
                        <p className="text-xs text-gray-500 italic text-center leading-relaxed">
                            Types brand name directly in browser
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};


// --- Before vs Now Visual ---
// --- Before vs Now Visual ---
export const BeforeVsNow: React.FC = () => {
    return (
        <div className="flex items-center justify-between gap-6 w-full mt-8 px-4">
            {/* Before Card */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-2xl p-8 border-red-200 bg-red-50/30 relative flex-1 h-56 flex flex-col items-center justify-center"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-300 to-red-500"></div>
                <div className="absolute -top-3 -left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                    Before
                </div>
                <h4 className="font-bold text-gray-900 mb-6 text-lg">Single Source</h4>
                <div className="bg-gray-900 text-white px-6 py-3 rounded-xl font-medium shadow-lg flex items-center gap-3 transform hover:scale-105 transition-transform">
                    <GoogleLogo className="w-5 h-5 text-white" />
                    Google Search
                </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="text-gray-400"
            >
                <ArrowRight className="w-8 h-8" />
            </motion.div>

            {/* Now Card */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-heavy rounded-2xl p-8 border-emerald-400 bg-emerald-50/30 relative flex-[1.5] h-56 flex flex-col items-center justify-center shadow-xl"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                <div className="absolute -top-3 -left-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                    Now
                </div>
                <h4 className="font-bold text-gray-900 mb-6 text-center text-lg">Multiple Sources</h4>

                <div className="grid grid-cols-3 gap-3 w-full">
                    {/* Row 1 */}
                    <div className="bg-white/80 text-gray-900 border border-red-100 p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        ChatGPT
                    </div>
                    <div className="bg-white/80 text-gray-900 border border-red-100 p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        Perplexity
                    </div>
                    <div className="bg-white/80 text-gray-900 border border-red-100 p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        Claude
                    </div>

                    {/* Row 2 */}
                    <div className="bg-emerald-100 text-emerald-800 border border-emerald-200 p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        Google AI
                    </div>
                    <div className="bg-emerald-100 text-emerald-800 border border-emerald-200 p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        Google Search
                    </div>
                    <div className="bg-gray-900 text-white p-2 rounded-lg text-xs font-bold flex items-center justify-center shadow-sm hover:shadow-md transition-all">
                        Social/Forums
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
