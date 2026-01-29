
import React from 'react';
import { useApp } from '../context/AppContext';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'plus' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const { isPlus } = useApp();
  
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  const variantStyles = {
    primary: isPlus 
      ? "bg-amber-500 hover:bg-amber-600 text-black shadow-lg shadow-amber-500/20" 
      : "bg-blue-900 hover:bg-blue-800 text-white shadow-md shadow-blue-900/10",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-900",
    plus: "bg-gradient-to-r from-amber-400 to-amber-600 text-black hover:scale-105 shadow-xl",
    outline: isPlus
      ? "border border-amber-500/50 text-amber-500 hover:bg-amber-500/10"
      : "border border-slate-200 text-slate-600 hover:bg-slate-50"
  };

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
