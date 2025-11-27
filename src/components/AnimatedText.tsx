import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  type?: 'glitch' | 'reveal' | 'scale' | 'split';
}

export function AnimatedText({ children, className = '', delay = 0, type = 'reveal' }: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const element = textRef.current;

    if (type === 'glitch') {
      // Glitch effect
      gsap.fromTo(
        element,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay,
          ease: 'power3.out',
        }
      );

      // Random glitch intervals
      const glitchInterval = setInterval(() => {
        gsap.to(element, {
          x: Math.random() * 4 - 2,
          duration: 0.05,
          yoyo: true,
          repeat: 3,
        });
      }, 3000 + Math.random() * 2000);

      return () => clearInterval(glitchInterval);
    } else if (type === 'reveal') {
      // Reveal from bottom
      gsap.fromTo(
        element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          ease: 'power4.out',
        }
      );
    } else if (type === 'scale') {
      // Scale in
      gsap.fromTo(
        element,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay,
          ease: 'back.out(1.7)',
        }
      );
    } else if (type === 'split') {
      // Split text animation
      const text = element.textContent || '';
      element.innerHTML = text
        .split('')
        .map((char, i) => `<span style="display: inline-block; opacity: 0;">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');

      gsap.to(element.children, {
        opacity: 1,
        y: 0,
        duration: 0.05,
        stagger: 0.03,
        delay,
        ease: 'power2.out',
      });
    }
  }, [delay, type]);

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
}
