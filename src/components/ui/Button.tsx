import { type ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 transform active:scale-95 cursor-pointer overflow-hidden group';

  const variants = {
    // Bouton Doré avec balayage et lueur au survol
    primary:
      'text-[#111] bg-gradient-to-r from-[#f1e5cd] via-[#f7db90] to-[#f1e4cc] bg-[length:200%_100%] hover:bg-[position:100%_0] hover:shadow-[0_0_25px_rgba(247,219,144,0.5)] hover:-translate-y-1',
    // Bouton Glassmorphism avec bordure réactive
    secondary:
      'text-[#f8f3ed] bg-white/[0.05] border border-white/15 backdrop-blur-md hover:bg-white/10 hover:border-[#cca353]/50 hover:text-[#f7db90] hover:shadow-[0_0_20px_rgba(204,163,83,0.2)] hover:-translate-y-1',
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {/* Halo de lumière interne lors du survol */}
      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
}