import React, { useEffect, useRef } from 'react';

export default function ThreeGPU({ type = 'hero', progress = 0 }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!window.THREE || !canvasRef.current) return;

    const THREE = window.THREE;
    const canvas = canvasRef.current;
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setClearColor(0x0a0a0f, type === 'hero' ? 0 : 1);

    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x6366f1, 2, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    let mainObject;

    if (type === 'hero') {
      // Build 3D GPU card
      const group = new THREE.Group();
      
      // Main PCB board
      const pcbGeometry = new THREE.BoxGeometry(3, 0.1, 1.5);
      const pcbMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x1a1a2e, 
        metalness: 0.6, 
        roughness: 0.4 
      });
      const pcb = new THREE.Mesh(pcbGeometry, pcbMaterial);
      group.add(pcb);

      // GPU chip
      const chipGeometry = new THREE.BoxGeometry(1, 0.3, 1);
      const chipMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x2a2a3e, 
        metalness: 0.8, 
        roughness: 0.2,
        emissive: 0x6366f1,
        emissiveIntensity: 0.3
      });
      const chip = new THREE.Mesh(chipGeometry, chipMaterial);
      chip.position.y = 0.2;
      group.add(chip);

      // Heatsink fins
      for (let i = 0; i < 8; i++) {
        const finGeometry = new THREE.BoxGeometry(2.8, 0.8, 0.05);
        const finMaterial = new THREE.MeshStandardMaterial({ 
          color: 0x3a3a4e, 
          metalness: 0.9, 
          roughness: 0.3 
        });
        const fin = new THREE.Mesh(finGeometry, finMaterial);
        fin.position.set(0, 0.5, -0.6 + i * 0.17);
        group.add(fin);
      }

      // Fans (as cylinders)
      for (let i = 0; i < 2; i++) {
        const fanGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 32);
        const fanMaterial = new THREE.MeshStandardMaterial({ 
          color: 0x1a1a2e, 
          metalness: 0.5, 
          roughness: 0.5 
        });
        const fan = new THREE.Mesh(fanGeometry, fanMaterial);
        fan.position.set(i === 0 ? -1 : 1, 0.9, 0);
        fan.rotation.x = Math.PI / 2;
        group.add(fan);
      }

      mainObject = group;
      camera.position.z = 5;
      camera.position.y = 1;

    } else if (type === 'thumbnail') {
      // Mini GPU chip for marketplace cards
      const chipGeometry = new THREE.BoxGeometry(1, 0.4, 1);
      const chipMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x2a2a3e, 
        metalness: 0.8, 
        roughness: 0.2,
        emissive: 0x6366f1,
        emissiveIntensity: 0.4
      });
      mainObject = new THREE.Mesh(chipGeometry, chipMaterial);
      camera.position.z = 3;

    } else if (type === 'progress') {
      // Torus for job progress
      const torusGeometry = new THREE.TorusGeometry(1, 0.4, 16, 100);
      const torusMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x6366f1, 
        metalness: 0.7, 
        roughness: 0.3,
        emissive: 0x6366f1,
        emissiveIntensity: progress / 100
      });
      mainObject = new THREE.Mesh(torusGeometry, torusMaterial);
      camera.position.z = 4;
    }

    scene.add(mainObject);

    // Mouse tracking
    const handleMouseMove = (e) => {
      if (type !== 'hero') return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / width) * 2 - 1,
        y: -((e.clientY - rect.top) / height) * 2 + 1
      };
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.01;

      if (type === 'hero') {
        mainObject.rotation.y = time * 0.5 + mouseRef.current.x * 0.2;
        mainObject.rotation.x = Math.sin(time * 0.3) * 0.1 + mouseRef.current.y * 0.1;
        mainObject.position.y = Math.sin(time) * 0.2;
      } else if (type === 'thumbnail') {
        mainObject.rotation.y = time;
        mainObject.rotation.x = Math.sin(time) * 0.3;
      } else if (type === 'progress') {
        mainObject.rotation.x = time * 0.5;
        mainObject.rotation.y = time * 0.3;
        // Update emissive based on progress
        if (mainObject.material) {
          mainObject.material.emissiveIntensity = progress / 100;
        }
      }

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [type]);

  // Update progress for progress type
  useEffect(() => {
    if (type === 'progress' && sceneRef.current) {
      const mainObject = sceneRef.current.children.find(child => child.type === 'Mesh');
      if (mainObject && mainObject.material) {
        mainObject.material.emissiveIntensity = progress / 100;
      }
    }
  }, [progress, type]);

  const getCanvasStyle = () => {
    if (type === 'hero') {
      return { width: '100%', height: '500px' };
    } else if (type === 'thumbnail') {
      return { width: '100%', height: '120px' };
    } else if (type === 'progress') {
      return { width: '100%', height: '300px' };
    }
  };

  return (
    <canvas 
      ref={canvasRef} 
      className={`three-canvas three-${type}`}
      style={getCanvasStyle()}
      data-testid={`three-canvas-${type}`}
    />
  );
}
