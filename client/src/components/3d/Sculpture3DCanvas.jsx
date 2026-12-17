import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { RotateCw } from 'lucide-react';

const MATERIALS = {
  bronze: {
    label: 'Burnished Bronze',
    swatch: '#B97E54',
    color: 0xb97e54,
    metalness: 0.86,
    roughness: 0.24,
  },
  terracotta: {
    label: 'Terracotta Clay',
    swatch: '#A9684D',
    color: 0xa9684d,
    metalness: 0.12,
    roughness: 0.68,
  },
  limestone: {
    label: 'Warm Travertine',
    swatch: '#DFD4C3',
    color: 0xdfd4c3,
    metalness: 0.06,
    roughness: 0.78,
  },
  basalt: {
    label: 'Charcoal Basalt',
    swatch: '#383532',
    color: 0x383532,
    metalness: 0.35,
    roughness: 0.45,
  },
};

const FORMS = {
  ribbon: 'Fluid Ribbon',
  monolith: 'Carved Monolith',
  orbit: 'Sacred Rings',
};

function createSculptureGroup(formKey, matConfig) {
  const group = new THREE.Group();

  const mainMat = new THREE.MeshStandardMaterial({
    color: matConfig.color,
    metalness: matConfig.metalness,
    roughness: matConfig.roughness,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xd4a47c,
    metalness: 0.88,
    roughness: 0.22,
  });

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x2a2825,
    metalness: 0.18,
    roughness: 0.72,
  });

  // Architectural gallery plinth
  const plinthGeo = new THREE.CylinderGeometry(1.18, 1.26, 0.32, 64);
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = -1.35;
  group.add(plinth);

  const collarGeo = new THREE.CylinderGeometry(1.19, 1.19, 0.03, 64);
  const collar = new THREE.Mesh(collarGeo, accentMat);
  collar.position.y = -1.18;
  group.add(collar);

  if (formKey === 'ribbon') {
    const knotGeo = new THREE.TorusKnotGeometry(0.74, 0.21, 220, 40, 2, 3);
    const knot = new THREE.Mesh(knotGeo, mainMat);
    knot.position.y = 0.08;
    group.add(knot);

    const haloGeo = new THREE.TorusGeometry(1.12, 0.022, 24, 100);
    const halo = new THREE.Mesh(haloGeo, accentMat);
    halo.rotation.x = Math.PI / 2.4;
    halo.rotation.y = Math.PI / 6;
    halo.position.y = 0.08;
    group.add(halo);
  } else if (formKey === 'monolith') {
    const coreGeo = new THREE.IcosahedronGeometry(0.92, 2);
    const core = new THREE.Mesh(coreGeo, mainMat);
    core.scale.set(0.85, 1.28, 0.85);
    core.position.y = 0.06;
    group.add(core);

    const ringGeo = new THREE.TorusGeometry(1.06, 0.035, 24, 96);
    const ring = new THREE.Mesh(ringGeo, accentMat);
    ring.rotation.x = Math.PI / 3;
    ring.position.y = 0.06;
    group.add(ring);
  } else {
    const outerGeo = new THREE.TorusGeometry(0.95, 0.13, 36, 120);
    const outer = new THREE.Mesh(outerGeo, mainMat);
    outer.position.y = 0.12;
    group.add(outer);

    const midGeo = new THREE.TorusGeometry(0.64, 0.11, 32, 100);
    const mid = new THREE.Mesh(midGeo, accentMat);
    mid.rotation.y = Math.PI / 2.5;
    mid.position.y = 0.12;
    group.add(mid);

    const sphereGeo = new THREE.SphereGeometry(0.28, 48, 48);
    const sphere = new THREE.Mesh(sphereGeo, mainMat);
    sphere.position.y = 0.12;
    group.add(sphere);
  }

  return group;
}

export default function Sculpture3DCanvas({
  heightClass = 'h-[380px] sm:h-[460px] lg:h-[520px]',
  compactControls = false,
}) {
  const mountRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [materialKey, setMaterialKey] = useState('bronze');
  const [formKey, setFormKey] = useState('ribbon');
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.7);

    // Warm Museum Lighting Setup
    const hemiLight = new THREE.HemisphereLight(0xfff6eb, 0x2b241f, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe9d2, 2.4);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc7895c, 2.8, 12);
    rimLight.position.set(-3.2, 1.8, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xf7f4ee, 1.1, 10);
    fillLight.position.set(2.8, -1.5, 2.5);
    scene.add(fillLight);

    const sculpture = createSculptureGroup(formKey, MATERIALS[materialKey]);
    scene.add(sculpture);

    // Subtle floating bronze dust particles
    const particleCount = 48;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xd6a57a,
      size: 0.028,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Drag & Pointer Orbit State
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.4;
    let targetRotX = 0.08;
    let currentRotY = 0.4;
    let currentRotX = 0.08;

    const canvasEl = renderer.domElement;
    canvasEl.style.touchAction = 'pan-y';

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.01;
        targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + dy * 0.006));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const rect = canvasEl.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
        keyLight.position.x = 3.5 + nx * 4;
        keyLight.position.y = 4.5 - ny * 4;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced && !isDragging) {
        targetRotY += 0.0038;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;

      sculpture.rotation.y = currentRotY;
      sculpture.rotation.x = currentRotX;
      if (!prefersReduced) {
        sculpture.position.y = Math.sin(elapsed * 1.1) * 0.04;
        particles.rotation.y = elapsed * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      sculpture.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [materialKey, formKey, prefersReduced]);

  if (webglUnsupported) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-[#C6A77B]/30 bg-[#171614] ${heightClass}`}
      >
        <img
          src="/images/placeholders/sculpture-modern.jpg"
          alt="Contemporary sculpture study"
          className="h-full w-full object-cover opacity-90"
        />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.16] dark-alcove shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)]">
      {/* Top Studio Badge */}
      <div className="pointer-events-none absolute top-4 left-5 right-5 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#F4EDE2]/80">
        <span>Interactive 3D Studio Study</span>
        <span className="inline-flex items-center gap-1.5 text-[#C6A77B]">
          <RotateCw className="h-3 w-3" /> Drag to Orbit
        </span>
      </div>

      {/* Three.js Canvas */}
      <div
        ref={mountRef}
        className={`w-full cursor-grab active:cursor-grabbing ${heightClass}`}
        aria-label="Interactive 3D sculpture preview. Drag horizontally or vertically to rotate."
      />

      {/* Interactive Finish & Form Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] bg-white/[0.06] px-4 py-3 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(MATERIALS).map(([key, mat]) => {
            const active = materialKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMaterialKey(key)}
                title={mat.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] transition ${
                  active
                    ? 'border-[#C6A77B] bg-[#C6A77B]/20 text-[#FFFFFF]'
                    : 'border-white/[0.16] text-[#B7ADA0] hover:border-white/40 hover:text-[#F4EDE2]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: mat.swatch }}
                />
                {!compactControls && <span>{mat.label.split(' ')[1] || mat.label}</span>}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {Object.entries(FORMS).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFormKey(key)}
              className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] transition ${
                formKey === key
                  ? 'bg-[#C6A77B] text-[#171614] font-medium'
                  : 'text-[#B7ADA0] hover:text-[#F4EDE2]'
              }`}
            >
              {label.split(' ')[1] || label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
