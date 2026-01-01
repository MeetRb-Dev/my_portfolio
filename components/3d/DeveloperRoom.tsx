// "use client";

// import React, { useRef, useState, useEffect } from "react";
// import { motion } from "framer-motion";

// /* -------------------------------------------------
//    Props type
// ------------------------------------------------- */
// interface DeveloperRoomProps {
//   onComplete: () => void;
//   onSkip?: () => void;
// }

// /* -------------------------------------------------
//    Particle type
// ------------------------------------------------- */
// interface Particle {
//   x: number;
//   y: number;
//   size: number;
//   speedX: number;
//   speedY: number;
//   color: string;
//   alpha: number;
// }

// /* -------------------------------------------------
//    Component
// ------------------------------------------------- */
// export default function DeveloperRoom({
//   onComplete,
//   onSkip,
// }: DeveloperRoomProps) {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const animationIdRef = useRef<number | null>(null);

//   const [progress, setProgress] = useState<number>(0);
//   const [skip, setSkip] = useState<boolean>(false);

//   useEffect(() => {
//     if (skip) {
//       onComplete();
//       return;
//     }

//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     /* ---------------- Resize ---------------- */
//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     /* ---------------- Animation state ---------------- */
//     let frame = 0;
//     const totalFrames = 180; // 3 seconds @ 60fps
//     const particles: Particle[] = [];

//     for (let i = 0; i < 80; i++) {
//       particles.push({
//         x: Math.random() * canvas.width,
//         y: Math.random() * canvas.height,
//         size: Math.random() * 3 + 1,
//         speedX: (Math.random() - 0.5) * 0.5,
//         speedY: (Math.random() - 0.5) * 0.5,
//         color: Math.random() > 0.5 ? "#8b5cf6" : "#3b82f6",
//         alpha: Math.random() * 0.5 + 0.3,
//       });
//     }

//     /* ---------------- Animate ---------------- */
//     const animate = () => {
//       frame++;
//       const currentProgress = Math.min(frame / totalFrames, 1);
//       setProgress(currentProgress);

//       // Clear
//       ctx.fillStyle = "#050510";
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       const centerX = canvas.width / 2;
//       const centerY = canvas.height / 2;
//       const zoom = 1 + currentProgress * 2;

//       ctx.save();
//       ctx.translate(centerX, centerY);
//       ctx.scale(zoom, zoom);
//       ctx.translate(-centerX, -centerY);

//       /* -------- Desk -------- */
//       const deskY = canvas.height * 0.7;
//       ctx.fillStyle = "#1a1a2e";
//       ctx.fillRect(canvas.width * 0.3, deskY, canvas.width * 0.4, canvas.height * 0.05);

//       /* -------- Monitor -------- */
//       const monitorX = canvas.width * 0.5 - 100;
//       const monitorY = deskY - 150;

//       ctx.fillStyle = "#16213e";
//       ctx.fillRect(monitorX + 80, monitorY + 120, 40, 30);

//       ctx.fillStyle = "#000";
//       ctx.fillRect(monitorX, monitorY, 200, 120);

//       ctx.fillStyle = "#0f0f23";
//       ctx.fillRect(monitorX + 5, monitorY + 5, 190, 110);

//       const codeLines = [
//         { x: 20, y: 20, w: 100, c: "#8b5cf6" },
//         { x: 20, y: 35, w: 80, c: "#3b82f6" },
//         { x: 20, y: 50, w: 120, c: "#8b5cf6" },
//         { x: 20, y: 65, w: 90, c: "#3b82f6" },
//         { x: 20, y: 80, w: 110, c: "#8b5cf6" },
//       ];

//       codeLines.forEach((l) => {
//         ctx.fillStyle = l.c;
//         ctx.globalAlpha = 0.8;
//         ctx.fillRect(monitorX + l.x, monitorY + l.y, l.w, 3);
//       });
//       ctx.globalAlpha = 1;

//       /* -------- Keyboard -------- */
//       ctx.fillStyle = "#1a1a2e";
//       ctx.fillRect(canvas.width * 0.5 - 80, deskY + 30, 160, 40);

//       for (let i = 0; i < 8; i++) {
//         for (let j = 0; j < 3; j++) {
//           ctx.fillStyle = Math.random() > 0.9 ? "#8b5cf6" : "#2a2a4a";
//           ctx.fillRect(
//             canvas.width * 0.5 - 70 + i * 18,
//             deskY + 35 + j * 10,
//             15,
//             8
//           );
//         }
//       }

//       ctx.restore();

//       /* -------- Particles -------- */
//       particles.forEach((p) => {
//         p.x += p.speedX;
//         p.y += p.speedY;

//         if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
//         if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
//         ctx.fillStyle = p.color;
//         ctx.globalAlpha = p.alpha * (1 - currentProgress * 0.5);
//         ctx.fill();
//         ctx.globalAlpha = 1;
//       });

//       /* -------- Connections -------- */
//       for (let i = 0; i < particles.length; i++) {
//         for (let j = i + 1; j < particles.length; j++) {
//           const dx = particles[i].x - particles[j].x;
//           const dy = particles[i].y - particles[j].y;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           if (dist < 150) {
//             ctx.beginPath();
//             ctx.moveTo(particles[i].x, particles[i].y);
//             ctx.lineTo(particles[j].x, particles[j].y);
//             ctx.strokeStyle = particles[i].color;
//             ctx.globalAlpha = (1 - dist / 150) * 0.2;
//             ctx.stroke();
//             ctx.globalAlpha = 1;
//           }
//         }
//       }

//       if (frame < totalFrames) {
//         animationIdRef.current = requestAnimationFrame(animate);
//       } else {
//         setTimeout(onComplete, 300);
//       }
//     };

//     animate();

//     return () => {
//       window.removeEventListener("resize", resize);
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//     };
//   }, [skip, onComplete]);

//   /* ---------------- Skip ---------------- */
//   const handleSkip = () => {
//     setSkip(true);
//     onSkip?.();
//   };

//   /* ---------------- Render ---------------- */
//   return (
//     <div className="fixed inset-0 z-50 bg-[#050510]">
//       <canvas ref={canvasRef} className="w-full h-full" />

//       <motion.button
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.5 }}
//         onClick={handleSkip}
//         className="absolute bottom-8 right-8 px-6 py-3 rounded-full
//                    bg-white/10 backdrop-blur-sm border border-white/20
//                    text-white/80 text-sm hover:bg-white/20 transition"
//       >
//         Skip Intro →
//       </motion.button>

//       <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
//         <div
//           className="h-full bg-gradient-to-r from-violet-500 to-blue-500"
//           style={{ width: `${progress * 100}%` }}
//         />
//       </div>

//       <div className="absolute bottom-8 left-8 text-white/40 text-sm">
//         Entering workspace… {Math.round(progress * 100)}%
//       </div>
//     </div>
//   );
// }

import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

interface DeveloperRoomProps {
  onComplete: () => void;
  onSkip: () => void;
}

export default function DeveloperRoom3D({ onComplete, onSkip }: DeveloperRoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const animationRef = useRef<number>(0);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  console.log('Component render state:', { 
    isInitialized, 
    isComplete, 
    progress,
    containerRefCurrent: !!containerRef.current
  });

  // Cleanup function
  const cleanupThreeJS = useCallback(() => {
    console.log('cleanupThreeJS called');
    
    if (animationRef.current) {
      console.log('Cancelling animation frame:', animationRef.current);
      cancelAnimationFrame(animationRef.current);
      animationRef.current = 0;
    }

    if (rendererRef.current) {
      console.log('Disposing renderer');
      rendererRef.current.dispose();
      if (containerRef.current && rendererRef.current.domElement) {
        if (containerRef.current.contains(rendererRef.current.domElement)) {
          containerRef.current.removeChild(rendererRef.current.domElement);
        }
      }
      rendererRef.current = null;
    }

    if (sceneRef.current) {
      console.log('Disposing scene objects');
      sceneRef.current.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          if (object.geometry) {
            object.geometry.dispose();
          }
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach(material => material.dispose());
            } else {
              object.material.dispose();
            }
          }
        }
      });
      sceneRef.current = null;
    }
    
    cameraRef.current = null;
  }, []);

  // Initialize Three.js
  useEffect(() => {
    console.log('Main useEffect triggered', {
      isComplete,
      isInitialized,
      containerRefCurrent: !!containerRef.current
    });

    // Don't initialize if already complete or if already initialized
    if (isComplete || isInitialized) {
      console.log('Skipping: already complete or initialized');
      return;
    }

    // If container ref isn't ready yet, set a timeout to check again
    if (!containerRef.current) {
      console.log('Container ref not ready, will check again in 100ms');
      const timer = setTimeout(() => {
        console.log('Retrying initialization check');
        // Force a re-render to check again
      }, 100);
      return () => clearTimeout(timer);
    }

    console.log('Starting Three.js initialization');
    
    const initThreeJS = () => {
      try {
        // Cleanup any existing Three.js setup
        cleanupThreeJS();

        // Clear container
        if (!containerRef.current) {
          console.error('Container ref is null, cannot setup Three.js');
          return;
        }
        
        console.log('Clearing container');
        containerRef.current.innerHTML = '';

        // Scene setup
        console.log('Setting up Three.js scene');
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050510);
        scene.fog = new THREE.FogExp2(0x050510, 0.02);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(
          60,
          window.innerWidth / window.innerHeight,
          0.1,
          1000
        );
        camera.position.set(0, 8, 20);
        camera.lookAt(0, 2, 0);
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        console.log('Appending renderer to container');
        containerRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lighting
        console.log('Setting up lighting');
        const ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.5);
        scene.add(ambientLight);

        const mainLight = new THREE.PointLight(0x8b5cf6, 2, 50);
        mainLight.position.set(0, 10, 5);
        mainLight.castShadow = true;
        scene.add(mainLight);

        const accentLight1 = new THREE.PointLight(0x06b6d4, 1.5, 30);
        accentLight1.position.set(-8, 5, -3);
        scene.add(accentLight1);

        const accentLight2 = new THREE.PointLight(0x3b82f6, 1.5, 30);
        accentLight2.position.set(8, 5, -3);
        scene.add(accentLight2);

        const rimLight = new THREE.SpotLight(0xff00ff, 0.5, 50, Math.PI / 4);
        rimLight.position.set(0, 15, -10);
        scene.add(rimLight);

        // Floor with grid
        console.log('Creating floor');
        const floorGeometry = new THREE.PlaneGeometry(100, 100, 50, 50);
        const floorMaterial = new THREE.MeshStandardMaterial({
          color: 0x0a0a1a,
          metalness: 0.8,
          roughness: 0.2,
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        // Grid lines
        const gridHelper = new THREE.GridHelper(100, 100, 0x8b5cf6, 0x1a1a3e);
        gridHelper.position.y = 0.01;
        scene.add(gridHelper);

        // Futuristic desk
        console.log('Creating desk');
        const deskGroup = new THREE.Group();
        
        // Main desk surface - curved
        const deskShape = new THREE.Shape();
        deskShape.moveTo(-4, -1.5);
        deskShape.quadraticCurveTo(-4.5, 0, -4, 1.5);
        deskShape.lineTo(4, 1.5);
        deskShape.quadraticCurveTo(4.5, 0, 4, -1.5);
        deskShape.lineTo(-4, -1.5);

        const deskExtrudeSettings = { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02 };
        const deskGeometry = new THREE.ExtrudeGeometry(deskShape, deskExtrudeSettings);
        const deskMaterial = new THREE.MeshStandardMaterial({
          color: 0x1a1a2e,
          metalness: 0.9,
          roughness: 0.1,
          emissive: 0x8b5cf6,
          emissiveIntensity: 0.05,
        });
        const desk = new THREE.Mesh(deskGeometry, deskMaterial);
        desk.rotation.x = -Math.PI / 2;
        desk.position.y = 2.5;
        desk.castShadow = true;
        desk.receiveShadow = true;
        deskGroup.add(desk);

        // Desk edge glow
        const edgeGeometry = new THREE.TorusGeometry(4.2, 0.02, 8, 100, Math.PI);
        const edgeMaterial = new THREE.MeshBasicMaterial({ color: 0x8b5cf6 });
        const edge = new THREE.Mesh(edgeGeometry, edgeMaterial);
        edge.rotation.x = Math.PI / 2;
        edge.rotation.z = Math.PI;
        edge.position.y = 2.5;
        edge.position.z = 0.5;
        deskGroup.add(edge);

        // Desk legs
        const legGeometry = new THREE.CylinderGeometry(0.1, 0.15, 2.5, 8);
        const legMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a4a, metalness: 0.9, roughness: 0.1 });
        
        [[-3, -1], [3, -1], [-3, 1], [3, 1]].forEach(([x, z]) => {
          const leg = new THREE.Mesh(legGeometry, legMaterial);
          leg.position.set(x, 1.25, z);
          leg.castShadow = true;
          deskGroup.add(leg);
        });

        scene.add(deskGroup);

        // Chair
        console.log('Creating chair');
        const chairGroup = new THREE.Group();
        
        // Seat
        const seatGeometry = new THREE.BoxGeometry(1.5, 0.2, 1.5);
        const chairMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.5, roughness: 0.3 });
        const seat = new THREE.Mesh(seatGeometry, chairMaterial);
        seat.position.y = 2;
        chairGroup.add(seat);

        // Backrest
        const backrestGeometry = new THREE.BoxGeometry(1.5, 2, 0.2);
        const backrest = new THREE.Mesh(backrestGeometry, chairMaterial);
        backrest.position.set(0, 3, -0.65);
        backrest.rotation.x = 0.1;
        chairGroup.add(backrest);

        // Chair base
        const baseGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.1, 16);
        const base = new THREE.Mesh(baseGeometry, legMaterial);
        base.position.y = 0.1;
        chairGroup.add(base);

        // Chair stem
        const stemGeometry = new THREE.CylinderGeometry(0.08, 0.08, 1.9, 8);
        const stem = new THREE.Mesh(stemGeometry, legMaterial);
        stem.position.y = 1;
        chairGroup.add(stem);

        chairGroup.position.z = 3;
        scene.add(chairGroup);

        // Developer character
        console.log('Creating developer character');
        const developerGroup = new THREE.Group();

        // Body (cylinder + spheres for capsule effect)
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a4a, metalness: 0.3, roughness: 0.7 });
        
        const torsoGeometry = new THREE.CylinderGeometry(0.4, 0.4, 1.2, 16);
        const torso = new THREE.Mesh(torsoGeometry, bodyMaterial);
        torso.position.y = 3.2;
        developerGroup.add(torso);
        
        const bodyTopGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const bodyTop = new THREE.Mesh(bodyTopGeometry, bodyMaterial);
        bodyTop.position.y = 3.8;
        developerGroup.add(bodyTop);
        
        const bodyBottomGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const bodyBottom = new THREE.Mesh(bodyBottomGeometry, bodyMaterial);
        bodyBottom.position.y = 2.6;
        developerGroup.add(bodyBottom);

        // Head
        const headGeometry = new THREE.SphereGeometry(0.35, 16, 16);
        const headMaterial = new THREE.MeshStandardMaterial({ color: 0xf5d0c5, metalness: 0.1, roughness: 0.8 });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 4.3;
        developerGroup.add(head);

        // Hair
        const hairGeometry = new THREE.SphereGeometry(0.38, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
        const hairMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e });
        const hair = new THREE.Mesh(hairGeometry, hairMaterial);
        hair.position.y = 4.35;
        developerGroup.add(hair);

        // Glasses (cyberpunk visor)
        const visorGeometry = new THREE.BoxGeometry(0.8, 0.15, 0.1);
        const visorMaterial = new THREE.MeshStandardMaterial({
          color: 0x06b6d4,
          metalness: 0.9,
          roughness: 0.1,
          emissive: 0x06b6d4,
          emissiveIntensity: 0.5,
        });
        const visor = new THREE.Mesh(visorGeometry, visorMaterial);
        visor.position.set(0, 4.35, 0.35);
        developerGroup.add(visor);

        // Arms (cylinders for simplicity)
        const armMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a4a, metalness: 0.3, roughness: 0.7 });
        const armGeometry = new THREE.CylinderGeometry(0.12, 0.12, 0.8, 8);
        
        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-0.6, 3, 0.3);
        leftArm.rotation.x = -0.8;
        leftArm.rotation.z = 0.3;
        developerGroup.add(leftArm);

        const rightArm = new THREE.Mesh(armGeometry, armMaterial);
        rightArm.position.set(0.6, 3, 0.3);
        rightArm.rotation.x = -0.8;
        rightArm.rotation.z = -0.3;
        developerGroup.add(rightArm);

        // Hands on keyboard area
        const handGeometry = new THREE.SphereGeometry(0.15, 8, 8);
        const handMaterial = new THREE.MeshStandardMaterial({ color: 0xf5d0c5, metalness: 0.1, roughness: 0.8 });
        
        const leftHand = new THREE.Mesh(handGeometry, handMaterial);
        leftHand.position.set(-0.5, 2.65, 0.8);
        developerGroup.add(leftHand);

        const rightHand = new THREE.Mesh(handGeometry, handMaterial);
        rightHand.position.set(0.5, 2.65, 0.8);
        developerGroup.add(rightHand);

        developerGroup.position.z = 2.5;
        scene.add(developerGroup);

        // Holographic monitors
        console.log('Creating holographic monitors');
        const createHoloMonitor = (
          width: number, 
          height: number, 
          x: number, 
          y: number, 
          z: number, 
          rotY: number = 0
        ) => {
          const group = new THREE.Group();

          // Frame
          const frameGeometry = new THREE.BoxGeometry(width + 0.1, height + 0.1, 0.05);
          const frameMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            metalness: 0.9,
            roughness: 0.1,
          });
          const frame = new THREE.Mesh(frameGeometry, frameMaterial);
          group.add(frame);

          // Screen (holographic)
          const screenGeometry = new THREE.PlaneGeometry(width, height);
          const screenMaterial = new THREE.MeshBasicMaterial({
            color: 0x0a0a1a,
            transparent: true,
            opacity: 0.8,
          });
          const screen = new THREE.Mesh(screenGeometry, screenMaterial);
          screen.position.z = 0.03;
          group.add(screen);

          // Glow edge
          const edgeGeometry2 = new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, 0.02));
          const edgeMaterial2 = new THREE.LineBasicMaterial({ color: 0x8b5cf6 });
          const edges = new THREE.LineSegments(edgeGeometry2, edgeMaterial2);
          edges.position.z = 0.04;
          group.add(edges);

          // Code lines
          const codeColors = [0x8b5cf6, 0x06b6d4, 0x3b82f6, 0x22c55e];
          for (let i = 0; i < 12; i++) {
            const lineWidth = 0.3 + Math.random() * (width - 0.8);
            const lineGeometry = new THREE.PlaneGeometry(lineWidth, 0.08);
            const lineMaterial = new THREE.MeshBasicMaterial({
              color: codeColors[Math.floor(Math.random() * codeColors.length)],
              transparent: true,
              opacity: 0.8,
            });
            const line = new THREE.Mesh(lineGeometry, lineMaterial);
            line.position.set(-width/2 + 0.2 + lineWidth/2, height/2 - 0.3 - i * 0.2, 0.05);
            group.add(line);
          }

          group.position.set(x, y, z);
          group.rotation.y = rotY;
          return group;
        };

        const mainMonitor = createHoloMonitor(3.5, 2.2, 0, 4.5, -0.5);
        scene.add(mainMonitor);

        const leftMonitor = createHoloMonitor(2, 1.5, -3.5, 4.2, 0.5, 0.4);
        scene.add(leftMonitor);

        const rightMonitor = createHoloMonitor(2, 1.5, 3.5, 4.2, 0.5, -0.4);
        scene.add(rightMonitor);

        // Floating holographic panels
        console.log('Creating floating panels');
        const createFloatingPanel = (x: number, y: number, z: number) => {
          const group = new THREE.Group();
          const panelGeometry = new THREE.PlaneGeometry(1, 0.6);
          const panelMaterial = new THREE.MeshBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide,
          });
          const panel = new THREE.Mesh(panelGeometry, panelMaterial);
          group.add(panel);

          const borderGeometry = new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 0.6));
          const borderMaterial = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.8 });
          const border = new THREE.LineSegments(borderGeometry, borderMaterial);
          group.add(border);

          group.position.set(x, y, z);
          group.userData = { floatOffset: Math.random() * Math.PI * 2 };
          return group;
        };

        const floatingPanels: THREE.Group[] = [
          createFloatingPanel(-5, 5, -2),
          createFloatingPanel(5, 5.5, -2),
          createFloatingPanel(-4, 6.5, -3),
          createFloatingPanel(4, 6, -3),
          createFloatingPanel(0, 7, -4),
        ];
        floatingPanels.forEach(panel => scene.add(panel));

        // Keyboard with glow
        console.log('Creating keyboard');
        const keyboardGroup = new THREE.Group();
        const kbBaseGeometry = new THREE.BoxGeometry(2, 0.08, 0.8);
        const kbBaseMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.8, roughness: 0.2 });
        const kbBase = new THREE.Mesh(kbBaseGeometry, kbBaseMaterial);
        keyboardGroup.add(kbBase);

        // Keys
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 12; col++) {
            const keyGeometry = new THREE.BoxGeometry(0.12, 0.05, 0.12);
            const isGlowing = Math.random() > 0.7;
            const keyMaterial = new THREE.MeshStandardMaterial({
              color: isGlowing ? 0x8b5cf6 : 0x2a2a4a,
              emissive: isGlowing ? 0x8b5cf6 : 0x000000,
              emissiveIntensity: isGlowing ? 0.5 : 0,
            });
            const key = new THREE.Mesh(keyGeometry, keyMaterial);
            key.position.set(-0.9 + col * 0.15, 0.06, -0.3 + row * 0.18);
            keyboardGroup.add(key);
          }
        }

        keyboardGroup.position.set(0, 2.55, 1);
        scene.add(keyboardGroup);

        // Particles
        console.log('Creating particles');
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 500;
        const posArray = new Float32Array(particlesCount * 3);
        const colorsArray = new Float32Array(particlesCount * 3);

        const particleColors = [
          new THREE.Color(0x8b5cf6),
          new THREE.Color(0x06b6d4),
          new THREE.Color(0x3b82f6),
        ];

        for (let i = 0; i < particlesCount * 3; i += 3) {
          posArray[i] = (Math.random() - 0.5) * 50;
          posArray[i + 1] = Math.random() * 20;
          posArray[i + 2] = (Math.random() - 0.5) * 50;

          const color = particleColors[Math.floor(Math.random() * particleColors.length)];
          colorsArray[i] = color.r;
          colorsArray[i + 1] = color.g;
          colorsArray[i + 2] = color.b;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

        const particlesMaterial = new THREE.PointsMaterial({
          size: 0.05,
          vertexColors: true,
          transparent: true,
          opacity: 0.8,
          blending: THREE.AdditiveBlending,
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);

        // Data streams
        console.log('Creating data streams');
        const createDataStream = (startX: number, startZ: number) => {
          const points: THREE.Vector3[] = [];
          for (let i = 0; i < 20; i++) {
            points.push(new THREE.Vector3(startX, i * 0.5, startZ));
          }
          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          const material = new THREE.LineBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.3,
          });
          return new THREE.Line(geometry, material);
        };

        const dataStreams: THREE.Line[] = [];
        for (let i = 0; i < 8; i++) {
          const stream = createDataStream(
            (Math.random() - 0.5) * 30,
            -10 - Math.random() * 10
          );
          (stream.userData as any).speed = 0.5 + Math.random() * 0.5;
          (stream.userData as any).offset = Math.random() * 10;
          dataStreams.push(stream);
          scene.add(stream);
        }

        // Animation variables
        let frame = 0;
        const totalFrames = 180; // 3 seconds at 60fps
        const startTime = Date.now();
        
        // Camera animation parameters
        const startCameraPos = { x: 0, y: 8, z: 20 };
        const endCameraPos = { x: 0, y: 5, z: 6 }; // Much closer to the desk
        const startLookAt = { x: 0, y: 2, z: 0 };
        const endLookAt = { x: 0, y: 3.5, z: 0 };

        // Easing function
        const easeInOutCubic = (t: number): number => {
          return t < 0.5 
            ? 4 * t * t * t 
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        console.log('Starting animation setup');
        const animate = () => {
          frame++;
          const elapsed = (Date.now() - startTime) / 1000;
          const currentProgress = Math.min(frame / totalFrames, 1);
          const easedProgress = easeInOutCubic(currentProgress);
          
          setProgress(currentProgress);

          // Camera animation
          camera.position.x = THREE.MathUtils.lerp(
            startCameraPos.x, 
            endCameraPos.x, 
            easedProgress
          );
          camera.position.y = THREE.MathUtils.lerp(
            startCameraPos.y, 
            endCameraPos.y, 
            easedProgress
          );
          camera.position.z = THREE.MathUtils.lerp(
            startCameraPos.z, 
            endCameraPos.z, 
            easedProgress
          );
          
          // Smooth lookAt transition
          const lookAtX = THREE.MathUtils.lerp(startLookAt.x, endLookAt.x, easedProgress);
          const lookAtY = THREE.MathUtils.lerp(startLookAt.y, endLookAt.y, easedProgress);
          const lookAtZ = THREE.MathUtils.lerp(startLookAt.z, endLookAt.z, easedProgress);
          camera.lookAt(lookAtX, lookAtY, lookAtZ);

          // Floating panels animation
          floatingPanels.forEach((panel, i) => {
            panel.position.y += Math.sin(elapsed * 0.5 + (panel.userData as any).floatOffset) * 0.002;
            panel.rotation.y = Math.sin(elapsed * 0.3 + i) * 0.1;
          });

          // Particles rotation
          particles.rotation.y = elapsed * 0.02;

          // Data streams animation
          dataStreams.forEach((stream) => {
            const positions = stream.geometry.attributes.position.array as Float32Array;
            for (let i = 1; i < positions.length; i += 3) {
              positions[i] = ((positions[i] + (stream.userData as any).speed * 0.1) % 10);
            }
            stream.geometry.attributes.position.needsUpdate = true;
            (stream.material as THREE.LineBasicMaterial).opacity = 0.2 + Math.sin(elapsed + (stream.userData as any).offset) * 0.1;
          });

          // Developer subtle movement
          developerGroup.position.y = Math.sin(elapsed * 2) * 0.02;
          head.rotation.y = Math.sin(elapsed * 0.5) * 0.05;

          // Visor glow pulse
          (visor.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.3 + Math.sin(elapsed * 3) * 0.2;

          // Light animation
          mainLight.intensity = 2 + Math.sin(elapsed * 2) * 0.3;
          accentLight1.position.x = -8 + Math.sin(elapsed * 0.5) * 2;
          accentLight2.position.x = 8 + Math.cos(elapsed * 0.5) * 2;

          renderer.render(scene, camera);

          if (frame < totalFrames) {
            animationRef.current = requestAnimationFrame(animate);
          } else {
            console.log('Animation completed, calling onComplete');
            setTimeout(() => {
              setIsComplete(true);
              setIsInitialized(false);
              onComplete();
            }, 500);
          }
        };

        // Start animation
        console.log('Starting animation');
        setIsInitialized(true);
        animate();

        // Resize handler
        const handleResize = () => {
          if (camera && renderer) {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
          }
        };
        window.addEventListener('resize', handleResize);

        console.log('Three.js setup complete');
        return () => {
          console.log('Cleanup function triggered');
          window.removeEventListener('resize', handleResize);
          cleanupThreeJS();
        };
      } catch (error) {
        console.error('Error in Three.js setup:', error);
        setIsInitialized(false);
      }
    };

    // Add a small delay to ensure DOM is ready
    const initTimer = setTimeout(() => {
      initThreeJS();
    }, 50);

    return () => {
      clearTimeout(initTimer);
    };
  }, [isComplete, isInitialized, cleanupThreeJS, onComplete]);

  const handleSkip = useCallback(() => {
    console.log('Skip button clicked');
    setIsComplete(true);
    onSkip();
  }, [onSkip]);

  // ALWAYS render the container div
  return (
    <div className="fixed inset-0 bg-[#050510] overflow-hidden">
      {/* Container for Three.js - ALWAYS RENDERED */}
      <div ref={containerRef} className="w-full h-full" />
      
      {/* Loading overlay - shown when not initialized */}
      {!isInitialized && !isComplete && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="w-16 h-16 border-4 border-t-violet-500 border-r-blue-500 border-b-cyan-400 border-l-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60 text-sm">Initializing 3D environment...</p>
          </motion.div>
        </div>
      )}
      
      {/* Main UI - shown when initialized but not complete */}
      {isInitialized && !isComplete && (
        <>
          <div className="absolute inset-0 pointer-events-none">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute top-8 left-1/2 -translate-x-1/2 text-center"
            >
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Developer Workspace
              </h1>
              <p className="text-white/40 mt-2 text-sm tracking-widest uppercase">Initializing Environment</p>
            </motion.div>

            {/* Scan lines effect */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)] pointer-events-none" />
            
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-violet-500/30" />
            <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-cyan-500/30" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-blue-500/30" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-violet-500/30" />
          </div>

          {/* Skip button */}
          {/* <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={handleSkip}
            className="absolute bottom-8 right-8 px-6 py-3 rounded-full
                       bg-white/5 backdrop-blur-md border border-white/10
                       text-white/70 text-sm hover:bg-white/10 hover:border-white/20 
                       transition-all duration-300 pointer-events-auto
                       flex items-center gap-2 group z-10"
          >
            <span>Skip Intro</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button> */}

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5 z-10">
            <div
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-blue-500 transition-all duration-100"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          {/* Progress text */}
          <div className="absolute bottom-8 left-8 flex items-center gap-4 z-10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-white/40 text-sm font-mono">
                LOADING WORKSPACE
              </span>
            </div>
            <span className="text-cyan-400 font-mono text-sm">
              {Math.round(progress * 100)}%
            </span>
          </div>

          {/* Side info panels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="absolute left-8 top-1/2 -translate-y-1/2 space-y-4 z-10"
          >
            {['SYS_INIT', 'GPU_ACCEL', 'NEURAL_NET'].map((text, i) => (
              <div key={text} className="flex items-center gap-2 text-xs font-mono">
                <div className={`w-1.5 h-1.5 rounded-full ${i < 2 ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'}`} />
                <span className="text-white/30">{text}</span>
              </div>
            ))}
          </motion.div>
        </>
      )}

      {/* Completion screen */}
      {isComplete && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Welcome to the Future
            </h1>
            <p className="text-white/60 text-lg">Your workspace is ready</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}