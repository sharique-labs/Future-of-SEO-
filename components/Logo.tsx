import React from 'react';

interface LogoProps {
    className?: string;
    variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12", variant = 'dark' }) => {
    return (
        <div className={`relative ${className} flex items-center`}>
            <img
                src="/logo.svg"
                alt="Ben AI Logo"
                className={`w-full h-full object-contain ${variant === 'light' ? 'brightness-0 invert' : ''}`}
            />
        </div>
    );
};
