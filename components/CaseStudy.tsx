import React from 'react';
import { TrendingUp, Users, Search, Link, DollarSign, Globe, Bot, ArrowRight, X, Check } from 'lucide-react';

export const CaseStudy = () => {
    return (
        <div className="flex flex-col h-full z-10 justify-center items-center px-8">
            <div className="max-w-7xl w-full">
                {/* Three Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* BEFORE Column */}
                    <div className="glass-card rounded-2xl p-8 border-red-200 bg-red-50/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-300 to-red-500"></div>
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-red-500 uppercase tracking-wide flex items-center justify-center gap-2">
                                <X className="w-6 h-6" /> Before
                            </h3>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-red-100 pb-2">
                                <div className="text-sm text-gray-600 font-medium">Organic Traffic</div>
                                <div className="text-2xl font-bold text-gray-800">9,000/mo</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-red-100 pb-2">
                                <div className="text-sm text-gray-600 font-medium">Organic Keywords</div>
                                <div className="text-2xl font-bold text-gray-800">2,300</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-red-100 pb-2">
                                <div className="text-sm text-gray-600 font-medium">Top 3 Rankings</div>
                                <div className="text-2xl font-bold text-gray-800">87</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-red-100 pb-2">
                                <div className="text-sm text-gray-600 font-medium">Traffic Source</div>
                                <div className="text-lg font-bold text-gray-800">India / 3rd World</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-red-100 pb-2">
                                <div className="text-sm text-gray-600 font-medium">AI Citations</div>
                                <div className="text-2xl font-bold text-gray-800">0</div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600 font-medium">SEO Costs</div>
                                <div className="text-2xl font-bold text-gray-800">$3-5K/mo</div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-red-200/50 bg-red-50/50 -mx-8 -mb-8 p-8">
                            <div className="text-xs font-bold text-red-500 uppercase mb-3 tracking-wider">Problems</div>
                            <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                <li className="flex items-start gap-2"><span className="text-red-400">•</span> Flat growth for months</li>
                                <li className="flex items-start gap-2"><span className="text-red-400">•</span> 2-5 manual posts/month</li>
                                <li className="flex items-start gap-2"><span className="text-red-400">•</span> Sales stagnant</li>
                                <li className="flex items-start gap-2"><span className="text-red-400">•</span> Wrong target market</li>
                                <li className="flex items-start gap-2"><span className="text-red-400">•</span> High overhead, no results</li>
                            </ul>
                        </div>
                    </div>

                    {/* AFTER Column */}
                    <div className="glass-heavy rounded-2xl p-8 border-emerald-400 bg-emerald-50/30 relative overflow-hidden shadow-xl transform scale-105 z-10">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-emerald-600 uppercase tracking-wide flex items-center justify-center gap-2">
                                <Check className="w-6 h-6" /> After (with AI SEO)
                            </h3>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">Organic Traffic</div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-gray-900">16,500/mo</div>
                                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full inline-block">+83%</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">Organic Keywords</div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-gray-900">9,800</div>
                                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full inline-block">+7.5K</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">Top 3 Rankings</div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-gray-900">725</div>
                                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full inline-block">+638</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">Traffic Source</div>
                                <div className="text-lg font-bold text-gray-900">USA (39.2%)</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">AI Citations</div>
                                <div className="text-3xl font-bold text-gray-900">650/mo</div>
                            </div>

                            <div className="flex items-center justify-between border-b border-emerald-200/50 pb-2">
                                <div className="text-sm text-gray-700 font-medium">Backlinks</div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-gray-900">4,400</div>
                                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full inline-block">+3.2K</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-700 font-medium">SEO Costs</div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-gray-900">$1K/mo</div>
                                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full inline-block">-80%</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KEY WINS Column */}
                    <div className="space-y-6 flex flex-col justify-center">
                        <div className="glass-card rounded-2xl p-6 border-emerald-200 bg-emerald-50/20 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-400"></div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <DollarSign className="w-6 h-6 text-emerald-600" />
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-gray-900">2x</div>
                                    <div className="text-sm text-gray-600 font-medium">Revenue from Organic</div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card rounded-2xl p-6 border-emerald-200 bg-emerald-50/20 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-400"></div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-emerald-600" />
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-gray-900">1.5x</div>
                                    <div className="text-sm text-gray-600 font-medium">Conversion Rate</div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card rounded-2xl p-6 border-amber-200 bg-amber-50/20 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-amber-400"></div>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                                    <Bot className="w-6 h-6 text-amber-600" />
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-gray-900">0 → 650</div>
                                    <div className="text-sm text-gray-600 font-medium">AI Citations / Month</div>
                                </div>
                            </div>
                            <div className="text-xs text-gray-500 pl-16">ChatGPT • Perplexity • Google AI</div>
                        </div>

                        <div className="glass-card rounded-2xl p-6 border-blue-200 bg-blue-50/20 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-blue-400"></div>
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                                    <Users className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-gray-900">$5K → $1K</div>
                                    <div className="text-sm text-gray-600 font-medium">Monthly SEO Costs</div>
                                </div>
                            </div>
                            <div className="pl-16 text-xs text-gray-500 space-y-1">
                                <div>• Reduced headcount (automated)</div>
                                <div>• Competitive get minimal AI citations</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
