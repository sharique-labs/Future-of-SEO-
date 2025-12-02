import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';

interface SlideLayoutProps {
  children: React.ReactNode;
  title?: string;
  act?: string;
  slideIndex: number;
  totalSlides: number;
  hideHeader?: boolean;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({
  children,
  title,
  act,
  slideIndex,
  totalSlides,
  hideHeader = false
}) => {
  return (
    <div className="w-full h-full relative p-8 md:p-12 flex flex-col">
      {/* Header */}
      {!hideHeader && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-start mb-8 z-50 relative"
        >
          <div>
            {act && (
              <div className="text-xs font-bold tracking-[0.2em] text-indigo-600 uppercase mb-2 flex items-center">
                <span className="w-8 h-[1px] bg-indigo-600 mr-2"></span>
                {act}
              </div>
            )}
            {title && (
              <h2 className="text-3xl md:text-5xl font-serif font-medium text-gray-900 tracking-tight">
                {title}
              </h2>
            )}
          </div>

          {/* Logo in top right */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <Logo className="h-8 md:h-10" />
          </div>
        </motion.div>
      )}

      {/* Content Area */}
      <div className="flex-1 relative z-10">
        {children}

        {/* Footer / Progress */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200/50">
          <motion.div
            className="h-full bg-black"
            initial={{ width: 0 }}
            animate={{ width: `${((slideIndex + 1) / totalSlides) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
};