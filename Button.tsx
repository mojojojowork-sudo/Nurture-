
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'tonal' | 'text';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "h-[48px] px-6 rounded-button font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-base duration-150";
  
  const variants = {
    primary: "bg-primary text-primary-onPrimary hover:opacity-90 shadow-[0_4px_20px_rgba(242,201,76,0.15)]",
    tonal: "bg-surface-elevated text-text-primary hover:bg-surface-input",
    text: "text-primary hover:bg-primary/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
