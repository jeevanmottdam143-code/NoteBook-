// Twinkling stars drawn on a canvas behind everything.
import { useEffect, useRef } from 'react';

export default function Galaxy() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let frame;

    function setup() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // make 140 random stars
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.3,       // size
        speed: Math.random() * 0.15 + 0.03, // how fast it drifts up
        phase: Math.random() * Math.PI * 2, // twinkle offset
      }));
    }

    function draw(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.y -= s.speed;
        if (s.y < 0) s.y = canvas.height; // wrap around
        const twinkle = 0.5 + 0.5 * Math.sin(time / 700 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.3 + twinkle * 0.7})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    }

    setup();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', setup);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return (
    <>
      <div className="nebula" />
      <canvas ref={canvasRef} className="stars" />
    </>
  );
}
