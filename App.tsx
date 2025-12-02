import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Brain, ShoppingCart } from 'lucide-react';
import { SlideLayout } from './components/SlideLayout';
import { Logo } from './components/Logo';
import {
    IntroBlobs,
    SearchSimulation,
    MessyMiddleDiagram,
    FragmentedJourney,
    LeadCloseRates,
    ROITable,
    TopicalFunnel,
    ContentNetworkGraph,
    SystemMockup
} from './components/Visuals';

// --- Slides Configuration ---
const slides = [
    // SLIDE 0: High-End Intro
    {
        act: "Start",
        title: "",
        content: (
            <div className="flex flex-col h-full justify-center items-center relative z-10">
                <IntroBlobs />
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-center z-10 backdrop-blur-md bg-white/40 p-16 rounded-[3rem] border border-white/50 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
                    <div className="relative z-10 flex flex-col items-center">
                        <Logo className="h-24 md:h-32 mb-6" variant="dark" />
                        <div className="h-1 w-24 bg-gray-900 mx-auto mb-8 rounded-full opacity-20"></div>
                        <p className="text-xl md:text-2xl text-gray-800 tracking-[0.15em] uppercase font-light font-display">
                            Master Brand Visibility in AI-Powered Search
                        </p>
                        <div className="mt-6 text-sm font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                            SEO Agency in a Box
                        </div>
                    </div>
                </motion.div>
            </div>
        )
    },

    // SLIDE 1: The New Landscape
    {
        act: "The Shift",
        title: "The Fragmented User Journey",
        content: (
            <div className="flex flex-col md:flex-row items-center justify-between gap-16 h-full">
                <div className="w-full md:w-1/2 space-y-8 z-10">
                    <div className="space-y-4">
                        <p className="text-3xl md:text-4xl font-serif text-gray-900 leading-tight">
                            "The user journey is <span className="italic text-indigo-600">fragmenting</span>."
                        </p>
                        <p className="text-gray-600 text-lg border-l-4 border-indigo-200 pl-6 leading-relaxed">
                            Search behavior is no longer linear. It's a web of AI answers, zero-click results, and scattered platforms—each capturing a piece of buyer attention before you ever see them.
                        </p>
                    </div>
                    <div className="glass-card p-6 rounded-xl border border-white/60 text-sm text-gray-700 shadow-lg">
                        <div className="flex items-center mb-2 text-indigo-600 font-bold uppercase tracking-wider text-xs">
                            <span className="mr-2 text-lg">💡</span> Insight
                        </div>
                        60% of searches now end without a click. The goal should not be ranking but being <span className="font-bold text-gray-900">omnipresent</span>.
                    </div>
                </div>
                <div className="w-full md:w-1/2 z-10">
                    <SearchSimulation />
                </div>
            </div>
        )
    },

    // SLIDE 2: Buyer Behavior Split
    {
        act: "The Shift",
        title: "Demand Has Split",
        content: (
            <div className="h-full flex flex-col items-center justify-center z-10">
                <p className="text-xl text-gray-500 mb-12 max-w-4xl font-light leading-relaxed text-center">
                    Commercial intent didn't vanish. It moved to two distinct surfaces: <span className="font-medium text-gray-900">Sensemaking</span> and <span className="font-medium text-gray-900">Action</span>.
                </p>

                {/* Two Glass Cards for Modes - Centered */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
                    {/* Sensemaking Mode Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-6 rounded-2xl border border-amber-200 bg-amber-50/40 backdrop-blur-md shadow-lg"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-amber-100 rounded-xl">
                                <Brain className="w-5 h-5 text-amber-600" />
                            </div>
                            <h3 className="text-xl font-serif text-amber-900 font-bold">Sensemaking mode</h3>
                        </div>
                        <div className="text-xs uppercase tracking-widest text-amber-600 mb-3 font-semibold">Learn / Decide</div>
                        <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                            <p>
                                When buyers are clarifying what to buy and why, they're increasingly turning to <span className="font-semibold text-gray-900">LLM answers</span> (ChatGPT, Perplexity, Google's AI Overviews).
                            </p>
                            <p>
                                These systems lean heavily on <span className="font-semibold text-gray-900">UGC sources</span> like Reddit/YouTube/Quora & high authority websites so the "research" clicks (and influence) often happen there before they head back to a brand.
                            </p>
                        </div>
                    </motion.div>

                    {/* Task Mode Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-6 rounded-2xl border border-emerald-200 bg-emerald-50/40 backdrop-blur-md shadow-lg"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-emerald-100 rounded-xl">
                                <ShoppingCart className="w-5 h-5 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-serif text-emerald-900 font-bold">Task mode</h3>
                        </div>
                        <div className="text-xs uppercase tracking-widest text-emerald-600 mb-3 font-semibold">Buy / Act Now</div>
                        <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                            <p>
                                Shoppers with high commercial intent still start on <span className="font-semibold text-gray-900">Google and retail marketplaces</span> because they want prices, inventory, delivery dates, returns, and reviews.
                            </p>
                            <p>
                                That's why <span className="font-semibold text-gray-900">retail media "search" keeps growing</span> (Google, Meta ads are scaling). Budgets follow that intent because it converts.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        )
    },

    // SLIDE 3: Attribution
    {
        act: "The Problem",
        title: "Attribution is Broken",
        content: (
            <div className="h-full flex flex-col z-10">
                <div className="mb-8 max-w-4xl">
                    <p className="text-xl text-gray-600 leading-relaxed">
                        Google search volume grew by <span className="text-indigo-600 font-bold text-2xl">21%</span> in July 2025 despite AI disruption. The traffic is there, but the tracking is blind.
                    </p>
                </div>
                <div className="flex-1">
                    <FragmentedJourney />
                </div>
            </div>
        )
    },

    // SLIDE 4: ROI Data (Why SEO is Alive)
    {
        act: "The Data",
        title: "Why SEO Remains One of the Best Acquisition Channels",
        content: (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full z-10">
                <div className="flex flex-col justify-center">
                    <p className="text-gray-500 mb-6 text-lg leading-relaxed">
                        Ads get more expensive every quarter. Outreach gets ignored. But organic intent? It converts at <span className="font-bold text-indigo-600">14.6%</span>.
                    </p>
                    <div className="h-[400px]">
                        <LeadCloseRates />
                    </div>
                </div>
                <div className="flex flex-col justify-center">
                    <p className="text-gray-500 mb-6 text-lg leading-relaxed">
                        The math is simple: <span className="font-semibold text-gray-900">Build assets that compound</span> vs. <span className="text-gray-400">Rent attention that disappears</span>.
                    </p>
                    <div className="h-[400px]">
                        <ROITable />
                    </div>
                </div>
            </div>
        )
    },

    // SLIDE 5: Why B2B Can't Ignore This (NEW)
    {
        act: "The Data",
        title: "Why B2B Can't Ignore This",
        content: (
            <div className="flex flex-col h-full z-10 justify-center">
                <p className="text-xl text-gray-500 mb-8 max-w-4xl leading-relaxed">
                    Users now get answers synthesized from multiple sources before they ever click
                </p>

                <div className="max-w-5xl space-y-6 mb-8">
                    <p className="text-gray-600 text-lg leading-relaxed">
                        In AI Overviews, traditional blue-link clicks have dropped to <span className="font-bold text-indigo-600">~1% of visits</span>. But that doesn't mean intent disappeared—it means the experience shifted.
                    </p>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        They arrive at your site more informed, with higher intent, and pre-qualified through education.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
                        <div className="glass-card p-6 rounded-xl border border-indigo-100">
                            <div className="text-4xl font-bold text-indigo-600 mb-2">57-70%</div>
                            <div className="text-sm text-gray-600">of the B2B journey happens before a buyer ever talks to sales</div>
                        </div>
                        <div className="glass-card p-6 rounded-xl border border-indigo-100">
                            <div className="text-sm text-gray-900 font-semibold mb-2">Stakeholders self-serve</div>
                            <div className="text-sm text-gray-600">across search surfaces</div>
                        </div>
                        <div className="glass-card p-6 rounded-xl border border-indigo-100">
                            <div className="text-sm text-gray-900 font-semibold mb-2">If you're not findable</div>
                            <div className="text-sm text-gray-600">you're not considered</div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl border border-amber-200 bg-amber-50/50">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">💡</span>
                            <div>
                                <div className="text-gray-700">Ahrefs found that AI search visitors—just <span className="font-bold text-indigo-600">0.5% of traffic</span>—drove <span className="font-bold text-indigo-600">12.1% of signups</span>.</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 p-4 border-l-4 border-indigo-300 bg-indigo-50/30">
                        <p className="text-sm text-gray-600 italic">
                            <span className="font-semibold text-gray-900">Insight:</span> Measure visibility and influence across the whole search landscape, not just Google sessions.
                        </p>
                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500 text-lg">
                            But what makes AI search convert so differently? Let's break it down.
                        </p>
                    </div>
                </div>
            </div>
        )
    },

    // SLIDE 6: AI Search vs. Traditional Search (NEW)
    {
        act: "The Strategy",
        title: "Two Search Experiences. Two Buyer Mindsets.",
        content: (
            <div className="flex flex-col h-full z-10 justify-center">
                <p className="text-xl text-gray-500 mb-8 max-w-4xl leading-relaxed">
                    Understanding the difference is how you capture both.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Traditional Search */}
                    <div className="glass-card p-8 rounded-2xl border border-gray-200 bg-white/40 backdrop-blur-md shadow-lg">
                        <div className="text-2xl font-serif mb-6 text-gray-900">Traditional Search</div>
                        <ul className="space-y-4 text-gray-600">
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Users type keywords</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Get a list of ranked links</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Browse multiple pages to piece together an answer</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Each query starts fresh—no memory</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span className="text-gray-400">Lower intent, higher bounce</span>
                            </li>
                        </ul>
                    </div>

                    {/* AI Search */}
                    <div className="glass-card p-8 rounded-2xl border border-indigo-200 bg-indigo-50/40 backdrop-blur-md shadow-lg">
                        <div className="text-2xl font-serif mb-6 text-indigo-900">AI Search</div>
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Users ask full questions</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Get synthesized, contextual answers instantly</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Conversational—remembers prior questions</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></span>
                                <span>Multiple perspectives woven together</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></span>
                                <span className="font-semibold text-indigo-900">Higher intent, pre-qualified, trust already forming</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-xl border border-amber-200 bg-amber-50/50 max-w-4xl">
                    <div className="flex items-start gap-3">
                        <span className="text-xl">💡</span>
                        <div className="text-gray-700">
                            The user arriving from AI search has already done their homework. They're not browsing—they're deciding.
                        </div>
                    </div>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-6">
                    <p className="text-gray-500 text-lg">
                        So how do you show up in both? That's where the strategy shifts.
                    </p>
                </div>
            </div>
        )
    },

    // SLIDE 7: The Funnel Strategy
    {
        act: "The Strategy",
        title: "The Semantic Funnel",
        content: (
            <div className="flex flex-col md:flex-row gap-12 h-full z-10">
                <div className="w-full md:w-1/3 flex flex-col justify-center space-y-6">
                    <h3 className="text-3xl font-serif leading-tight">From Brand Bible to <br /><span className="italic text-indigo-600">Money Pages</span></h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                        Stop writing random blog posts. Build a connected knowledge graph that forces crawl depth.
                    </p>
                    <ul className="space-y-4 text-sm text-gray-500 mt-4">
                        <li className="flex items-start">
                            <span className="font-bold text-gray-900 mr-2">01.</span>
                            Brand Bible provides context.
                        </li>
                        <li className="flex items-start">
                            <span className="font-bold text-gray-900 mr-2">02.</span>
                            Pillars establish authority.
                        </li>
                        <li className="flex items-start">
                            <span className="font-bold text-gray-900 mr-2">03.</span>
                            Clusters capture long-tail intent.
                        </li>
                    </ul>
                </div>
                <div className="w-full md:w-2/3">
                    <TopicalFunnel />
                </div>
            </div>
        )
    },

    // SLIDE 6: The Network (Force Graph)
    {
        act: "The Strategy",
        title: "The Content Network",
        content: (
            <div className="flex flex-col h-full z-10">
                <div className="mb-6 flex justify-between items-end">
                    <p className="text-lg text-gray-600 max-w-2xl">
                        This is what a healthy site structure looks like to a crawler. <span className="text-green-600 font-bold">Green</span> is indexable, connected, and flowing authority.
                    </p>
                </div>
                <div className="flex-1 bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                    <ContentNetworkGraph />
                </div>
            </div>
        )
    },

    // SLIDE 7: The System (Mockup)
    {
        act: "The System",
        title: "Automate the Map",
        content: (
            <div className="flex flex-col h-full z-10">
                <div className="mb-6 max-w-2xl">
                    <p className="text-lg text-gray-600">
                        We built the system to take your Brand Bible and <span className="text-indigo-600 font-semibold">auto-generate this entire network</span>.
                    </p>
                </div>
                <div className="flex-1">
                    <SystemMockup />
                </div>
            </div>
        )
    }
];

// --- Main App Component ---
export default function App() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(prev => prev + 1);
        }
    }, [currentSlide]);

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
        }
    }, [currentSlide]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, prevSlide]);

    return (
        <div className="bg-[#F7F7F5] h-screen w-screen text-gray-900 overflow-hidden relative selection:bg-indigo-100 selection:text-indigo-900 font-sans">

            {/* Intro Background Blobs (Global if needed, but put locally in slide 0) */}

            {/* Navigation Controls (Overlay) */}
            <div className="absolute bottom-8 right-8 flex space-x-2 z-50">
                <button
                    onClick={prevSlide}
                    disabled={currentSlide === 0}
                    className="p-3 bg-white/50 backdrop-blur border border-gray-200 rounded-full hover:bg-white disabled:opacity-30 transition-all shadow-sm group"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600 group-hover:text-black" />
                </button>
                <button
                    onClick={nextSlide}
                    disabled={currentSlide === slides.length - 1}
                    className="p-3 bg-black text-white border border-black rounded-full hover:bg-gray-800 disabled:opacity-30 transition-all shadow-lg"
                >
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>



            {/* Slides Transition Wrapper */}
            <div className="w-full h-full relative">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // Bezier for smooth apple-like motion
                        className="w-full h-full"
                    >
                        <SlideLayout
                            act={slides[currentSlide].act}
                            title={slides[currentSlide].title}
                            slideIndex={currentSlide}
                            totalSlides={slides.length}
                            hideHeader={currentSlide === 0}
                        >
                            {slides[currentSlide].content}
                        </SlideLayout>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Global Texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/cream-dust.png')] z-0"></div>
        </div>
    );
}