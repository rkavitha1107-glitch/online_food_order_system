import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const PageTransition = ({ children }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
    );
  }, []);

  return (
    <div ref={containerRef} style={{ minHeight: '60vh' }}>
      {children}
    </div>
  );
};

export default PageTransition; 