import { useEffect, useRef } from 'react';
import { THREE } from '../lib/three';
import { threeRendererManager } from '../lib/threeRenderer';

interface ThreeBackgroundProps {
  variant?: 'geometric' | 'particles' | 'waves';
}

let instanceCounter = 0;

export function ThreeBackground({ variant = 'geometric' }: ThreeBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const instanceIdRef = useRef<string>(`three-bg-${++instanceCounter}`);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = threeRendererManager.createRenderer(instanceIdRef.current, containerRef.current);

    containerRef.current.appendChild(renderer.domElement);

    camera.position.z = 5;

    let meshes: THREE.Mesh[] = [];

    if (variant === 'geometric') {
      // Create floating geometric shapes
      const geometries = [
        new THREE.BoxGeometry(0.5, 0.5, 0.5),
        new THREE.TetrahedronGeometry(0.3),
        new THREE.OctahedronGeometry(0.3),
        new THREE.IcosahedronGeometry(0.3),
      ];

      for (let i = 0; i < 20; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = new THREE.MeshBasicMaterial({
          color: 0xdc2626,
          wireframe: true,
          transparent: true,
          opacity: 0.6,
        });
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 10;
        mesh.position.y = (Math.random() - 0.5) * 10;
        mesh.position.z = (Math.random() - 0.5) * 10;

        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        scene.add(mesh);
        meshes.push(mesh);
      }
    } else if (variant === 'particles') {
      // Create particle system
      const particleGeometry = new THREE.BufferGeometry();
      const particleCount = 1000;
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
      }

      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: 0xdc2626,
        size: 0.02,
        transparent: true,
        opacity: 0.6,
      });

      const particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);
      meshes.push(particles as any);
    } else if (variant === 'waves') {
      // Create wave grid with higher resolution
      const geometry = new THREE.PlaneGeometry(10, 10, 50, 50);
      const material = new THREE.MeshBasicMaterial({
        color: 0xdc2626,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
      });
      const plane = new THREE.Mesh(geometry, material);
      plane.rotation.x = -Math.PI / 3;
      scene.add(plane);
      meshes.push(plane);
    }

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      meshes.forEach((mesh, index) => {
        if (variant === 'geometric') {
          mesh.rotation.x += 0.001 * (index % 2 === 0 ? 1 : -1);
          mesh.rotation.y += 0.002 * (index % 2 === 0 ? 1 : -1);
          mesh.position.y += Math.sin(Date.now() * 0.001 + index) * 0.0005;
        } else if (variant === 'particles') {
          mesh.rotation.y += 0.0005;
        } else if (variant === 'waves') {
          const positions = (mesh.geometry as THREE.PlaneGeometry).attributes.position;
          const time = Date.now() * 0.001;

          for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i);
            const z = Math.sin(x * 0.5 + time) * Math.cos(y * 0.5 + time) * 0.3;
            positions.setZ(i, z);
          }
          positions.needsUpdate = true;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      
      // Dispose of all Three.js resources
      meshes.forEach((mesh) => {
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach(mat => mat.dispose());
          } else {
            (mesh.material as THREE.Material).dispose();
          }
        }
        scene.remove(mesh);
      });
      
      // Remove renderer DOM element
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose renderer through manager
      threeRendererManager.disposeRenderer(instanceIdRef.current);
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 opacity-70 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}