import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Shape3D {
  type: 'cube' | 'octahedron' | 'ring' | 'sphere' | 'tetrahedron';
  center: Point3D;
  size: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotX: number;
  vRotY: number;
  vRotZ: number;
  color: string;
  wireframe: boolean;
  nodes?: Point3D[];
  edges?: [number, number][];
}

export const TechBackground3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let scrollY = window.scrollY || window.pageYOffset || 0;
    let targetScrollY = scrollY;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const isMobile = width < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY || window.pageYOffset || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Generate 3D Cube geometry
    const createCube = (size: number): { nodes: Point3D[]; edges: [number, number][] } => {
      const s = size / 2;
      const nodes: Point3D[] = [
        { x: -s, y: -s, z: -s },
        { x: s, y: -s, z: -s },
        { x: s, y: s, z: -s },
        { x: -s, y: s, z: -s },
        { x: -s, y: -s, z: s },
        { x: s, y: -s, z: s },
        { x: s, y: s, z: s },
        { x: -s, y: s, z: s },
      ];
      const edges: [number, number][] = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      return { nodes, edges };
    };

    // Generate 3D Octahedron geometry
    const createOctahedron = (size: number): { nodes: Point3D[]; edges: [number, number][] } => {
      const s = size / 2;
      const nodes: Point3D[] = [
        { x: 0, y: -s * 1.3, z: 0 },
        { x: s, y: 0, z: 0 },
        { x: 0, y: 0, z: s },
        { x: -s, y: 0, z: 0 },
        { x: 0, y: 0, z: -s },
        { x: 0, y: s * 1.3, z: 0 },
      ];
      const edges: [number, number][] = [
        [0, 1], [0, 2], [0, 3], [0, 4],
        [5, 1], [5, 2], [5, 3], [5, 4],
        [1, 2], [2, 3], [3, 4], [4, 1],
      ];
      return { nodes, edges };
    };

    // Generate 3D Ring geometry
    const createRing = (radius: number, segments: number): { nodes: Point3D[]; edges: [number, number][] } => {
      const nodes: Point3D[] = [];
      const edges: [number, number][] = [];
      for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        nodes.push({
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          z: 0,
        });
        edges.push([i, (i + 1) % segments]);
      }
      return { nodes, edges };
    };

    // Generate 3D Sphere geometry (wireframe latitude & longitude)
    const createSphere = (radius: number): { nodes: Point3D[]; edges: [number, number][] } => {
      const nodes: Point3D[] = [];
      const edges: [number, number][] = [];
      const lats = 5;
      const lons = 8;
      let nodeIdx = 0;

      for (let i = 0; i <= lats; i++) {
        const theta = (i * Math.PI) / lats;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);

        for (let j = 0; j < lons; j++) {
          const phi = (j * 2 * Math.PI) / lons;
          nodes.push({
            x: radius * sinTheta * Math.cos(phi),
            y: radius * cosTheta,
            z: radius * sinTheta * Math.sin(phi),
          });

          // Horizontal ring edges
          if (j > 0) {
            edges.push([nodeIdx - 1, nodeIdx]);
          } else {
            edges.push([nodeIdx, nodeIdx + lons - 1]);
          }

          // Vertical meridian edges
          if (i > 0) {
            edges.push([nodeIdx - lons, nodeIdx]);
          }

          nodeIdx++;
        }
      }

      return { nodes, edges };
    };

    // Define 3D floating shapes distributed naturally across the viewport
    const count = isMobile ? 5 : 10;
    const shapes: Shape3D[] = [];

    // Distinct 3D object definitions
    const shapeConfigs = [
      { type: 'cube' as const, size: 70, x: 0.15, y: 0.25, z: 120, color: 'rgba(37, 99, 235, 0.45)' },
      { type: 'octahedron' as const, size: 85, x: 0.82, y: 0.2, z: 90, color: 'rgba(59, 130, 246, 0.4)' },
      { type: 'ring' as const, size: 65, x: 0.12, y: 0.72, z: 60, color: 'rgba(37, 99, 235, 0.35)' },
      { type: 'sphere' as const, size: 55, x: 0.88, y: 0.65, z: 100, color: 'rgba(59, 130, 246, 0.35)' },
      { type: 'cube' as const, size: 50, x: 0.5, y: 0.48, z: 180, color: 'rgba(37, 99, 235, 0.3)' },
      { type: 'octahedron' as const, size: 60, x: 0.25, y: 0.85, z: 110, color: 'rgba(59, 130, 246, 0.35)' },
      { type: 'ring' as const, size: 80, x: 0.75, y: 0.9, z: 80, color: 'rgba(37, 99, 235, 0.35)' },
      { type: 'cube' as const, size: 45, x: 0.85, y: 0.4, z: 150, color: 'rgba(59, 130, 246, 0.28)' },
      { type: 'sphere' as const, size: 40, x: 0.3, y: 0.12, z: 140, color: 'rgba(37, 99, 235, 0.28)' },
      { type: 'ring' as const, size: 50, x: 0.65, y: 0.32, z: 130, color: 'rgba(59, 130, 246, 0.3)' },
    ];

    for (let i = 0; i < count; i++) {
      const cfg = shapeConfigs[i % shapeConfigs.length];
      let geom: { nodes: Point3D[]; edges: [number, number][] };

      if (cfg.type === 'cube') geom = createCube(cfg.size);
      else if (cfg.type === 'octahedron') geom = createOctahedron(cfg.size);
      else if (cfg.type === 'ring') geom = createRing(cfg.size, 16);
      else geom = createSphere(cfg.size * 0.6);

      shapes.push({
        type: cfg.type,
        center: {
          x: cfg.x * width,
          y: cfg.y * height,
          z: cfg.z,
        },
        size: cfg.size,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        rotZ: Math.random() * Math.PI,
        vRotX: (Math.random() - 0.5) * 0.008,
        vRotY: (Math.random() - 0.5) * 0.008,
        vRotZ: (Math.random() - 0.5) * 0.006,
        color: cfg.color,
        wireframe: true,
        nodes: geom.nodes,
        edges: geom.edges,
      });
    }

    // Ambient floating particles
    const particleCount = isMobile ? 25 : 55;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 200 + 50,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.4 + 0.15,
    }));

    // Math 3D Rotation helper
    const rotatePoint = (p: Point3D, rx: number, ry: number, rz: number): Point3D => {
      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y1 = p.y * cosX - p.z * sinX;
      const z1 = p.y * sinX + p.z * cosX;

      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x2 = p.x * cosY + z1 * sinY;
      const z2 = -p.x * sinY + z1 * cosY;

      // Rotate Z
      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x2 * cosZ - y1 * sinZ;
      const y3 = x2 * sinZ + y1 * cosZ;

      return { x: x3, y: y3, z: z2 };
    };

    // Project 3D to 2D
    const project = (p: Point3D, center: Point3D, fov = 400): { x: number; y: number; scale: number } => {
      const totalZ = center.z + p.z;
      const scale = fov / (fov + totalZ);
      return {
        x: center.x + p.x * scale,
        y: center.y + p.y * scale,
        scale,
      };
    };

    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Smooth scroll interpolation
      scrollY += (targetScrollY - scrollY) * 0.08;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const mouseNormX = (mouseX / width - 0.5) * 2;
      const mouseNormY = (mouseY / height - 0.5) * 2;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle futuristic background perspective grid lines
      const gridSpacing = isMobile ? 90 : 75;
      const scrollOffset = (scrollY * 0.25) % gridSpacing;
      
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.035)';
      ctx.lineWidth = 0.8;

      // Vertical tech grid
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }

      // Horizontal tech grid moving subtly with scroll
      for (let y = -gridSpacing; y < height + gridSpacing; y += gridSpacing) {
        const yPos = y - scrollOffset;
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
      }
      ctx.stroke();

      // 2. Render and update ambient particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy - (targetScrollY - scrollY) * 0.02;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Interactive mouse push
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += (dx / dist) * 0.6;
          p.y += (dy / dist) * 0.6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
        ctx.fill();
      }

      // 3. Render 3D Shapes responding smoothly to scrolling & mouse
      shapes.forEach((shape, index) => {
        if (!prefersReducedMotion) {
          // Continuous smooth rotation + scroll-driven rotation
          const scrollFactor = scrollY * 0.0012 * (index % 2 === 0 ? 1 : -1);
          shape.rotX += shape.vRotX + scrollFactor * 0.01;
          shape.rotY += shape.vRotY + scrollFactor * 0.012;
          shape.rotZ += shape.vRotZ;
        }

        // Slight parallax on shape center from scroll & mouse
        const parallaxY = (scrollY * (0.05 + (index % 4) * 0.03)) % (height + 200);
        const dynamicCenter: Point3D = {
          x: shape.center.x + mouseNormX * (15 + index * 3),
          y: ((shape.center.y - parallaxY + height + 100) % (height + 200)) - 100 + mouseNormY * 10,
          z: shape.center.z,
        };

        if (!shape.nodes || !shape.edges) return;

        // Project rotated vertices
        const projectedNodes = shape.nodes.map((node) => {
          const rotated = rotatePoint(node, shape.rotX, shape.rotY, shape.rotZ);
          return project(rotated, dynamicCenter);
        });

        // Draw wireframe edges
        ctx.beginPath();
        ctx.strokeStyle = shape.color;
        ctx.lineWidth = 0.9;

        shape.edges.forEach(([i, j]) => {
          const p1 = projectedNodes[i];
          const p2 = projectedNodes[j];
          if (p1 && p2) {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          }
        });
        ctx.stroke();

        // Draw small tech node dots at vertices
        projectedNodes.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(37, 99, 235, 0.6)';
          ctx.fill();
        });
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
      style={{ willChange: 'transform' }}
    />
  );
};
