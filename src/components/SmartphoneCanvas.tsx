import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { LayerPartId } from '../data/hardwareData';
import { buildProceduralSmartphone, BuiltPhone } from '../three/phoneBuilder';
import { createContactShadowTexture } from '../three/textures';

interface SmartphoneCanvasProps {
  explodePercent: number;
  selectedPartId: LayerPartId | null;
  autoRotate: boolean;
  xrayMode: boolean;
  cameraResetTrigger: number;
  focusPartTrigger: { partId: LayerPartId; seq: number } | null;
  onSelectPart: (partId: LayerPartId | null) => void;
}

const DEFAULT_CAM_POS = new THREE.Vector3(3.15, 0.85, 4.45);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

// Reusable scratch math objects (zero GC in render loop)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();
const _emissiveHighlight = new THREE.Color(0x1b75a8);

export function SmartphoneCanvas({
  explodePercent,
  selectedPartId,
  autoRotate,
  xrayMode,
  cameraResetTrigger,
  focusPartTrigger,
  onSelectPart,
}: SmartphoneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Live reactive refs read by the WebGL loop without remounting
  const explodeTargetRef = useRef(explodePercent / 100);
  const selectedPartRef = useRef<LayerPartId | null>(selectedPartId);
  const hoveredPartRef = useRef<LayerPartId | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const xrayRef = useRef(xrayMode);
  const onSelectPartRef = useRef(onSelectPart);

  const cameraAnimRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: DEFAULT_CAM_POS.clone(),
    target: DEFAULT_TARGET.clone(),
  });

  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyVisualStatesRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onSelectPartRef.current = onSelectPart;
  }, [onSelectPart]);

  useEffect(() => {
    explodeTargetRef.current = explodePercent / 100;
    requestRenderRef.current?.();
  }, [explodePercent]);

  useEffect(() => {
    selectedPartRef.current = selectedPartId;
    applyVisualStatesRef.current?.();
    requestRenderRef.current?.();
  }, [selectedPartId]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    requestRenderRef.current?.();
  }, [autoRotate]);

  useEffect(() => {
    xrayRef.current = xrayMode;
    applyVisualStatesRef.current?.();
    requestRenderRef.current?.();
  }, [xrayMode]);

  useEffect(() => {
    if (cameraResetTrigger > 0) {
      cameraAnimRef.current.pos.copy(DEFAULT_CAM_POS);
      cameraAnimRef.current.target.copy(DEFAULT_TARGET);
      cameraAnimRef.current.active = true;
      requestRenderRef.current?.();
    }
  }, [cameraResetTrigger]);

  useEffect(() => {
    if (!focusPartTrigger) return;
    const { partId } = focusPartTrigger;
    // Pick an ideal camera angle for inspecting the focused part
    if (partId === 'back-glass' || partId === 'camera-module') {
      cameraAnimRef.current.pos.set(2.4, 0.9, -4.2);
    } else if (partId === 'frame') {
      cameraAnimRef.current.pos.set(-3.6, 0.3, 2.8);
    } else {
      cameraAnimRef.current.pos.set(2.9, 0.75, 4.1);
    }
    cameraAnimRef.current.target.set(0, 0, 0);
    cameraAnimRef.current.active = true;
    requestRenderRef.current?.();
  }, [focusPartTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect software WebGL cleanly via renderer string
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x0b0e14, 1);

    const initW = Math.max(container.clientWidth, 300);
    const initH = Math.max(container.clientHeight, 300);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 60);
    camera.position.copy(DEFAULT_CAM_POS);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.4;
    controls.maxDistance = 10.5;
    controls.enablePan = false;
    controls.autoRotateSpeed = 1.35;
    controls.target.copy(DEFAULT_TARGET);

    // 3-Point Studio Lighting Rig + Softboxes
    const hemiLight = new THREE.HemisphereLight(0xbcd7ff, 0x10141d, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(4.5, 6.2, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.35);
    rimLight.position.set(-4.8, 3.2, -5.2);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxLeft = new THREE.RectAreaLight(0xe0f2fe, 2.2, 4, 6);
      softboxLeft.position.set(-4.2, 1.5, 2.8);
      softboxLeft.lookAt(0, 0, 0);
      scene.add(softboxLeft);
    }

    // Ground Contact Shadow & Subtle Studio Stage Disc
    const shadowTex = createContactShadowTexture();
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const shadowPlaneGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.35;
    scene.add(shadowPlane);

    // Subtle concentric studio floor ring for spatial grounding
    const ringGeo = new THREE.RingGeometry(2.05, 2.08, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const stageRing = new THREE.Mesh(ringGeo, ringMat);
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.y = -2.33;
    scene.add(stageRing);

    // Build Procedural 3D Smartphone
    const phone: BuiltPhone = buildProceduralSmartphone(
      renderer.capabilities.getMaxAnisotropy(),
      isSoftwareGl
    );
    // Slight architectural tilt so initial angle looks dynamic
    phone.root.rotation.y = -0.18;
    scene.add(phone.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Apply X-ray, Selection, and Hover states to materials & wireframes
    const applyVisualStates = () => {
      const selected = selectedPartRef.current;
      const hovered = hoveredPartRef.current;
      const isXray = xrayRef.current;

      phone.layerList.forEach((layer) => {
        const isSelected = layer.id === selected;
        const isHovered = layer.id === hovered;
        const isOuterShell =
          layer.id === 'back-glass' || layer.id === 'frame' || layer.id === 'front-display';

        layer.meshes.forEach((mesh) => {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          const origOpacity = mesh.userData.origOpacity as number;
          const origTransparent = mesh.userData.origTransparent as boolean;
          const origDepthWrite = mesh.userData.origDepthWrite as boolean;
          const origEmissive = mesh.userData.origEmissive as number;
          const origEmissiveIntensity = mesh.userData.origEmissiveIntensity as number;

          if (isXray && !isSelected) {
            mat.transparent = true;
            mat.opacity = isOuterShell ? Math.min(origOpacity, 0.18) : Math.min(origOpacity, 0.55);
            mat.depthWrite = false;
          } else {
            mat.transparent = origTransparent;
            mat.opacity = origOpacity;
            mat.depthWrite = origDepthWrite;
          }

          if (mat.emissive) {
            if (isSelected) {
              mat.emissive.copy(_emissiveHighlight);
              mat.emissiveIntensity = 0.42;
            } else if (isHovered) {
              mat.emissive.copy(_emissiveHighlight);
              mat.emissiveIntensity = 0.18;
            } else {
              mat.emissive.setHex(origEmissive);
              mat.emissiveIntensity = origEmissiveIntensity;
            }
          }
          mat.needsUpdate = true;
        });

        layer.wireframes.forEach((wf) => {
          const lineMat = wf.material as THREE.LineBasicMaterial;
          if (isSelected) {
            wf.visible = true;
            lineMat.color.setHex(0x38bdf8);
            lineMat.opacity = 0.85;
          } else if (isXray) {
            wf.visible = true;
            lineMat.color.setHex(0x7dd3fc);
            lineMat.opacity = 0.32;
          } else if (isHovered) {
            wf.visible = true;
            lineMat.color.setHex(0xbae6fd);
            lineMat.opacity = 0.4;
          } else {
            wf.visible = false;
            lineMat.opacity = 0;
          }
        });
      });
    };

    applyVisualStatesRef.current = applyVisualStates;
    applyVisualStates();

    // Render scheduling (on-demand + smooth damping + software WebGL pacing)
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = explodeTargetRef.current;
    let lastTime = performance.now();
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;

      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;

        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        // Smoothly damp exploded view positions
        const targetExplode = explodeTargetRef.current;
        const explodeDelta = Math.abs(targetExplode - currentExplode);
        if (explodeDelta > 0.0008) {
          currentExplode = isSoftwareGl
            ? targetExplode
            : THREE.MathUtils.damp(currentExplode, targetExplode, 7.5, dt);
          if (Math.abs(targetExplode - currentExplode) <= 0.0008) {
            currentExplode = targetExplode;
          }
        } else {
          currentExplode = targetExplode;
        }

        phone.layerList.forEach((layer) => {
          layer.group.position.z =
            layer.baseZ + (layer.explodeZ - layer.baseZ) * currentExplode;
        });

        // Smooth camera preset transitions
        let camMoving = false;
        if (cameraAnimRef.current.active) {
          _camGoal.copy(cameraAnimRef.current.pos);
          _targetGoal.copy(cameraAnimRef.current.target);
          if (isSoftwareGl) {
            camera.position.copy(_camGoal);
            controls.target.copy(_targetGoal);
            cameraAnimRef.current.active = false;
          } else {
            const k = 1 - Math.exp(-6.5 * dt);
            camera.position.lerp(_camGoal, k);
            controls.target.lerp(_targetGoal, k);
            if (
              camera.position.distanceTo(_camGoal) < 0.02 &&
              controls.target.distanceTo(_targetGoal) < 0.02
            ) {
              camera.position.copy(_camGoal);
              controls.target.copy(_targetGoal);
              cameraAnimRef.current.active = false;
            } else {
              camMoving = true;
            }
          }
        }

        // Auto-rotate (disabled on software WebGL)
        controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
        const controlsMoved = controls.update();

        renderer.render(scene, camera);

        const finishFrame = () => {
          renderBusy = false;
          const needsMore =
            renderDirty ||
            camMoving ||
            Math.abs(explodeTargetRef.current - currentExplode) > 0.0008 ||
            (!isSoftwareGl && autoRotateRef.current) ||
            (!isSoftwareGl && controlsMoved);
          if (needsMore && !disposed) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(finishFrame);
        } else {
          finishFrame();
        }
      });
    };

    requestRenderRef.current = requestRender;
    requestRender();

    // OrbitControls events
    const onControlStart = () => {
      cameraAnimRef.current.active = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // Raycasting for Click Selection & Hover
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let downX = 0;
    let downY = 0;
    let lastHoverTime = 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickPart = (clientX: number, clientY: number): LayerPartId | null => {
      updatePointer(clientX, clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(phone.root.children, true);
      for (const hit of hits) {
        const partId = hit.object.userData?.partId as LayerPartId | undefined;
        if (partId) return partId;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return; // Ignore orbit drags
      const hitPart = pickPart(e.clientX, e.clientY);
      onSelectPartRef.current(hitPart);
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;

      const hitPart = pickPart(e.clientX, e.clientY);
      if (hitPart !== hoveredPartRef.current) {
        hoveredPartRef.current = hitPart;
        renderer.domElement.style.cursor = hitPart ? 'pointer' : 'grab';
        applyVisualStates();
        requestRender();
      }
    };

    const onPointerLeave = () => {
      if (hoveredPartRef.current !== null) {
        hoveredPartRef.current = null;
        renderer.domElement.style.cursor = 'grab';
        applyVisualStates();
        requestRender();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      phone.dispose();
      shadowTex.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0B0E14] overflow-hidden select-none">
      <div ref={containerRef} className="w-full h-full" />
      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0E14] p-6 text-center">
          <p className="text-base font-medium text-slate-200">
            3D Viewport paused due to graphics context reset
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Refresh the page or select a part below to continue inspecting Vision One specs.
          </p>
        </div>
      )}
    </div>
  );
}
