import { useRef, useEffect, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    let animationFrameId: number;
    let currentX = 0;
    let currentY = 0;

    const updateCursorPosition = (e: MouseEvent) => {
      currentX = e.clientX;
      currentY = e.clientY;
      
      if (isHidden) setIsHidden(false);

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(() => {
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate(${currentX}px, ${currentY}px)`;
          }
          animationFrameId = 0;
        });
      }
    };

    const handleMouseEnter = () => setIsHidden(false);
    const handleMouseLeave = () => setIsHidden(true);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select, .clickable')) {
        setIsHovering(true);
      }
    };

    const handleHoverEnd = () => {
      setIsHovering(false);
    };

    document.addEventListener('mousemove', updateCursorPosition);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleHoverStart);
    document.addEventListener('mouseout', handleHoverEnd);

    return () => {
      document.removeEventListener('mousemove', updateCursorPosition);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isHidden]);

  useEffect(() => {
    document.body.style.cursor = 'none';
    const style = document.createElement('style');
    style.textContent = '*, *::before, *::after { cursor: none !important; }';
    document.head.appendChild(style);
    return () => {
      document.body.style.cursor = '';
      style.remove();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`n-cursor ${isHidden ? 'hidden' : ''} ${isHovering ? 'hovering' : ''}`}
    >
      <div className="n-cursor-dot" />
      <div className="n-cursor-ring" />
    </div>
  );
}
