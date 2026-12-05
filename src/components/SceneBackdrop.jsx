import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Floating 3D background — same shapes as the reference portfolio:
// orange wireframe icosahedron, purple torus knot, orange octahedron + stars.

const COLORS = {
  dark: { accent: 0xe3a857, accent2: 0x8c7eff, particle: 0xffffff },
  light: { accent: 0xb9791f, accent2: 0x6a5aeb, particle: 0x3a3a42 },
};

export default function SceneBackdrop({ variant = "hero", theme = "dark" }) {
  const mountRef = useRef(null);
  const [enabled, setEnabled] = useState(() => window.innerWidth >= 640);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const handler = (event) => setEnabled(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const mount = mountRef.current;
    if (!mount) return;

    const colors = COLORS[theme] || COLORS.dark;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const light1 = new THREE.PointLight(colors.accent, 1.1);
    light1.position.set(3, 3, 3);
    scene.add(light1);
    const light2 = new THREE.PointLight(colors.accent2, 0.7);
    light2.position.set(-3, -2, 2);
    scene.add(light2);

    const group = new THREE.Group();
    scene.add(group);

    const geometries = [];
    const materials = [];

    const makeMaterial = (color, options = {}) => {
      const material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.25,
        metalness: 0.35,
        ...options,
      });
      materials.push(material);
      return material;
    };

    // Orange wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.15, 1);
    geometries.push(icoGeo);
    const ico = new THREE.Mesh(
      icoGeo,
      makeMaterial(colors.accent, { wireframe: true, transparent: true, opacity: 0.9 })
    );
    ico.position.set(1.7, 0.3, -1);
    group.add(ico);

    // Purple torus knot
    const knotGeo = new THREE.TorusKnotGeometry(0.7, 0.22, 128, 24);
    geometries.push(knotGeo);
    const knot = new THREE.Mesh(knotGeo, makeMaterial(colors.accent2, { roughness: 0.25 }));
    knot.position.set(-1.9, -0.5, -1.8);
    knot.scale.setScalar(0.62);
    group.add(knot);

    // Small orange octahedron
    const octaGeo = new THREE.OctahedronGeometry(1, 0);
    geometries.push(octaGeo);
    const octa = new THREE.Mesh(octaGeo, makeMaterial(colors.accent, { roughness: 0.3 }));
    octa.position.set(0.3, 1.6, -2.2);
    octa.scale.setScalar(0.32);
    group.add(octa);

    // Contact section uses a torus + small icosahedron instead
    let torus = null;
    if (variant === "contact") {
      ico.position.set(1.8, -0.4, -1.8);
      ico.scale.setScalar(0.5);
      knot.visible = false;
      octa.visible = false;

      const torusGeo = new THREE.TorusGeometry(0.85, 0.28, 24, 100);
      geometries.push(torusGeo);
      torus = new THREE.Mesh(torusGeo, makeMaterial(colors.accent2, { roughness: 0.2 }));
      torus.position.set(-1.6, 0.2, -1.4);
      torus.scale.setScalar(0.85);
      group.add(torus);
    }

    // Stars
    const starCount = variant === "contact" ? 40 : 60;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometries.push(starGeo);
    const starMat = new THREE.PointsMaterial({
      color: colors.particle,
      size: 0.018,
      transparent: true,
      opacity: variant === "contact" ? 0.35 : 0.45,
      sizeAttenuation: true,
    });
    materials.push(starMat);
    group.add(new THREE.Points(starGeo, starMat));

    // Mouse parallax
    const mouse = { x: 0, y: 0 };
    const onMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);

    const onResize = () => {
      const width = mount.clientWidth;
      const height = Math.max(mount.clientHeight, 1);
      const aspect = width / height;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      // Keep the floating shapes visible on narrower screens
      const scale = Math.min(1, Math.max(0.55, aspect / 1.7));
      group.scale.setScalar(scale);
      // On tall/narrow screens keep only the wireframe + stars
      const wide = aspect >= 1.15;
      const isContact = variant === "contact";
      knot.visible = wide && !isContact;
      octa.visible = wide && !isContact;
      if (torus) torus.visible = wide;
    };
    window.addEventListener("resize", onResize);
    onResize();

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      const t = clock.getElapsedTime();

      // Whole scene slowly rotates and follows the mouse a little
      group.rotation.y += 0.0016;
      group.rotation.x += (mouse.y * 0.18 - group.rotation.x) * 0.04;
      group.rotation.y += mouse.x * 0.12 * 0.002;

      // Gentle float on each shape
      ico.position.y = (variant === "contact" ? -0.4 : 0.3) + Math.sin(t * 1.3) * 0.08;
      ico.rotation.x += 0.003;
      ico.rotation.y += 0.004;

      if (knot.visible) {
        knot.position.y = -0.5 + Math.sin(t * 1.7 + 1) * 0.08;
        knot.rotation.x += 0.002;
        knot.rotation.y += 0.003;
      }

      if (octa.visible) {
        octa.position.y = 1.6 + Math.sin(t * 2.1 + 2) * 0.06;
        octa.rotation.y += 0.004;
      }

      if (torus) {
        torus.position.y = 0.2 + Math.sin(t * 1.5 + 1) * 0.07;
        torus.rotation.x += 0.002;
        torus.rotation.y += 0.003;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [enabled, theme, variant]);

  if (!enabled) return null;

  return <div className="scene-backdrop" ref={mountRef} aria-hidden="true" />;
}
