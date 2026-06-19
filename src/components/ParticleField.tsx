"use client";

import { useEffect, useRef } from "react";

type ParticleShape = "circle" | "square" | "triangle" | "diamond";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  shape: ParticleShape;
  color: string;
  opacity: number;
  speed: number;
  angle: number;
  drift: number;
}

const COLORS = ["#38bdf8", "#3b82f6", "#22d3ee", "#ffffff", "#60a5fa", "#0ea5e9"];

function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: ParticleShape,
  size: number
) {
  const half = size / 2;

  switch (shape) {
    case "circle":
      ctx.beginPath();
      ctx.arc(0, 0, half, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "square":
      ctx.fillRect(-half, -half, size, size);
      break;
    case "triangle":
      ctx.beginPath();
      ctx.moveTo(0, -half);
      ctx.lineTo(half, half);
      ctx.lineTo(-half, half);
      ctx.closePath();
      ctx.fill();
      break;
    case "diamond":
      ctx.beginPath();
      ctx.moveTo(0, -half);
      ctx.lineTo(half, 0);
      ctx.lineTo(0, half);
      ctx.lineTo(-half, 0);
      ctx.closePath();
      ctx.fill();
      break;
  }
}

interface ParticleFieldProps {
  className?: string;
  density?: number;
  interactive?: boolean;
}

export default function ParticleField({
  className = "",
  density = 1,
  interactive = true,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;

    const shapes: ParticleShape[] = ["circle", "square", "triangle", "diamond"];

    const createParticles = () => {
      if (width === 0 || height === 0) return;

      const baseCount = Math.min(
        500,
        Math.max(80, Math.floor((width * height) / 2200) * density)
      );
      const count = prefersReducedMotion
        ? Math.floor(baseCount * 0.4)
        : baseCount;

      particles = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const distFromCenter = Math.hypot(x - width / 2, y - height / 2);
        const maxDist = Math.hypot(width / 2, height / 2);
        const cluster = 1 - distFromCenter / maxDist;

        return {
          x,
          y,
          baseX: x,
          baseY: y,
          size: 2.5 + Math.random() * 5 * (0.5 + cluster * 0.5),
          shape: shapes[Math.floor(Math.random() * shapes.length)]!,
          color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
          opacity: 0.35 + cluster * 0.5 + Math.random() * 0.25,
          speed: 0.0006 + Math.random() * 0.0015,
          angle: Math.random() * Math.PI * 2,
          drift: 12 + Math.random() * 30,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const mouse = mouseRef.current;

      for (const particle of particles) {
        if (!prefersReducedMotion) {
          particle.angle += particle.speed;
          const orbitX = Math.cos(particle.angle) * particle.drift;
          const orbitY = Math.sin(particle.angle * 1.3) * particle.drift * 0.7;

          let targetX = particle.baseX + orbitX;
          let targetY = particle.baseY + orbitY;

          const pullStrength = 0.0012;
          targetX += (centerX - targetX) * pullStrength;
          targetY += (centerY - targetY) * pullStrength;

          if (interactive && mouse.active) {
            const dx = mouse.x - targetX;
            const dy = mouse.y - targetY;
            const dist = Math.hypot(dx, dy);
            if (dist < 200 && dist > 0) {
              const force = (200 - dist) / 200;
              targetX -= (dx / dist) * force * 35;
              targetY -= (dy / dist) * force * 35;
            }
          }

          particle.x += (targetX - particle.x) * 0.08;
          particle.y += (targetY - particle.y) * 0.08;
        }

        const pulse = prefersReducedMotion
          ? 1
          : 0.8 + Math.sin(time * 0.0015 + particle.baseX) * 0.2;

        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.globalAlpha = Math.min(particle.opacity * pulse, 1);
        ctx.fillStyle = particle.color;
        drawShape(ctx, particle.shape, particle.size);
        ctx.restore();
      }

      animationId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    resize();
    animationId = requestAnimationFrame(draw);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", resize);

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
