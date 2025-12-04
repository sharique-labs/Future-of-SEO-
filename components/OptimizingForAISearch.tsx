import React from 'react';
import { Settings, Target, Trophy, Check } from 'lucide-react';

export const OptimizingForAISearch = () => {
    return (
        <div className="flex flex-col h-full z-10 justify-center items-center px-8">
            {/* Centered Cards Grid */}
            <div className="max-w-6xl w-full">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1: Technical Hygiene */}
                    <div className="glass-card rounded-2xl p-8 card-hover group">
                        <div className="mb-6 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center shadow-lg">
                                <Settings className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Technical Hygiene</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Crawlable site structure</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Fast loading speed</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Mobile-friendly design</span>
                            </li>
                        </ul>
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <p className="text-xs text-gray-500 italic text-center">AI won't recommend broken sites</p>
                        </div>
                    </div>

                    {/* Card 2: Intent-Matched Pages */}
                    <div className="glass-card rounded-2xl p-8 card-hover group">
                        <div className="mb-6 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center shadow-lg">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Intent-Matched Pages</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Clear offers</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Pricing pages</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Comparison guides</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Comprehensive FAQs</span>
                            </li>
                        </ul>
                    </div>

                    {/* Card 3: Real Proof */}
                    <div className="glass-card rounded-2xl p-8 card-hover group">
                        <div className="mb-6 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-lg">
                                <Trophy className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Real Proof</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Customer reviews</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Case studies</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-700">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span>Expert bios</span>
                            </li>
                        </ul>
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <p className="text-xs text-gray-500 italic text-center">Trust signals matter everywhere</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
