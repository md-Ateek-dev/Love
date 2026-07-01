import React, { useEffect, useRef } from 'react';

export const FloatingHearts = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let hearts = [];
    
    // Set size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse tracker
    const mouse = { x: null, y: null, radius: 100 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Heart Class
    class Heart {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 20;
        this.size = Math.random() * 15 + 8; // 8px to 23px
        this.speed = Math.random() * 0.8 + 0.4; // Drift speed
        this.opacity = Math.random() * 0.4 + 0.15; // Semi-transparent
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = Math.random() * 0.02 + 0.01;
        this.wobbleRange = Math.random() * 1.5 + 0.5;
        // Theme shades: pink, magenta, purple, rose
        const colors = [
          'rgba(244, 63, 94, ',  // Rose
          'rgba(236, 72, 153, ', // Pink
          'rgba(168, 85, 247, ', // Purple
          'rgba(251, 113, 133, ', // Soft Rose
        ];
        this.colorPrefix = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y -= this.speed;
        this.angle += this.angleSpeed;
        this.x += Math.sin(this.angle) * this.wobbleRange;

        // Interaction with mouse (push hearts slightly away)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const forceX = (dx / distance) * force * 3;
            const forceY = (dy / distance) * force * 3;
            this.x += forceX;
            this.y += forceY;
          }
        }

        // Reset if off screen
        if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = `${this.colorPrefix}${this.opacity})`;
        
        ctx.beginPath();
        // Drawing a smooth heart path using bezier curves
        const x = this.x;
        const y = this.y;
        const size = this.size;
        
        ctx.moveTo(x, y + size / 4);
        ctx.quadraticCurveTo(x, y, x + size / 2, y);
        ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
        ctx.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size / 2, y + size);
        ctx.quadraticCurveTo(x, y + (size * 2) / 3, x, y + size / 3);
        ctx.quadraticCurveTo(x, y, x, y + size / 4);
        
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize hearts
    const heartCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000));
    for (let i = 0; i < heartCount; i++) {
      hearts.push(new Heart());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < hearts.length; i++) {
        hearts[i].update();
        hearts[i].draw();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default FloatingHearts;
