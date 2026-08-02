import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface FadeContentProps {
  children: React.ReactNode;
  blur?: boolean;
  duration?: number;
  ease?: string;
  delay?: number;
  className?: string;
  triggerKey?: string | number;
}

const FadeContent: React.FC<FadeContentProps> = ({
  children,
  blur = true,
  duration = 0.6,
  ease = 'power2.out',
  delay = 0,
  className = '',
  triggerKey,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ready) return;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: 12,
        filter: blur ? 'blur(6px)' : 'blur(0px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration,
        ease,
        delay,
      }
    );
  }, [triggerKey, ready]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
};

export default FadeContent;
