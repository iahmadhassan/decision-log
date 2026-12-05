import { gsap } from "gsap";
import * as THREE from "three";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useLenis } from "lenis/react";
import { BASE_PATH } from "../../constants";
import gooeyShader from "./shaders/gooeyShader.glsl?raw";
import revealShader from "./shaders/revealShader.glsl?raw";
import shapeShader from "./shaders/shapeShader.glsl?raw";
import trippyShader from "./shaders/trippyShader.glsl?raw";
import vertexShader from "./shaders/vertexShader.glsl?raw";
import waveShader from "./shaders/waveShader.glsl?raw";
import simplexNoise from "glsl-noise/simplex/3d.glsl?raw";
import "./gooey-hover-gallery.css";

const galleryItems = [
  {
    slug: "repeat-debates",
    title: "Repeat debates",
    firstLine: "Repeat",
    secondLine: "debates",
    base: `${BASE_PATH}/gooey-hover/tiles/repeat-debate-base.jpg`,
    hover: `${BASE_PATH}/gooey-hover/tiles/repeat-debate-hover.jpg`,
    description: [
      "The same product questions come back when nobody can find the reasoning behind an earlier decision.",
      "A shared record lets the team pick up where its last conversation ended.",
    ],
  },
  {
    slug: "lost-context",
    title: "Lost context",
    firstLine: "Lost",
    secondLine: "context",
    base: `${BASE_PATH}/gooey-hover/tiles/lost-context-base.jpg`,
    hover: `${BASE_PATH}/gooey-hover/tiles/lost-context-hover.jpg`,
    description: [
      "Context gets scattered across chats, documents, and meetings. The next person has to reconstruct the decision from fragments.",
      "Keep what was decided, why, and when together so the history stays easy to find.",
    ],
  },
  {
    slug: "missing-rationale",
    title: "Missing rationale",
    firstLine: "Missing",
    secondLine: "rationale",
    base: `${BASE_PATH}/gooey-hover/tiles/forgotten-why-base.jpg`,
    hover: `${BASE_PATH}/gooey-hover/tiles/forgotten-why-hover.jpg`,
    description: [
      "The choice is remembered, but the reason behind it fades. Without the why, teams repeat debates or lose trust in the outcome.",
      "Write down the reasoning while the decision is still fresh.",
    ],
  },
  {
    slug: "unclear-status",
    title: "Unclear status",
    firstLine: "Unclear",
    secondLine: "status",
    base: `${BASE_PATH}/gooey-hover/tiles/unclear-status-base.jpg`,
    hover: `${BASE_PATH}/gooey-hover/tiles/unclear-status-hover.jpg`,
    description: [
      "Decisions can be active, superseded, or reversed. If their status is unclear, old guidance can look current.",
      "Make it obvious which decisions still stand.",
    ],
  },
  {
    slug: "outdated-decisions",
    title: "Outdated decisions",
    firstLine: "Outdated",
    secondLine: "decisions",
    base: `${BASE_PATH}/gooey-hover/tiles/untracked-changes-base.jpg`,
    hover: `${BASE_PATH}/gooey-hover/tiles/untracked-changes-hover.jpg`,
    description: [
      "Priorities shift and decisions change, but those changes are easy to miss when the record is scattered.",
      "Update the status and keep the decision history visible to the team.",
    ],
  },
] as const;

const animationDurations = [0.5, 0.5, 0.5, 0.8, 0.8] as const;

type Uniform<T> = { value: T };

type GalleryUniforms = {
  u_alpha: Uniform<number>;
  u_map: Uniform<THREE.Texture>;
  u_ratio: Uniform<THREE.Vector2>;
  u_hovermap: Uniform<THREE.Texture>;
  u_hoverratio: Uniform<THREE.Vector2>;
  u_shape: Uniform<THREE.Texture>;
  u_mouse: Uniform<THREE.Vector2>;
  u_progressHover: Uniform<number>;
  u_progressClick: Uniform<number>;
  u_time: Uniform<number>;
  u_res: Uniform<THREE.Vector2>;
};

type GalleryTile = {
  image: HTMLImageElement;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  uniforms: GalleryUniforms;
  size: THREE.Vector2;
  originalPosition: THREE.Vector3;
  originalScale: THREE.Vector2;
  originalHoverRatio: THREE.Vector2;
  isHovering: boolean;
};

const noiseFunction = simplexNoise
  .replace(/#pragma glslify: export\(snoise\)\s*/, "")
  .replace(/\bsnoise\s*\(/g, "snoise3(");

function compileFragmentShader(shader: string) {
  return shader.replace(
    /#pragma glslify: snoise3 = require\(['"]glsl-noise\/simplex\/3d['"]\)/,
    noiseFunction,
  );
}

function getCoverRatio(size: THREE.Vector2, image: { width: number; height: number }) {
  const widthRatio = size.x / image.width;
  const heightRatio = size.y / image.height;
  const coverRatio = 1 / Math.max(widthRatio, heightRatio);

  return new THREE.Vector2(widthRatio * coverRatio, heightRatio * coverRatio);
}

function getTextureImageSize(texture: THREE.Texture) {
  const image = texture.image;
  if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement) {
    return image;
  }

  throw new TypeError("The gooey hover gallery expected an image texture.");
}

function loadTexture(loader: THREE.TextureLoader, source: string) {
  return loader.loadAsync(source);
}

export function GooeyHoverGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const tilesRef = useRef<GalleryTile[]>([]);
  const activeTileRef = useRef<GalleryTile | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const startRenderLoopRef = useRef<() => void>(() => {});
  const syncScrollRef = useRef<() => void>(() => {});
  const scheduleScrollRenderRef = useRef<() => void>(() => {});
  const previousBodyOverflowRef = useRef<string | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const suppressNextClickRef = useRef(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const closeDetails = useCallback(() => {
    const activeTile = activeTileRef.current;
    setOpenIndex(null);
    const motionScale = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1;

    const restoreBodyScroll = () => {
      if (previousBodyOverflowRef.current !== null) {
        document.body.style.overflow = previousBodyOverflowRef.current;
        previousBodyOverflowRef.current = null;
      }
    };

    if (!activeTile) {
      activeIndexRef.current = null;
      restoreBodyScroll();
      return;
    }

    gsap.to(activeTile.uniforms.u_progressClick, {
      value: 0,
      duration: 1.2 * motionScale,
      ease: "power2.inOut",
    });
    gsap.to(activeTile.uniforms.u_progressHover, {
      value: 0,
      duration: 0.5 * motionScale,
      ease: "power2.inOut",
    });
    gsap.to(activeTile.uniforms.u_hoverratio.value, {
      x: activeTile.originalHoverRatio.x,
      y: activeTile.originalHoverRatio.y,
      duration: 1.2 * motionScale,
      ease: "expo.inOut",
    });
    gsap.to(activeTile.mesh.scale, {
      x: activeTile.originalScale.x,
      y: activeTile.originalScale.y,
      duration: 1.2 * motionScale,
      ease: "expo.inOut",
    });
    gsap.to(activeTile.mesh.position, {
      x: activeTile.originalPosition.x,
      y: activeTile.originalPosition.y,
      duration: 1.2 * motionScale,
      ease: "expo.inOut",
      onComplete: () => {
        activeTileRef.current = null;
        activeIndexRef.current = null;
        tilesRef.current.forEach((tile) => {
          gsap.to(tile.uniforms.u_alpha, {
            value: 1,
            duration: 0.5 * motionScale,
            ease: "power2.inOut",
          });
        });
        restoreBodyScroll();
      },
    });
  }, []);

  const openDetails = useCallback((index: number) => {
    const isResumingOpen = activeIndexRef.current === index && activeTileRef.current === null;
    if (activeIndexRef.current !== null && !isResumingOpen) return;

    const activeTile = tilesRef.current[index];
    if (!isResumingOpen) {
      activeIndexRef.current = index;
      activeTileRef.current = activeTile ?? null;
      returnFocusRef.current =
        document.activeElement instanceof HTMLButtonElement
          ? document.activeElement
          : null;
      previousBodyOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setOpenIndex(index);
    } else {
      activeTileRef.current = activeTile ?? null;
    }

    startRenderLoopRef.current();
    if (!activeTile) return;

    const imageBounds = activeTile.image.getBoundingClientRect();
    activeTile.size.set(imageBounds.width, imageBounds.height);
    activeTile.originalPosition.set(
      imageBounds.left - window.innerWidth / 2 + imageBounds.width / 2,
      -imageBounds.top + window.innerHeight / 2 - imageBounds.height / 2,
      0,
    );
    activeTile.originalScale.set(imageBounds.width, imageBounds.height);
    activeTile.mesh.position.copy(activeTile.originalPosition);
    activeTile.mesh.scale.set(imageBounds.width, imageBounds.height, 1);
    activeTile.originalHoverRatio.copy(activeTile.uniforms.u_hoverratio.value);
    const motionScale = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1;

    const isMobile = window.innerWidth < 768;
    const targetWidth = isMobile ? window.innerWidth * 0.86 : window.innerWidth * 0.44;
    const targetHeight = isMobile
      ? Math.min(window.innerHeight * 0.48, 360)
      : window.innerHeight - 140;
    const targetX = isMobile
      ? 0
      : window.innerWidth / 2 -
        window.innerWidth * 0.05 -
        activeTile.size.x * 0.95;
    const targetY = isMobile
      ? window.innerHeight / 2 - targetHeight / 2 - window.innerHeight * 0.18
      : -20;
    const targetRatio = getCoverRatio(
      new THREE.Vector2(targetWidth, targetHeight),
      getTextureImageSize(activeTile.uniforms.u_hovermap.value),
    );

    gsap.to(activeTile.uniforms.u_progressClick, {
      value: 1,
      duration: 1.2 * motionScale,
      ease: "power2.inOut",
    });
    gsap.to(activeTile.uniforms.u_progressHover, {
      value: 1,
      duration: 0.5 * motionScale,
      delay: 0.4 * motionScale,
      ease: "power2.inOut",
    });
    gsap.to(activeTile.uniforms.u_hoverratio.value, {
      x: targetRatio.x,
      y: targetRatio.y,
      duration: 1.2 * motionScale,
      delay: 0.4 * motionScale,
      ease: "expo.inOut",
    });
    gsap.to(activeTile.mesh.scale, {
      x: targetWidth,
      y: targetHeight,
      duration: 1.2 * motionScale,
      delay: 0.4 * motionScale,
      ease: "expo.inOut",
    });
    gsap.to(activeTile.mesh.position, {
      x: targetX,
      y: targetY,
      duration: 1.2 * motionScale,
      delay: 0.4 * motionScale,
      ease: "expo.inOut",
    });
    tilesRef.current.forEach((tile, tileIndex) => {
      if (tileIndex !== index) {
        gsap.to(tile.uniforms.u_alpha, {
          value: 0,
          duration: 0.5 * motionScale,
          delay: 0.4 * motionScale,
          ease: "power2.in",
        });
      }
    });
  }, []);

  useLenis(() => {
    syncScrollRef.current();
    scheduleScrollRenderRef.current();
  });

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    const canvas = canvasRef.current;
    if (!section || !sticky || !track || !list || !canvas) return;
    const gallerySection = section;
    const gallerySticky = sticky;
    const galleryTrack = track;
    const galleryList = list;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch (error) {
      console.error("Could not initialize the gooey hover gallery WebGL renderer.", error);
      return;
    }

    let isDisposed = false;
    let isInView = false;
    let isScrolling = false;
    let isAnimationLoopRunning = false;
    let scrollStopTimer = 0;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const perspective = 800;
    const camera = new THREE.PerspectiveCamera(
      (180 * (2 * Math.atan(height / 2 / perspective))) / Math.PI,
      width / height,
      1,
      10000,
    );
    camera.position.set(0, 0, perspective);

    const scene = new THREE.Scene();
    const timer = new THREE.Timer();
    timer.connect(document);
    const mouse = new THREE.Vector2(width / 2, height / 2);
    const textureLoader = new THREE.TextureLoader();
    const fragmentShaders = [
      trippyShader,
      shapeShader,
      gooeyShader,
      waveShader,
      revealShader,
    ].map(compileFragmentShader);
    let loadedTextures: THREE.Texture[] = [];

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const textureUrls = [
      `${BASE_PATH}/gooey-hover/shape.jpg`,
      ...galleryItems.flatMap((item) => [item.base, item.hover]),
    ];

    void Promise.allSettled(textureUrls.map((url) => loadTexture(textureLoader, url))).then(
      (results) => {
        loadedTextures = results.flatMap((result) =>
          result.status === "fulfilled" ? [result.value] : [],
        );

        if (isDisposed) {
          loadedTextures.forEach((texture) => texture.dispose());
          return;
        }

        const failures = results.flatMap((result, index) =>
          result.status === "rejected"
            ? [{ url: textureUrls[index], error: result.reason }]
            : [],
        );
        if (failures.length > 0) {
          console.error("Some gooey hover gallery textures could not be loaded.", failures);
        }

        const shapeTexture = results[0]?.status === "fulfilled" ? results[0].value : null;
        if (!shapeTexture) return;

        results.forEach((result, index) => {
          if (result.status === "fulfilled" && index > 0) {
            result.value.colorSpace = THREE.SRGBColorSpace;
          }
        });

        galleryItems.forEach((item, index) => {
          const baseResult = results[index * 2 + 1];
          const hoverResult = results[index * 2 + 2];
          const image = galleryTrack.querySelector<HTMLImageElement>(
            `[data-gallery-image="${item.slug}"]`,
          );
          if (
            baseResult?.status !== "fulfilled" ||
            hoverResult?.status !== "fulfilled" ||
            !image
          ) {
            return;
          }

          const baseTexture = baseResult.value;
          const hoverTexture = hoverResult.value;
          const uniforms: GalleryUniforms = {
            u_alpha: { value: 1 },
            u_map: { value: baseTexture },
            u_ratio: {
              value: getCoverRatio(
                new THREE.Vector2(image.clientWidth, image.clientHeight),
                getTextureImageSize(baseTexture),
              ),
            },
            u_hovermap: { value: hoverTexture },
            u_hoverratio: {
              value: getCoverRatio(
                new THREE.Vector2(image.clientWidth, image.clientHeight),
                getTextureImageSize(hoverTexture),
              ),
            },
            u_shape: { value: shapeTexture },
            u_mouse: { value: mouse },
            u_progressHover: { value: 0 },
            u_progressClick: { value: 0 },
            u_time: { value: 0 },
            u_res: { value: new THREE.Vector2(width, height) },
          };
          const material = new THREE.ShaderMaterial({
            uniforms,
            vertexShader,
            fragmentShader: fragmentShaders[index],
            transparent: true,
            defines: {
              PI: Math.PI,
              PR: pixelRatio.toFixed(1),
            },
          });
          const geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
          const mesh = new THREE.Mesh(geometry, material);
          const tile: GalleryTile = {
            image,
            mesh,
            uniforms,
            size: new THREE.Vector2(image.clientWidth, image.clientHeight),
            originalPosition: new THREE.Vector3(),
            originalScale: new THREE.Vector2(),
            originalHoverRatio: uniforms.u_hoverratio.value.clone(),
            isHovering: false,
          };

          mesh.scale.set(tile.size.x, tile.size.y, 1);
          scene.add(mesh);
          tilesRef.current[index] = tile;
          image.classList.add("is-webgl-ready");

          if (activeIndexRef.current === index) {
            openDetails(index);
          }
        });
        startRenderLoop();
      },
    );

    function resize() {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const nextPixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(nextPixelRatio);
      renderer.setSize(nextWidth, nextHeight);
      camera.aspect = nextWidth / nextHeight;
      camera.fov =
        (180 * (2 * Math.atan(nextHeight / 2 / perspective))) / Math.PI;
      camera.updateProjectionMatrix();

      tilesRef.current.forEach((tile) => {
        tile.uniforms.u_res.value.set(nextWidth, nextHeight);
      });
      syncScrollPosition();
      startRenderLoop();
    }

    function syncScrollPosition() {
      const sectionRect = gallerySection.getBoundingClientRect();
      const stickyHeight = gallerySticky.offsetHeight || window.innerHeight;
      const scrollableDistance = Math.max(gallerySection.offsetHeight - stickyHeight, 1);
      const progress = Math.min(1, Math.max(0, -sectionRect.top / scrollableDistance));
      const maxHorizontalShift = Math.max(galleryList.scrollWidth - galleryTrack.clientWidth, 0);

      galleryList.style.transform = `translate3d(${-progress * maxHorizontalShift}px, 0, 0)`;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${0.05 + progress * 0.95})`;
      }
      if (titleRef.current) {
        const maxTitleShift = Math.min(24, Math.max(window.innerWidth * 0.05 - 8, 0));
        titleRef.current.style.transform = `translate3d(${-progress * maxTitleShift}px, 0, 0)`;
      }
    }

    function onHorizontalWheel(event: WheelEvent) {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 1) {
        return;
      }

      const activeLenis = lenisRef.current;
      if (!activeLenis || activeTileRef.current) return;

      const sectionRect = gallerySection.getBoundingClientRect();
      const stickyHeight = gallerySticky.offsetHeight || window.innerHeight;
      const scrollableDistance = Math.max(gallerySection.offsetHeight - stickyHeight, 1);
      if (sectionRect.top > 0 || sectionRect.top < -scrollableDistance) return;

      event.preventDefault();
      activeLenis.scrollTo(activeLenis.targetScroll + event.deltaX * 1.15, {
        lerp: 0.14,
      });
    }

    let isPointerDragging = false;
    let dragStartX = 0;
    let dragStartScrollY = 0;
    let hasDragged = false;

    function onTrackPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse" || event.button !== 0 || activeTileRef.current) return;
      isPointerDragging = true;
      hasDragged = false;
      suppressNextClickRef.current = false;
      dragStartX = event.clientX;
      dragStartScrollY = lenisRef.current?.targetScroll ?? window.scrollY;
    }

    function onWindowPointerMove(event: PointerEvent) {
      if (!isPointerDragging) return;
      const deltaX = event.clientX - dragStartX;
      if (!hasDragged && Math.abs(deltaX) > 6) {
        hasDragged = true;
        suppressNextClickRef.current = true;
        galleryTrack.classList.add("is-dragging");
      }
      if (hasDragged) {
        const target = dragStartScrollY - deltaX;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { lerp: 0.2 });
        } else {
          window.scrollTo({ top: target, behavior: "auto" });
        }
      }
    }

    function onWindowPointerUp() {
      if (!isPointerDragging) return;
      isPointerDragging = false;
      galleryTrack.classList.remove("is-dragging");
      if (hasDragged) {
        window.setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 0);
      }
    }

    function onPointerMove(event: PointerEvent) {
      mouse.set(event.clientX, event.clientY);
    }

    function stopRenderLoopIfIdle() {
      if (
        isScrolling ||
        activeTileRef.current ||
        tilesRef.current.some((tile) => tile.isHovering)
      ) {
        return;
      }

      isAnimationLoopRunning = false;
      renderer.setAnimationLoop(null);
    }

    function startRenderLoop() {
      if (isDisposed || (!isInView && !activeTileRef.current)) return;
      if (!isAnimationLoopRunning) {
        timer.reset();
        isAnimationLoopRunning = true;
      }
      renderer.setAnimationLoop(animate);
    }

    function scheduleScrollRender() {
      isScrolling = true;
      startRenderLoop();
      window.clearTimeout(scrollStopTimer);
      scrollStopTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 100);
    }

    function onPageScroll() {
      syncScrollPosition();
      scheduleScrollRender();
    }

    function animate() {
      syncScrollPosition();
      timer.update();
      const delta = timer.getDelta();

      tilesRef.current.forEach((tile) => {
        if (tile !== activeTileRef.current) {
          const bounds = tile.image.getBoundingClientRect();
          if (
            bounds.right <= 0 ||
            bounds.left >= window.innerWidth ||
            bounds.bottom <= 0 ||
            bounds.top >= window.innerHeight
          ) {
            tile.mesh.visible = false;
            return;
          }

          tile.mesh.visible = true;
          tile.uniforms.u_mouse.value.copy(mouse);
          tile.size.set(bounds.width, bounds.height);
          tile.uniforms.u_ratio.value.copy(
            getCoverRatio(tile.size, getTextureImageSize(tile.uniforms.u_map.value)),
          );
          tile.uniforms.u_hoverratio.value.copy(
            getCoverRatio(tile.size, getTextureImageSize(tile.uniforms.u_hovermap.value)),
          );
          tile.mesh.position.set(
            bounds.left - window.innerWidth / 2 + bounds.width / 2,
            -bounds.top + window.innerHeight / 2 - bounds.height / 2,
            0,
          );
          tile.mesh.scale.set(bounds.width, bounds.height, 1);
        } else {
          tile.uniforms.u_mouse.value.copy(mouse);
        }

        if (
          !prefersReducedMotion &&
          (tile.isHovering || tile === activeTileRef.current)
        ) {
          tile.uniforms.u_time.value += delta;
        }
      });

      const activeTile = activeTileRef.current;
      if (!activeTile) {
        const bounds = galleryTrack.getBoundingClientRect();
        const left = Math.max(0, bounds.left);
        const top = Math.max(0, bounds.top);
        const right = Math.min(window.innerWidth, bounds.right);
        const bottom = Math.min(window.innerHeight, bounds.bottom);
        const scissorWidth = Math.max(0, right - left);
        const scissorHeight = Math.max(0, bottom - top);

        renderer.setScissorTest(false);
        renderer.clear();
        if (scissorWidth > 0 && scissorHeight > 0) {
          renderer.setScissor(left, window.innerHeight - bottom, scissorWidth, scissorHeight);
          renderer.setScissorTest(true);
          renderer.render(scene, camera);
          renderer.setScissorTest(false);
        }
        stopRenderLoopIfIdle();
        return;
      }

      renderer.setScissorTest(false);
      renderer.clear();
      renderer.render(scene, camera);
      stopRenderLoopIfIdle();
    }

    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      if (isInView || activeTileRef.current) {
        startRenderLoop();
      } else {
        isAnimationLoopRunning = false;
        renderer.setAnimationLoop(null);
      }
    });
    observer.observe(section);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(gallerySection);
    resizeObserver.observe(galleryList);
    gallerySection.addEventListener("wheel", onHorizontalWheel, { passive: false });
    galleryTrack.addEventListener("pointerdown", onTrackPointerDown);
    window.addEventListener("scroll", onPageScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    startRenderLoopRef.current = startRenderLoop;
    syncScrollRef.current = syncScrollPosition;
    scheduleScrollRenderRef.current = scheduleScrollRender;
    syncScrollPosition();

    return () => {
      isDisposed = true;
      observer.disconnect();
      resizeObserver.disconnect();
      gallerySection.removeEventListener("wheel", onHorizontalWheel);
      galleryTrack.removeEventListener("pointerdown", onTrackPointerDown);
      window.removeEventListener("scroll", onPageScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
      galleryTrack.classList.remove("is-dragging");
      window.clearTimeout(scrollStopTimer);
      startRenderLoopRef.current = () => {};
      syncScrollRef.current = () => {};
      scheduleScrollRenderRef.current = () => {};
      isAnimationLoopRunning = false;
      renderer.setAnimationLoop(null);
      timer.dispose();
      tilesRef.current.forEach((tile) => {
        gsap.killTweensOf(tile.uniforms.u_alpha);
        gsap.killTweensOf(tile.uniforms.u_progressHover);
        gsap.killTweensOf(tile.uniforms.u_progressClick);
        gsap.killTweensOf(tile.uniforms.u_hoverratio.value);
        gsap.killTweensOf(tile.mesh.position);
        gsap.killTweensOf(tile.mesh.scale);
        tile.mesh.removeFromParent();
        tile.mesh.geometry.dispose();
        tile.mesh.material.dispose();
      });
      tilesRef.current = [];
      loadedTextures.forEach((texture) => texture.dispose());
      renderer.dispose();
      if (previousBodyOverflowRef.current !== null) {
        document.body.style.overflow = previousBodyOverflowRef.current;
        previousBodyOverflowRef.current = null;
      }
    };
  }, [openDetails]);

  useEffect(() => {
    if (openIndex !== null) {
      lenis?.stop();
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          closeDetails();
        } else if (event.key === "Tab") {
          event.preventDefault();
          closeButtonRef.current?.focus();
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        lenis?.start();
      };
    }

    if (returnFocusRef.current?.isConnected) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [closeDetails, openIndex, lenis]);

  useLayoutEffect(() => {
    if (openIndex !== null) {
      closeButtonRef.current?.focus();
    }
  }, [openIndex]);

  function activateTileHover(index: number, scrollIntoFocus = false) {
    if (activeIndexRef.current !== null) return;

    if (scrollIntoFocus && sectionRef.current && stickyRef.current) {
      const sectionTop = window.scrollY + sectionRef.current.getBoundingClientRect().top;
      const stickyHeight = stickyRef.current.offsetHeight || window.innerHeight;
      const scrollableDistance = Math.max(sectionRef.current.offsetHeight - stickyHeight, 0);
      const targetProgress = galleryItems.length > 1 ? index / (galleryItems.length - 1) : 0;
      const targetScroll = sectionTop + targetProgress * scrollableDistance;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScroll, { duration: 0.6 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }

    const tile = tilesRef.current[index];
    if (!tile) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tile.isHovering = !reduceMotion;
    startRenderLoopRef.current();
    gsap.to(tile.uniforms.u_progressHover, {
      value: 1,
      duration: reduceMotion ? 0 : animationDurations[index],
      ease: "power2.inOut",
    });
  }

  function onTilePointerEnter(index: number, event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    activateTileHover(index);
  }

  function onTilePointerLeave(index: number) {
    const tile = tilesRef.current[index];
    if (!tile || activeIndexRef.current !== null) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(tile.uniforms.u_progressHover, {
      value: 0,
      duration: reduceMotion ? 0 : animationDurations[index],
      ease: "power2.inOut",
      onComplete: () => {
        tile.isHovering = false;
      },
    });
  }

  const activeItem = openIndex === null ? null : galleryItems[openIndex];

  return (
    <section
      ref={sectionRef}
      className="gooey-gallery"
      data-open={activeItem !== null}
      aria-labelledby="gooey-gallery-title"
    >
      <div ref={stickyRef} className="gooey-gallery__sticky">
        <canvas
          ref={canvasRef}
          className="gooey-gallery__canvas"
          aria-hidden="true"
        />

        <h2 ref={titleRef} id="gooey-gallery-title" className="gooey-gallery__title">
          What problem are <span>we addressing?</span>
        </h2>

        <div
          ref={trackRef}
          className="gooey-gallery__track"
          role="region"
          aria-label="Decision Log problem gallery. Scroll to explore."
        >
          <ul ref={listRef} className="gooey-gallery__list">
            {galleryItems.map((item, index) => (
              <li className="gooey-gallery__item" key={item.slug}>
                <button
                  type="button"
                  className="gooey-gallery__tile"
                  aria-label={`See more about ${item.title}`}
                  onPointerEnter={(event) => onTilePointerEnter(index, event)}
                  onPointerLeave={() => onTilePointerLeave(index)}
                  onFocus={() => activateTileHover(index, true)}
                  onBlur={() => onTilePointerLeave(index)}
                  onClick={() => {
                    if (suppressNextClickRef.current) return;
                    openDetails(index);
                  }}
                >
                  <figure className="gooey-gallery__figure">
                    <img
                      data-gallery-image={item.slug}
                      className="gooey-gallery__image"
                      src={item.base}
                      alt=""
                    />
                  </figure>
                  <span className="gooey-gallery__caption">
                    <span className="gooey-gallery__caption-title">
                      {item.firstLine}
                      <span>{item.secondLine}</span>
                    </span>
                    <span className="gooey-gallery__cta">See more</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="gooey-gallery__progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>

      <div
        className={`gooey-gallery__backdrop${activeItem ? " is-visible" : ""}`}
        aria-hidden="true"
      />

      <aside
        className={`gooey-gallery__detail${activeItem ? " is-visible" : ""}`}
        data-lenis-prevent
        role="dialog"
        aria-modal={activeItem !== null}
        aria-hidden={activeItem === null}
        aria-labelledby="gooey-gallery-detail-title"
      >
        <button
          key={activeItem ? `open-${openIndex}` : "closed"}
          ref={closeButtonRef}
          autoFocus={activeItem !== null}
          type="button"
          className="gooey-gallery__close"
          onClick={closeDetails}
          aria-label="Close decision details"
          tabIndex={activeItem ? 0 : -1}
        >
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle className="gooey-gallery__close-ring" cx="24" cy="24" r="21" />
            <path d="M17 17l14 14M31 17 17 31" />
          </svg>
        </button>
        <div className="gooey-gallery__detail-content">
          <h3 id="gooey-gallery-detail-title">
            {activeItem?.title ?? ""}
          </h3>
          {activeItem?.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </aside>
    </section>
  );
}
