import { useTheme } from '~/components/theme-provider';
import { useInViewport } from '~/hooks';
import { useReducedMotion, useSpring } from 'framer-motion';
import { startTransition, useEffect, useRef } from 'react';
import {
  AmbientLight,
  DirectionalLight,
  LinearSRGBColorSpace,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three-stdlib';
import { throttle } from '~/utils/throttle';
import { cleanRenderer, cleanScene, removeLights } from '~/utils/three';
import { classes } from '~/utils/style';
import styles from './chrome-droplets.module.css';

const springConfig = { stiffness: 28, damping: 18, mass: 1.6 };

const DROPLETS = [
  { radius: 1.35, position: [2.4, 0.2, 0], phase: 0, speed: 0.55 },
  { radius: 0.72, position: [-2.8, 1.6, 0.6], phase: 1.2, speed: 0.75 },
  { radius: 0.42, position: [3.1, -1.8, 0.9], phase: 2.4, speed: 0.95 },
];

export function ChromeDroplets({ active = true, alternate = false, className }) {
  const { theme } = useTheme();
  const containerRef = useRef();
  const canvasRef = useRef();
  const renderer = useRef();
  const camera = useRef();
  const scene = useRef();
  const lights = useRef();
  const droplets = useRef([]);
  const envMap = useRef();
  const pmrem = useRef();
  const start = useRef(Date.now());
  const reduceMotion = useReducedMotion();
  const isInViewport = useInViewport(containerRef);
  const rotationX = useSpring(0, springConfig);
  const rotationY = useSpring(0, springConfig);
  const isInViewportRef = useRef(isInViewport);
  const reduceMotionRef = useRef(reduceMotion);
  const activeRef = useRef(active);

  useEffect(() => {
    isInViewportRef.current = isInViewport && active;
  }, [active, isInViewport]);

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    const { clientWidth, clientHeight } = container;

    renderer.current = new WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.current.setSize(clientWidth, clientHeight);
    renderer.current.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.current.outputColorSpace = LinearSRGBColorSpace;

    pmrem.current = new PMREMGenerator(renderer.current);
    pmrem.current.compileEquirectangularShader();
    envMap.current = pmrem.current.fromScene(new RoomEnvironment(), 0.04).texture;

    camera.current = new PerspectiveCamera(42, clientWidth / clientHeight, 0.1, 100);
    camera.current.position.set(0, 0, 10);

    scene.current = new Scene();
    scene.current.environment = envMap.current;

    const isDark = theme === 'dark';
    const xFlip = alternate ? -1 : 1;

    startTransition(() => {
      DROPLETS.forEach(({ radius, position, phase, speed }) => {
        const material = new MeshPhysicalMaterial({
          color: isDark ? 0xf4f4f4 : 0xffffff,
          metalness: 0.95,
          roughness: 0.04,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          reflectivity: 1,
          envMap: envMap.current,
          envMapIntensity: isDark ? 1.35 : 1.1,
          iridescence: 0.45,
          iridescenceIOR: 1.3,
          iridescenceThicknessRange: [100, 420],
        });

        const mesh = new Mesh(new SphereGeometry(radius, 48, 48), material);
        const basePosition = [position[0] * xFlip, position[1], position[2]];
        mesh.position.set(...basePosition);
        mesh.userData = { phase, speed, basePosition };
        scene.current.add(mesh);
        droplets.current.push(mesh);
      });
    });

    const resize = () => {
      if (!container || !renderer.current || !camera.current) return;
      const { clientWidth: w, clientHeight: h } = container;
      renderer.current.setSize(w, h);
      camera.current.aspect = w / h || 1;
      camera.current.updateProjectionMatrix();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      droplets.current = [];
      envMap.current?.dispose();
      pmrem.current?.dispose();
      cleanScene(scene.current);
      cleanRenderer(renderer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alternate, theme]);

  useEffect(() => {
    const isDark = theme === 'dark';
    const ambient = new AmbientLight(0xffffff, isDark ? 0.35 : 0.65);
    const key = new DirectionalLight(0xffffff, isDark ? 1.6 : 1.1);
    key.position.set(6, 8, 10);
    const rim = new PointLight(isDark ? 0x5eead4 : 0x7dd3fc, isDark ? 1.2 : 0.7, 40);
    rim.position.set(-6, -2, 8);
    const fill = new PointLight(0xffffff, isDark ? 0.45 : 0.35, 30);
    fill.position.set(4, -4, 6);

    lights.current = [ambient, key, rim, fill];
    lights.current.forEach(light => scene.current?.add(light));

    return () => {
      removeLights(lights.current);
    };
  }, [theme]);

  useEffect(() => {
    const onMouseMove = throttle(event => {
      if (reduceMotionRef.current || !isInViewportRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      rotationX.set(((event.clientY - rect.top) / rect.height - 0.5) * 0.6);
      rotationY.set(((event.clientX - rect.left) / rect.width - 0.5) * 0.6);
    }, 50);

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [rotationX, rotationY]);

  useEffect(() => {
    let animationId;

    const render = () => {
      const elapsed = (Date.now() - start.current) * 0.001;

      if (
        !reduceMotionRef.current &&
        isInViewportRef.current &&
        activeRef.current &&
        droplets.current.length
      ) {
        droplets.current.forEach(mesh => {
          const { phase, speed, basePosition } = mesh.userData;
          mesh.position.x = basePosition[0] + Math.sin(elapsed * speed + phase) * 0.12;
          mesh.position.y =
            basePosition[1] + Math.cos(elapsed * speed * 0.85 + phase) * 0.15;
          mesh.rotation.y = elapsed * 0.18 + phase;
          mesh.rotation.x = elapsed * 0.12 + phase * 0.4;
        });

        camera.current.position.x = rotationY.get() * 1.2;
        camera.current.position.y = -rotationX.get() * 0.8;
        camera.current.lookAt(0, 0, 0);
      }

      renderer.current?.render(scene.current, camera.current);
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      render();
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, [rotationX, rotationY]);

  return (
    <div
      ref={containerRef}
      className={classes(styles.container, className)}
      data-visible={active}
      aria-hidden
    >
      <canvas className={styles.canvas} ref={canvasRef} />
    </div>
  );
}
