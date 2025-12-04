import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X, Check } from 'lucide-react';

export const OldVsNewSeo = () => {
    const items = [
        {
            old: {
                title: "Keyword Research",
                desc: "Hunt for high-traffic, low-competition keywords"
            },
            new: {
                title: "Topical Authority",
                desc: "Build comprehensive topic clusters covering every angle"
            }
        },
        {
            old: {
                title: "5,000-Word Skyscrapers",
                desc: "Long articles stuffed with keywords"
            },
            new: {
                title: "Intent-Based Content",
                desc: "Quick summaries first, then dive deeper for conversational queries"
            }
        },
        {
            old: {
                title: "Backlinks Only",
                desc: "Focus on traditional link building from websites"
            },
            new: {
                title: "Evidence Mix & Omnipresence",
                desc: "Be where AI searches for data",
                tags: ["Wikipedia 47%", "Reddit 21%", "YouTube 21%"]
            }
        },
        {
            old: {
                title: "Basic On-Page SEO",
                desc: "Title tags, meta descriptions, H1s"
            },
            new: {
                title: "LLM-Usable Format",
                desc: "Make content AI-extractable",
                tags: ["Schema", "FAQs", "TL;DR", "Lists", "Clear Headers"]
            }
        },
        {
            old: {
                title: "Top-Down Strategy",
                desc: "Start with awareness content, hope for conversions"
            },
            new: {
                title: "Bottom-Up Conversion Focus",
                desc: "Start with conversion pages. What questions lead there? Build upwards.",
                badge: "MOST IMPORTANT"
            }
        }
    ];

    return (
        <div className="h-full w-full overflow-y-auto pr-4 pb-8 custom-scrollbar">
            <div className="space-y-6 max-w-6xl mx-auto px-4">
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative flex flex-col md:flex-row items-stretch gap-4 md:gap-8 ${index === 4 ? 'p-6 rounded-3xl border border-emerald-200 bg-emerald-50/30' : ''}`}
                    >
                        {/* Old Way */}
                        <div className={`flex-1 p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:shadow-md ${index === 4 ? 'bg-white/60 border-red-200' : 'bg-white/40 border-red-100 hover:border-red-200'}`}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                                    <X className="w-3 h-3 text-red-600" />
                                </div>
                                <span className="text-xs font-bold tracking-wider text-red-600 uppercase">Old</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{item.old.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{item.old.desc}</p>
                        </div>

                        {/* Arrow */}
                        <div className="flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center border border-gray-200 shadow-sm">
                                <ArrowRight className="w-4 h-4 text-gray-400 md:rotate-0 rotate-90" />
                            </div>
                        </div>

                        {/* New Way */}
                        <div className={`flex-1 p-6 rounded-2xl border relative backdrop-blur-md transition-all duration-300 hover:shadow-lg ${index === 4 ? 'bg-white/80 border-emerald-300 ring-2 ring-emerald-500/10' : 'bg-white/60 border-emerald-100 hover:border-emerald-200'}`}>
                            {item.new.badge && (
                                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wide border border-white/20">
                                    {item.new.badge}
                                </div>
                            )}
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span className="text-xs font-bold tracking-wider text-emerald-600 uppercase">New</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{item.new.title}</h3>
                            <p className="text-gray-700 text-sm mb-3 leading-relaxed">{item.new.desc}</p>

                            {item.new.tags && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {item.new.tags.map((tag, i) => (
                                        <span key={i} className="text-[10px] font-semibold bg-gray-900 text-white px-2.5 py-1 rounded-full shadow-sm">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
