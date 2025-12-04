
import React from 'react';
import { X, Check, Target, Search, Grid3x3, BarChart3, FileText, Zap, History, TrendingUp, AlertTriangle } from 'lucide-react';

export const AIOpportunity = () => {
    return (
        <div className="flex flex-col h-full z-10 justify-center px-8">
            <div className="max-w-7xl w-full mx-auto space-y-8">

                {/* Top Section: How Most People Use AI vs Strategic AI Usage */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Left: How Most People Use AI */}
                    <div className="glass-card rounded-2xl p-8 border-red-200 bg-red-50/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                <X className="w-5 h-5 text-red-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">How Most People Use AI</h3>
                        </div>

                        <div className="bg-white/60 border border-red-100 rounded-xl p-5 mb-6 backdrop-blur-sm">
                            <div className="text-xs font-bold text-red-500 uppercase mb-2 tracking-wider">Typical Prompt:</div>
                            <p className="text-sm text-gray-600 italic font-medium">"Write a blog post about project management"</p>
                        </div>

                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>Generic ChatGPT prompts</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>Publish whatever AI outputs</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>No research or strategy</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>Panic-publishing garbage content</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span>Zero optimization for AI citations</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right: Strategic AI Usage */}
                    <div className="glass-card rounded-2xl p-8 border-emerald-200 bg-emerald-50/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                                <Check className="w-5 h-5 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Strategic AI Usage</h3>
                        </div>

                        <div className="bg-white/60 border border-emerald-100 rounded-xl p-5 mb-6 backdrop-blur-sm">
                            <div className="text-xs font-bold text-emerald-600 uppercase mb-2 tracking-wider">Our Approach:</div>
                            <p className="text-sm text-gray-800 font-bold">AI across the ENTIRE SEO process</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <Target className="w-6 h-6 text-red-500 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Strategy Creation</div>
                            </div>
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <Search className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Deep Research</div>
                            </div>
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <Grid3x3 className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Topic Clusters</div>
                            </div>
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <BarChart3 className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Gap Analysis</div>
                            </div>
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <FileText className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Content Creation</div>
                            </div>
                            <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
                                <Zap className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                                <div className="text-xs font-bold text-gray-900">Scale Quality</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: The Current Market Reality */}
                <div>
                    <h3 className="text-xl font-bold text-center text-gray-900 mb-6">The Current Market Reality</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Traditional Agencies */}
                        <div className="glass-card rounded-2xl p-6 text-center border-red-100 bg-red-50/20 hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 rounded-full bg-red-100 mx-auto mb-4 flex items-center justify-center">
                                <History className="w-8 h-8 text-red-500" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-3">Traditional Agencies</h4>
                            <div className="text-sm text-gray-600 space-y-1.5">
                                <p>Still using 2019 strategies</p>
                                <p>Armies of writers</p>
                                <p>Ignoring AI completely</p>
                            </div>
                        </div>

                        {/* THE GAP */}
                        <div className="glass-heavy rounded-2xl p-6 text-center border-emerald-400 bg-gradient-to-b from-emerald-400 to-emerald-500 shadow-xl transform scale-105 z-10">
                            <div className="inline-block bg-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-4 border border-white/30 tracking-wider">
                                THE GAP
                            </div>
                            <div className="w-16 h-16 rounded-full bg-white/20 mx-auto mb-4 flex items-center justify-center backdrop-blur-sm border border-white/30">
                                <TrendingUp className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-xl font-bold text-white mb-2">Real Opportunity</div>
                            <p className="text-emerald-50 text-sm font-medium">Where smart money is moving</p>
                        </div>

                        {/* Panic Publishers */}
                        <div className="glass-card rounded-2xl p-6 text-center border-amber-100 bg-amber-50/20 hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 rounded-full bg-amber-100 mx-auto mb-4 flex items-center justify-center">
                                <AlertTriangle className="w-8 h-8 text-amber-500" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-3">Panic Publishers</h4>
                            <div className="text-sm text-gray-600 space-y-1.5">
                                <p>Flooding with AI garbage</p>
                                <p>No strategy or quality</p>
                                <p>Getting penalized</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
