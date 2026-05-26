import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function GlassCard({ children, className = '', hover = true, glow = false }: GlassCardProps) {
  const { isDark } = useTheme();

  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.02 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`rounded-2xl border p-6 transition-all ${
        isDark
          ? 'bg-white/5 border-white/10 backdrop-blur-xl hover:bg-white/10'
          : 'bg-white/70 border-gray-200 backdrop-blur-xl hover:bg-white/90 shadow-sm'
      } ${glow ? 'shadow-lg shadow-blue-500/10' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
