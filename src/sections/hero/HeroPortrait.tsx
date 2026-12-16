import { useEffect, useRef } from 'react';
import { createPortraitRenderer, loadPortraitFrames, poseForCursor } from './heroPortraitRenderer';

type Point = { x: number; y: number };

export function HeroPortrait() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const portrait = portraitRef.current;
    const canvas = canvasRef.current;
    const hero = portrait?.closest('section');
    if (!portrait || !canvas || !hero) return;

    const navbar = document.querySelector('.portfolio-nav');
    const projects = navbar?.querySelector('a[href="#projects"]');
    const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    let renderer: ReturnType<typeof createPortraitRenderer>;
    let pointer: Point | undefined;
    let animation = 0;
    let lastTime = 0;
    let dirty = true;
    let target = 0;
    let disposed = false;
    let loading = false;
    let tiles: ImageBitmap[] = [];

    const measureTarget = () => {
      if (!pointer) return 0;
      const bounds = portrait.getBoundingClientRect();
      const section = hero.getBoundingClientRect();
      if (pointer.y < section.top || pointer.y >= section.bottom || bounds.bottom <= 0 || bounds.top >= innerHeight) {
        return 0;
      }
      const x = (pointer.x - bounds.left) / bounds.width - 0.5;
      const y = (pointer.y - bounds.top) / bounds.height - 0.455;
      // Keep the new turn available past About until its angle naturally meets the main turn.
      const overNavbar = renderer?.hasNavbarFrames === true &&
        y < 0 && navbar !== null && projects != null &&
        pointer.y <= navbar.getBoundingClientRect().bottom &&
        pointer.x >= projects.getBoundingClientRect().left;
      return poseForCursor(x, y, target, overNavbar);
    };

    const animate = (time: number) => {
      animation = 0;
      if (!renderer) return;
      if (dirty) {
        target = measureTarget();
        dirty = false;
      }
      const seconds = lastTime ? (time - lastTime) / 1000 : 1 / 60;
      if (renderer.move(target, seconds)) {
        lastTime = time;
        animation = requestAnimationFrame(animate);
      } else {
        lastTime = 0;
      }
    };

    function queuePose() {
      dirty = true;
      if (renderer && !animation && motion.matches) animation = requestAnimationFrame(animate);
    }

    function onMove(event: PointerEvent) {
      if (!motion.matches || event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      queuePose();
    }

    function reset() {
      pointer = undefined;
      queuePose();
    }

    function onPointerOut(event: PointerEvent) {
      if (event.relatedTarget === null && event.pointerType !== 'touch') reset();
    }

    const stop = () => {
      cancelAnimationFrame(animation);
      animation = 0;
      lastTime = 0;
      target = 0;
      pointer = undefined;
      delete canvas.dataset.ready;
    };

    const initialize = async () => {
      if (!motion.matches) {
        stop();
        return;
      }
      if (loading) return;
      if (!renderer) {
        loading = true;
        tiles = await loadPortraitFrames();
        loading = false;
        if (disposed || !motion.matches) {
          for (const tile of tiles) tile.close();
          return;
        }
        renderer = createPortraitRenderer(canvas, tiles);
      }
      if (!renderer) return;
      renderer.reset();
      canvas.dataset.ready = '';
      queuePose();
    };

    const observer = new ResizeObserver(queuePose);
    observer.observe(portrait);
    observer.observe(hero);
    window.addEventListener('pointermove', onMove, { capture: true, passive: true });
    window.addEventListener('pointerout', onPointerOut);
    window.addEventListener('scroll', queuePose, { passive: true });
    window.addEventListener('resize', queuePose);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', initialize);
    const start = requestAnimationFrame(initialize);

    return () => {
      disposed = true;
      cancelAnimationFrame(start);
      stop();
      for (const tile of tiles) tile.close();
      observer.disconnect();
      window.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('scroll', queuePose);
      window.removeEventListener('resize', queuePose);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', initialize);
    };
  }, []);

  return (
    <div ref={portraitRef} className="hero-portrait">
      <canvas ref={canvasRef} className="hero-portrait-frames" width={432} height={432} aria-hidden="true" />
      <img
        src="./images/hero/portrait.webp"
        alt="Illustrated portrait of Kadheer Vel Raj"
        width={576}
        height={576}
        fetchPriority="high"
        draggable={false}
        className="hero-portrait-image"
      />
    </div>
  );
}
