import confetti from 'canvas-confetti';

export const triggerConfetti = () => {
  // Burst of celebratory colors
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#F59E0B', '#10B981', '#0284C7', '#EC4899', '#8B5CF6'],
  });
  fire(0.2, {
    spread: 60,
    colors: ['#FDE047', '#67E8F9', '#F472B6', '#34D399'],
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#1A535C'],
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};

export const triggerStarConfetti = () => {
  confetti({
    particleCount: 40,
    spread: 360,
    ticks: 60,
    origin: { x: 0.5, y: 0.5 },
    colors: ['#F59E0B', '#FBBF24', '#FDE68A', '#FFFFFF'],
    shapes: ['star'],
    scalar: 1.4,
    zIndex: 9999,
  });
};
