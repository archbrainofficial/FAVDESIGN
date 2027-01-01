import { useEffect, useRef, useState } from "react";

// Real 3D letters (three.js) hanging from individual strings. Pixel-space scene:
// 1 world unit = 1 CSS px at z = 0. Custom gravity drop + damped pendulum per letter.
const G = 2600;

export default function HeroLetters({ runKey = 0, active = true, text = "FAVOUR", onSettle }) {
  const wrap = useRef(null);
  const settleRef = useRef(onSettle);
  settleRef.current = onSettle;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { FontLoader } = await import("three/examples/jsm/loaders/FontLoader.js");
      const { TextGeometry } = await import("three/examples/jsm/geometries/TextGeometry.js");
      const fontJson = (await import("three/examples/fonts/helvetiker_bold.typeface.json")).default;
      if (disposed || !wrap.current) return;

      const el = wrap.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 640;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "high-performance" });
      } catch (e) {
        setFailed(true);
        settleRef.current?.();
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(20, 1, 10, 6000);
      scene.add(new THREE.AmbientLight(0xaab4ff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 3.6);
      key.position.set(-300, 500, 700);
      scene.add(key);
      const rim = new THREE.PointLight(0x4455ff, 3.2, 2500, 1.2);
      rim.position.set(500, -100, 300);
      scene.add(rim);
      const glow = new THREE.PointLight(0x9fb0ff, 2.2, 900, 1.5);
      glow.position.set(0, 0, 300);
      scene.add(glow);

      const font = new FontLoader().parse(fontJson);
      const mat = new THREE.MeshStandardMaterial({ color: 0x3a4dff, roughness: 0.3, metalness: 0.12, emissive: 0x0a14a0, emissiveIntensity: 0.5 });
      const stringMat = new THREE.MeshBasicMaterial({ color: 0xdfe4ff, transparent: true, opacity: 0.75 });
      const stringGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
      stringGeo.translate(0, -0.5, 0);

      const root = new THREE.Group();
      scene.add(root);
      const geos = [];
      const letters = [...text].map((ch, i) => {
        const g = new TextGeometry(ch, { font, size: 100, depth: 26, curveSegments: small ? 5 : 10, bevelEnabled: true, bevelThickness: 3, bevelSize: 2.5, bevelSegments: 3 });
        g.computeBoundingBox();
        const bb = g.boundingBox;
        const w = bb.max.x - bb.min.x;
        const h = bb.max.y - bb.min.y;
        g.translate(-(bb.min.x + bb.max.x) / 2, -bb.max.y, -13);
        geos.push(g);
        const group = new THREE.Group();
        const body = new THREE.Group();
        const mesh = new THREE.Mesh(g, mat);
        const string = new THREE.Mesh(stringGeo, stringMat.clone());
        body.add(mesh);
        group.add(string, body);
        root.add(group);
        const s = i % 2 ? 1 : -1;
        return {
          group, body, mesh, string, w, h, x: 0,
          delay: 0.35 + i * 0.17 + Math.random() * 0.1,
          th0: s * (0.05 + Math.random() * 0.06),
          spin: s * (0.5 + Math.random() * 0.4),
          freq: 2.1 + Math.random() * 0.5,
        };
      });

      let W = 1, H = 1, capH = 1, A = 1, scale = 1;
      const layout = () => {
        W = el.clientWidth || 1;
        H = el.clientHeight || 1;
        renderer.setSize(W, H);
        camera.aspect = W / H;
        camera.position.z = H / 2 / Math.tan((camera.fov * Math.PI) / 360);
        camera.updateProjectionMatrix();
        const gap = 20;
        const total = letters.reduce((a, l) => a + l.w, 0) + gap * (letters.length - 1);
        const maxH = Math.max(...letters.map((l) => l.h));
        scale = Math.min((W * 0.94) / total, (H * 0.6) / maxH);
        capH = maxH * scale;
        let cx = -(total * scale) / 2;
        A = H / 2 + 520;
        const yTop = -H / 2 + H * 0.13 + capH;
        letters.forEach((l) => {
          l.x = cx + (l.w * scale) / 2;
          cx += (l.w + gap) * scale;
          l.mesh.scale.setScalar(scale);
          l.group.position.set(l.x, A, 0);
          l.Lf = A - yTop;
          l.Ls = A - (H / 2 + capH + 40);
          const D = Math.max(l.Lf - l.Ls, 10);
          l.th = Math.sqrt((2 * D) / G);
          l.v = G * l.th;
          l.string.scale.x = small ? 0.7 : 0.9;
          l.string.scale.z = small ? 0.7 : 0.9;
        });
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);

      const ease = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
      const start = performance.now();
      let settled = false;
      const lastEnd = Math.max(...letters.map((l) => l.delay + 1.4)) + 2.2;

      const frame = (t) => {
        letters.forEach((l, i) => {
          const lt = t - l.delay;
          let L, th = 0, ry = 0, r = 0;
          if (lt < 0) L = l.Ls;
          else if (lt < l.th) { L = l.Ls + 0.5 * G * lt * lt; th = l.th0 * 0.25 * (lt / l.th); }
          else {
            const d = lt - l.th;
            L = l.Lf + 0.16 * l.v * Math.exp(-5.5 * d) * Math.sin(16 * d) / 16;
            th = l.th0 * Math.exp(-0.5 * d) * Math.sin(l.freq * d);
            ry = l.spin * Math.exp(-0.85 * d) * Math.sin(3 * d);
            r = ease((d - 2.4 - i * 0.07) / 0.9);
          }
          th *= 1 - r;
          l.group.rotation.z = th;
          l.body.position.y = -L;
          l.body.rotation.z = th * 0.5;
          l.mesh.rotation.y = ry * (1 - r);
          l.string.scale.y = L;
          l.string.position.y = r * L * 1.3;
          l.string.material.opacity = 0.75 * (1 - r);
          l.string.visible = lt >= 0 && r < 1;
        });
        if (!settled && t > lastEnd) { settled = true; settleRef.current?.(); }
      };

      const pointer = { x: 0, y: 0 };
      const onMove = (e) => {
        const b = el.getBoundingClientRect();
        pointer.x = ((e.clientX - b.left) / b.width - 0.5) * 2;
        pointer.y = ((e.clientY - b.top) / b.height - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let raf = 0;
      let visible = true;
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(el);

      if (reduce) {
        frame(999);
        renderer.render(scene, camera);
        settleRef.current?.();
      } else {
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (!visible) return;
          const t = (performance.now() - start) / 1000;
          frame(t);
          root.rotation.y += (pointer.x * 0.12 - root.rotation.y) * 0.05;
          root.rotation.x += (pointer.y * 0.05 - root.rotation.x) * 0.05;
          glow.position.x += (pointer.x * W * 0.4 - glow.position.x) * 0.08;
          glow.position.y += (-pointer.y * H * 0.4 - glow.position.y) * 0.08;
          renderer.render(scene, camera);
        };
        loop();
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        geos.forEach((g) => g.dispose());
        mat.dispose();
        stringMat.dispose();
        stringGeo.dispose();
        letters.forEach((l) => l.string.material.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [runKey, active, text]);

  return (
    <div className="relative w-full" style={{ height: "clamp(150px, 23vw, 340px)" }}>
      <h1 className="sr-only">{text}</h1>
      {failed ? (
        <div aria-hidden className="flex h-full items-end justify-center text-[22vw] font-extrabold leading-none text-primary">{text}</div>
      ) : (
        <div ref={wrap} aria-hidden className="h-full w-full" />
      )}
    </div>
  );
}