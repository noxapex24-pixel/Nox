import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-up'
  | 'blur-in'
  | 'card-stagger';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number; // in milliseconds
  duration?: number; // in milliseconds
  threshold?: number;
  once?: boolean;
  distance?: number; // in pixels
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  variant = 'fade-up',
  delay = 0,
  duration = 750,
  threshold = 0.12,
  once = true,
  distance = 24,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If reduced motion is requested, show immediately
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, once]);

  // Compute transform & filter based on variant
  const getHiddenTransform = () => {
    switch (variant) {
      case 'fade-up':
        return `translateY(${distance}px)`;
      case 'fade-down':
        return `translateY(-${distance}px)`;
      case 'fade-left':
        return `translateX(-${distance}px)`;
      case 'fade-right':
        return `translateX(${distance}px)`;
      case 'scale-up':
        return `scale(0.96) translateY(${Math.round(distance / 2)}px)`;
      case 'blur-in':
        return 'translateY(12px)';
      case 'card-stagger':
        return `translateY(${distance + 6}px) scale(0.98)`;
      default:
        return `translateY(${distance}px)`;
    }
  };

  const getVisibleTransform = () => {
    switch (variant) {
      case 'scale-up':
      case 'card-stagger':
        return 'scale(1) translateY(0px)';
      default:
        return 'translateY(0px) translateX(0px)';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? getVisibleTransform() : getHiddenTransform(),
        filter: variant === 'blur-in' && !isVisible ? 'blur(6px)' : 'none',
        willChange: 'opacity, transform, filter',
      }}
    >
      {children}
    </div>
  );
};
