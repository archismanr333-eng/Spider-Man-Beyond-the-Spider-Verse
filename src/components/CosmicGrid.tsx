import React, { useEffect, useRef } from "react";

export default function CosmicGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle pool
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
      type: "grain" | "shard" | "glitch";
      angle?: number;
      spin?: number;
    }> = [];

    // Web nodes (lattices)
    const webNodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }> = [];

    // Initialize Web nodes
    const nodeCount = Math.min(Math.floor((width * height) / 25000), 45);
    for (let i = 0; i < nodeCount; i++) {
      webNodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.55 ? "#00D9FF" : "#FF003C", // Cyan vs Crimson
      });
    }

    // Capture mouse coordinates, lerp targets, and hover state
    const mouse = { x: -1000, y: -1000, active: false };
    const targetMouse = { x: -1000, y: -1000 };
    const currentMouse = { x: -1000, y: -1000 };

    let auraRadius = 120;
    let targetRadius = 120;
    let auraIntensity = 0.4;
    let targetIntensity = 0.4;
    let pulsePhase = 0;
    let reticleRotation = 0;
    let isHoveringInteractive = false;

    // Helper to detect interactive elements
    const checkInteractive = (target: EventTarget | null): boolean => {
      if (!target || !(target instanceof Element)) return false;
      return !!target.closest(
        'a, button, input, select, textarea, [role="button"], [tabindex], label, option, .cursor-pointer, .pointer-events-auto'
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
      mouse.active = true;

      isHoveringInteractive = checkInteractive(e.target);
      targetRadius = isHoveringInteractive ? 210 : 125;
      targetIntensity = isHoveringInteractive ? 0.9 : 0.42;

      // Spawn instant particle trail when moving
      if (Math.random() > (isHoveringInteractive ? 0.2 : 0.5)) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * (isHoveringInteractive ? 35 : 15),
          y: e.clientY + (Math.random() - 0.5) * (isHoveringInteractive ? 35 : 15),
          vx: (Math.random() - 0.5) * (isHoveringInteractive ? 4.5 : 2.5),
          vy: (Math.random() - 0.5) * (isHoveringInteractive ? 4.5 : 2.5) - 0.5,
          size: Math.random() * (isHoveringInteractive ? 4 : 2.5) + 1,
          color: Math.random() > 0.5 ? "#FF003C" : "#00D9FF",
          alpha: isHoveringInteractive ? 0.95 : 0.7,
          decay: Math.random() * 0.025 + 0.015,
          type: isHoveringInteractive && Math.random() > 0.5 ? "glitch" : "grain",
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      isHoveringInteractive = checkInteractive(e.target);
      targetRadius = isHoveringInteractive ? 210 : 125;
      targetIntensity = isHoveringInteractive ? 0.9 : 0.42;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      targetMouse.x = -1000;
      targetMouse.y = -1000;
      isHoveringInteractive = false;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth lerp mouse position
      if (mouse.active) {
        if (currentMouse.x === -1000) {
          currentMouse.x = targetMouse.x;
          currentMouse.y = targetMouse.y;
        } else {
          currentMouse.x += (targetMouse.x - currentMouse.x) * 0.18;
          currentMouse.y += (targetMouse.y - currentMouse.y) * 0.18;
        }
      }

      // Smooth lerp radius and intensity
      auraRadius += (targetRadius - auraRadius) * 0.12;
      auraIntensity += (targetIntensity - auraIntensity) * 0.12;

      // Pulse sine wave calculations
      pulsePhase += isHoveringInteractive ? 0.09 : 0.035;
      reticleRotation += isHoveringInteractive ? 0.03 : 0.008;
      const pulseFactor = 1 + Math.sin(pulsePhase) * (isHoveringInteractive ? 0.22 : 0.08);
      const currentRadius = auraRadius * pulseFactor;

      // 1. DRAW MOUSE-FOLLOWING LIGHT AURA GRADIENT
      if (mouse.active && currentMouse.x > 0 && currentMouse.y > 0) {
        ctx.save();
        
        // Outer Radial Glowing Aura
        const auraGradient = ctx.createRadialGradient(
          currentMouse.x,
          currentMouse.y,
          0,
          currentMouse.x,
          currentMouse.y,
          currentRadius * 1.6
        );

        if (isHoveringInteractive) {
          // Energetic high-intensity multi-spectral glow on interactive hover
          auraGradient.addColorStop(0, `rgba(0, 217, 255, ${0.5 * auraIntensity})`);
          auraGradient.addColorStop(0.25, `rgba(255, 0, 60, ${0.35 * auraIntensity})`);
          auraGradient.addColorStop(0.55, `rgba(122, 0, 255, ${0.2 * auraIntensity})`);
          auraGradient.addColorStop(0.85, `rgba(0, 217, 255, ${0.08 * auraIntensity})`);
          auraGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          // Soft ambient cosmic light aura during normal navigation
          auraGradient.addColorStop(0, `rgba(0, 217, 255, ${0.22 * auraIntensity})`);
          auraGradient.addColorStop(0.4, `rgba(122, 0, 255, ${0.12 * auraIntensity})`);
          auraGradient.addColorStop(0.75, `rgba(255, 0, 60, ${0.05 * auraIntensity})`);
          auraGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        }

        ctx.fillStyle = auraGradient;
        ctx.beginPath();
        ctx.arc(currentMouse.x, currentMouse.y, currentRadius * 1.6, 0, Math.PI * 2);
        ctx.fill();

        // 2. HUD TARGET RETICLE & SPIDER-SENSE RINGS (ON HOVER)
        if (isHoveringInteractive) {
          ctx.translate(currentMouse.x, currentMouse.y);

          // Outer rotating dashed target ring
          ctx.save();
          ctx.rotate(reticleRotation);
          ctx.strokeStyle = `rgba(0, 217, 255, ${0.65 * auraIntensity})`;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 0.45, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Inner counter-rotating crimson ring
          ctx.save();
          ctx.rotate(-reticleRotation * 1.5);
          ctx.strokeStyle = `rgba(255, 0, 60, ${0.75 * auraIntensity})`;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 12]);
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 0.28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // 4 Crosshair ticks
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.8 * auraIntensity})`;
          ctx.lineWidth = 1.5;
          const tickDist = currentRadius * 0.52;
          const tickLen = 8;
          ctx.beginPath();
          // Top
          ctx.moveTo(0, -tickDist);
          ctx.lineTo(0, -tickDist - tickLen);
          // Bottom
          ctx.moveTo(0, tickDist);
          ctx.lineTo(0, tickDist + tickLen);
          // Left
          ctx.moveTo(-tickDist, 0);
          ctx.lineTo(-tickDist - tickLen, 0);
          // Right
          ctx.moveTo(tickDist, 0);
          ctx.lineTo(tickDist + tickLen, 0);
          ctx.stroke();

          ctx.restore();
        }

        ctx.restore();
      }

      // Draw global space grid background with ILLUMINATED GRID LINES NEAR CURSOR
      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        let alpha = 0.04;
        if (mouse.active) {
          const distX = Math.abs(currentMouse.x - x);
          if (distX < currentRadius * 1.5) {
            const highlight = (1 - distX / (currentRadius * 1.5)) * (isHoveringInteractive ? 0.22 : 0.12);
            alpha += highlight;
          }
        }
        ctx.strokeStyle = `rgba(122, 0, 255, ${alpha})`;
        ctx.lineWidth = alpha > 0.08 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        let alpha = 0.04;
        if (mouse.active) {
          const distY = Math.abs(currentMouse.y - y);
          if (distY < currentRadius * 1.5) {
            const highlight = (1 - distY / (currentRadius * 1.5)) * (isHoveringInteractive ? 0.22 : 0.12);
            alpha += highlight;
          }
        }
        ctx.strokeStyle = `rgba(122, 0, 255, ${alpha})`;
        ctx.lineWidth = alpha > 0.08 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & Draw Web Nodes
      for (let i = 0; i < webNodes.length; i++) {
        const node = webNodes[i];
        node.x += node.vx;
        node.y += node.vy;

        // Bounce borders
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Mouse attraction
        if (mouse.active && currentMouse.x > 0) {
          const dx = currentMouse.x - node.x;
          const dy = currentMouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pullRange = isHoveringInteractive ? 280 : 200;
          if (dist < pullRange) {
            const force = ((pullRange - dist) / pullRange) * (isHoveringInteractive ? 0.9 : 0.4);
            node.x += (dx / dist) * force;
            node.y += (dy / dist) * force;
          }
        }

        // Draw node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // Connect nodes to draw the Multiverse Web
        for (let j = i + 1; j < webNodes.length; j++) {
          const other = webNodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const alpha = (180 - dist) / 180 * 0.14;
            ctx.strokeStyle = node.color === "#00D9FF" 
              ? `rgba(0, 217, 255, ${alpha})`
              : `rgba(255, 0, 60, ${alpha})`;
            ctx.lineWidth = dist < 80 ? 1.5 : 0.7;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      // Periodically spawn random dimensional fragments (glowing hexagons or shards)
      if (Math.random() > 0.94 && particles.length < 150) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.2,
          size: Math.random() * 8 + 4,
          color: Math.random() > 0.6 ? "#FF003C" : Math.random() > 0.5 ? "#00D9FF" : "#7A00FF",
          alpha: 0.8,
          decay: Math.random() * 0.008 + 0.004,
          type: Math.random() > 0.4 ? "shard" : "glitch",
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.03,
        });
      }

      // Update & Draw Particles (Floating Shards & Sparkles)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.angle !== undefined && p.spin !== undefined) {
          p.angle += p.spin;
        }

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);

        if (p.type === "shard" && p.angle !== undefined) {
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          // Draw a small geometric triangle for the shard
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.8, p.size * 0.6);
          ctx.lineTo(-p.size * 0.8, p.size * 0.6);
          ctx.closePath();
          ctx.fill();

          // Add a outer holo accent line
          ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        } else if (p.type === "glitch") {
          // Horizontal colored neon glitch lines
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size, -2, p.size * 2, 4);
          if (Math.random() > 0.8) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(-p.size * 0.5, 3, p.size, 1);
          }
        } else {
          // Standard soft grain particle
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="cosmic_multiverse_canvas"
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
