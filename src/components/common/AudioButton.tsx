import React, { useState } from 'react';
import { Volume2, Volume1, Loader2 } from 'lucide-react';
import { soundManager } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface AudioButtonProps {
  text: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'yellow' | 'ghost';
  slow?: boolean;
  className?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  label,
  size = 'md',
  variant = 'primary',
  slow = false,
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { t } = useApp();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;

    setIsPlaying(true);
    soundManager.speak(text, slow ? 0.75 : 1.0, () => {
      setIsPlaying(false);
    });
  };

  const sizeClasses = {
    sm: 'p-2 text-sm gap-1.5 rounded-xl',
    md: 'px-4 py-2 text-base gap-2 rounded-2xl',
    lg: 'px-6 py-3 text-lg gap-2.5 rounded-3xl',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 26,
  };

  const variantClasses = {
    primary: 'bg-sky-500 hover:bg-sky-400 text-white shadow-bouncy-blue active:translate-y-1',
    yellow: 'bg-amber-400 hover:bg-amber-300 text-amber-950 shadow-bouncy-yellow active:translate-y-1',
    secondary: 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-bouncy-green active:translate-y-1',
    ghost: 'bg-white/80 hover:bg-white text-slate-700 border-2 border-slate-200 hover:border-sky-300 active:scale-95',
  };

  return (
    <button
      onClick={handlePlay}
      disabled={isPlaying}
      className={`inline-flex items-center justify-center font-bold font-khmer transition-all active:scale-95 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      title={label || (slow ? t.vocab.listenSlowBtn : t.vocab.listenBtn)}
    >
      {isPlaying ? (
        <Loader2 className="animate-spin" size={iconSizes[size]} />
      ) : slow ? (
        <Volume1 className="animate-pulse" size={iconSizes[size]} />
      ) : (
        <Volume2 className="hover:scale-110 transition-transform" size={iconSizes[size]} />
      )}
      {label && <span>{label}</span>}
    </button>
  );
};
