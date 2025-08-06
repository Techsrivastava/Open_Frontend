import React, { useEffect, useState } from 'react';

const companyName = 'Open Door Expeditions';

const AnimatedText = () => {
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  // Color animation
  const colors = [
    '#0E2D33', // orange
    '#FF8744', // lighter orange
    '#FFB366', // yellowish
    '#0E2D33', // back to orange
  ];
  const [colorIndex, setColorIndex] = useState(0);
  useEffect(() => {
    const colorInterval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length);
    }, 600);
    return () => clearInterval(colorInterval);
  }, []);

  // Typewriter + erase effect for company name
  useEffect(() => {
    let timeout;
    let interval;
    if (typing) {
      interval = setInterval(() => {
        setDisplayed((prev) => {
          if (prev.length < companyName.length) {
            return companyName.slice(0, prev.length + 1);
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => setTyping(false), 1200);
            return prev;
          }
        });
      }, 80);
    } else {
      interval = setInterval(() => {
        setDisplayed((prev) => {
          if (prev.length > 0) {
            return prev.slice(0, prev.length - 1);
          } else {
            clearInterval(interval);
            setTyping(true);
            return '';
          }
        });
      }, 40);
    }
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [typing]);

  // Cursor blink
  useEffect(() => {
    setShowCursor(true);
    const cursorTimeout = setTimeout(() => setShowCursor(false), typing ? 2000 : 500);
    return () => clearTimeout(cursorTimeout);
  }, [displayed, typing]);

  return (
    <div style={{
      fontSize: '2rem',
      fontWeight: 700,
      marginTop: 24,
      textAlign: 'center',
      color: colors[colorIndex],
      letterSpacing: 1.2,
      background: 'transparent',
      transition: 'color 0.5s',
      minHeight: 48,
      userSelect: 'none',
    }}>
      {displayed}
      {showCursor && <span style={{
        display: 'inline-block',
        width: 10,
        marginLeft: 2,
        height: '1.2em',
        borderRadius: 2,
        animation: 'blink 1s steps(2, start) infinite',
        verticalAlign: 'middle',
      }} />}
      <style>{`
        @keyframes blink {
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default AnimatedText; 