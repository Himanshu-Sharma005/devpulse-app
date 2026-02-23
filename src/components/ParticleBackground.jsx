import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  // useRef gives us direct access to the <canvas> DOM element
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d"); // 2D drawing context
    let animationFrameId;

    // Always match canvas size to the window
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // --- Create particles ---
    const PARTICLE_COUNT = 80;
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width, // random X position
        y: Math.random() * canvas.height, // random Y position
        radius: Math.random() * 2 + 0.5, // size between 0.5 and 2.5
        speedX: (Math.random() - 0.5) * 0.4, // drift left or right slowly
        speedY: (Math.random() - 0.5) * 0.4, // drift up or down slowly
        opacity: Math.random() * 0.5 + 0.1, // semi-transparent
        // Each particle is randomly purple or blue
        color: Math.random() > 0.5 ? "167, 139, 250" : "96, 165, 250",
      });
    }

    // --- Draw a single frame ---
    const draw = () => {
      // Clear the previous frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Move the particle
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around edges — if it exits right, re-enter from left, etc.
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw the dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.fill();
      });

      // Draw lines between nearby particles for a "constellation" effect
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Only connect particles within 120px of each other
          if (dist < 120) {
            // Line fades out as particles get further apart
            const alpha = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Request next frame — this is what creates the animation loop
      animationFrameId = requestAnimationFrame(draw);
    };

    draw(); // Kick off the loop

    // Cleanup: when component unmounts, cancel the loop and remove listener
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []); // Empty array = run once when component mounts

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
