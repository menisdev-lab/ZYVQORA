/**
 * ============================================================
 * iHub — Hero 3D Scene Module
 * Three.js Interactive Rotating Apple Device Model
 * ============================================================
 *
 * Renders a stylized 3D iPhone model inside the hero section
 * with mouse-tracking rotation, ambient particles, and GSAP
 * entrance animation. Fully responsive and GPU-lightweight.
 *
 * ============================================================
 */

class IHubHero3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene     = null;
    this.camera    = null;
    this.renderer  = null;
    this.phone     = null;
    this.particles = null;
    this.mouse     = { x: 0, y: 0 };
    this.targetRot = { x: 0, y: 0 };
    this.isRunning = false;
    this.animationId = null;

    this._init();
  }

  // ========== INITIALIZATION ==========
  _init() {
    if (!this.container || typeof THREE === 'undefined') {
      console.warn('[iHub 3D] Container or THREE.js not found. Skipping 3D hero.');
      return;
    }

    this._createScene();
    this._createCamera();
    this._createRenderer();
    this._createLights();
    this._createPhoneModel();
    this._createParticles();
    this._bindEvents();
    this._startAnimation();
    this._playEntrance();
  }

  // ========== SCENE ==========
  _createScene() {
    this.scene = new THREE.Scene();
    // Fog for depth effect
    this.scene.fog = new THREE.FogExp2(0x111827, 0.015);
  }

  // ========== CAMERA ==========
  _createCamera() {
    const aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
    this.camera.position.set(0, 0, 6);
    this.camera.lookAt(0, 0, 0);
  }

  // ========== RENDERER ==========
  _createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x for performance
    this.renderer.setClearColor(0x000000, 0); // Transparent background
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);
  }

  // ========== LIGHTS ==========
  _createLights() {
    // Ambient light for base illumination
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambient);

    // Main key light (warm red tint matching brand)
    const keyLight = new THREE.DirectionalLight(0xff4444, 1.2);
    keyLight.position.set(5, 5, 5);
    keyLight.castShadow = true;
    this.scene.add(keyLight);

    // Fill light (cool blue)
    const fillLight = new THREE.DirectionalLight(0x4488ff, 0.6);
    fillLight.position.set(-5, 3, -5);
    this.scene.add(fillLight);

    // Rim light (crimson for brand accent)
    const rimLight = new THREE.PointLight(0x8B0000, 1.5, 20);
    rimLight.position.set(0, -3, 4);
    this.scene.add(rimLight);

    // Top accent light
    const topLight = new THREE.PointLight(0xFF0000, 0.8, 15);
    topLight.position.set(2, 6, 2);
    this.scene.add(topLight);
  }

  // ========== 3D iPHONE MODEL (Procedural) ==========
  _createPhoneModel() {
    this.phone = new THREE.Group();

    // ---- Phone Body (Rounded Box using extruded shape) ----
    const bodyGeometry = new THREE.BoxGeometry(1.6, 3.2, 0.18, 4, 4, 2);
    // Slightly round the edges by manipulating vertices
    const posAttr = bodyGeometry.attributes.position;
    const radius = 0.15;
    for (let i = 0; i < posAttr.count; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      let z = posAttr.getZ(i);

      // Round corners on XY plane
      const absX = Math.abs(x);
      const absY = Math.abs(y);
      const halfW = 0.8;
      const halfH = 1.6;

      if (absX > halfW - radius && absY > halfH - radius) {
        const cornerX = (halfW - radius) * Math.sign(x);
        const cornerY = (halfH - radius) * Math.sign(y);
        const dx = x - cornerX;
        const dy = y - cornerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0) {
          const scale = radius / dist;
          posAttr.setX(i, cornerX + dx * scale);
          posAttr.setY(i, cornerY + dy * scale);
        }
      }

      // Round edges on Z
      if (Math.abs(z) > 0.08) {
        const edgeFactor = 0.92;
        posAttr.setX(i, x * edgeFactor);
        posAttr.setY(i, y * edgeFactor);
      }
    }
    bodyGeometry.computeVertexNormals();

    // Phone body material (dark titanium look)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a2e,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      reflectivity: 1,
    });

    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    body.receiveShadow = true;
    this.phone.add(body);

    // ---- Screen (Front Face) ----
    const screenGeometry = new THREE.PlaneGeometry(1.42, 3.0);
    const screenMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0a0a0f,
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.0,
      emissive: 0x111133,
      emissiveIntensity: 0.15,
    });

    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.z = 0.095;
    this.phone.add(screen);

    // ---- Screen Content (Gradient display) ----
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Draw gradient screen content
    const gradient = ctx.createLinearGradient(0, 0, 512, 1024);
    gradient.addColorStop(0, '#8B0000');
    gradient.addColorStop(0.3, '#FF0000');
    gradient.addColorStop(0.6, '#4B5563');
    gradient.addColorStop(1, '#111827');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 1024);

    // Draw iHub logo text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 80px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('iHub', 256, 480);

    ctx.font = '28px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText('Apple Marketplace', 256, 540);

    // Draw time
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.fillStyle = 'white';
    ctx.fillText('9:41', 256, 200);

    // Draw status bar dots
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(200 + i * 28, 120, 4, 0, Math.PI * 2);
      ctx.fillStyle = i < 4 ? 'white' : 'rgba(255,255,255,0.3)';
      ctx.fill();
    }

    const screenTexture = new THREE.CanvasTexture(canvas);
    const displayGeometry = new THREE.PlaneGeometry(1.3, 2.8);
    const displayMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
      transparent: true,
    });

    const display = new THREE.Mesh(displayGeometry, displayMaterial);
    display.position.z = 0.096;
    this.phone.add(display);

    // ---- Dynamic Island (Notch) ----
    const islandGeometry = new THREE.BoxGeometry(0.5, 0.12, 0.02);
    // Round the island
    const islandPosAttr = islandGeometry.attributes.position;
    for (let i = 0; i < islandPosAttr.count; i++) {
      const x = islandPosAttr.getX(i);
      const y = islandPosAttr.getY(i);
      const absX = Math.abs(x);
      if (absX > 0.2) {
        const factor = 0.85;
        islandPosAttr.setY(i, y * factor);
      }
    }
    islandGeometry.computeVertexNormals();

    const islandMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x000000,
      metalness: 0.5,
      roughness: 0.1,
    });

    const island = new THREE.Mesh(islandGeometry, islandMaterial);
    island.position.set(0, 1.35, 0.1);
    this.phone.add(island);

    // ---- Camera Module (Back) ----
    const camModuleGeometry = new THREE.BoxGeometry(0.7, 0.7, 0.08);
    const camModuleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a2e,
      metalness: 0.9,
      roughness: 0.2,
    });
    const camModule = new THREE.Mesh(camModuleGeometry, camModuleMaterial);
    camModule.position.set(-0.35, 1.1, -0.12);
    this.phone.add(camModule);

    // Camera lenses
    const lensPositions = [
      { x: -0.15, y: 0.15 },
      { x: 0.15, y: 0.15 },
      { x: -0.15, y: -0.15 },
    ];

    lensPositions.forEach((pos) => {
      const lensGeom = new THREE.CylinderGeometry(0.1, 0.1, 0.04, 32);
      const lensMat = new THREE.MeshPhysicalMaterial({
        color: 0x0a0a1a,
        metalness: 0.3,
        roughness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0,
      });
      const lens = new THREE.Mesh(lensGeom, lensMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(-0.35 + pos.x, 1.1 + pos.y, -0.17);
      this.phone.add(lens);

      // Lens ring
      const ringGeom = new THREE.TorusGeometry(0.11, 0.012, 16, 32);
      const ringMat = new THREE.MeshPhysicalMaterial({
        color: 0x444444,
        metalness: 1,
        roughness: 0.1,
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.set(-0.35 + pos.x, 1.1 + pos.y, -0.16);
      this.phone.add(ring);
    });

    // ---- Side Buttons ----
    // Power button (right side)
    const powerBtnGeom = new THREE.BoxGeometry(0.02, 0.35, 0.06);
    const btnMat = new THREE.MeshPhysicalMaterial({
      color: 0x3a3a3e,
      metalness: 0.9,
      roughness: 0.2,
    });
    const powerBtn = new THREE.Mesh(powerBtnGeom, btnMat);
    powerBtn.position.set(0.81, 0.4, 0);
    this.phone.add(powerBtn);

    // Volume buttons (left side)
    const volUpGeom = new THREE.BoxGeometry(0.02, 0.25, 0.06);
    const volUp = new THREE.Mesh(volUpGeom, btnMat.clone());
    volUp.position.set(-0.81, 0.6, 0);
    this.phone.add(volUp);

    const volDownGeom = new THREE.BoxGeometry(0.02, 0.25, 0.06);
    const volDown = new THREE.Mesh(volDownGeom, btnMat.clone());
    volDown.position.set(-0.81, 0.2, 0);
    this.phone.add(volDown);

    // ---- Position & Add to Scene ----
    this.phone.position.set(1.5, 0, 0); // Offset to right side
    this.phone.rotation.set(0.1, -0.3, 0.05); // Slight initial tilt

    this.scene.add(this.phone);
  }

  // ========== FLOATING PARTICLES ==========
  _createParticles() {
    const particleCount = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const colorOptions = [
      new THREE.Color(0x8B0000), // Dark Red
      new THREE.Color(0xFF0000), // Crimson
      new THREE.Color(0x4B5563), // Slate
      new THREE.Color(0xffffff), // White
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3]     = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 3 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  // ========== EVENT BINDINGS ==========
  _bindEvents() {
    // Mouse / Touch tracking
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    }, { passive: true });

    // Responsive resize
    window.addEventListener('resize', () => this._onResize(), { passive: true });
  }

  // ========== RESIZE HANDLER ==========
  _onResize() {
    if (!this.container) return;
    const width  = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);

    // Adjust phone position for smaller screens
    if (width < 768) {
      this.phone.position.x = 0.8;
      this.phone.scale.setScalar(0.7);
    } else if (width < 1024) {
      this.phone.position.x = 1.2;
      this.phone.scale.setScalar(0.85);
    } else {
      this.phone.position.x = 1.5;
      this.phone.scale.setScalar(1);
    }
  }

  // ========== ANIMATION LOOP ==========
  _startAnimation() {
    this.isRunning = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!this.isRunning) return;
      this.animationId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // ---- Phone rotation (mouse-following + idle spin) ----
      if (this.phone) {
        // Smooth mouse-follow rotation
        this.targetRot.x = this.mouse.y * 0.3;
        this.targetRot.y = -this.mouse.x * 0.4;

        // Lerp towards target
        this.phone.rotation.x += (this.targetRot.x + 0.1 - this.phone.rotation.x) * 0.05;
        this.phone.rotation.y += (this.targetRot.y - 0.3 + Math.sin(elapsed * 0.3) * 0.15 - this.phone.rotation.y) * 0.05;

        // Gentle floating effect
        this.phone.position.y = Math.sin(elapsed * 0.8) * 0.15;
      }

      // ---- Particle rotation ----
      if (this.particles) {
        this.particles.rotation.y = elapsed * 0.02;
        this.particles.rotation.x = elapsed * 0.01;

        // Animate individual particles
        const positions = this.particles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] += Math.sin(elapsed + i) * 0.0005;
        }
        this.particles.geometry.attributes.position.needsUpdate = true;
      }

      // ---- Render ----
      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  // ========== GSAP ENTRANCE ANIMATION ==========
  _playEntrance() {
    if (typeof gsap === 'undefined') return;

    // Phone entrance
    if (this.phone) {
      gsap.from(this.phone.position, {
        z: -10,
        duration: 2,
        ease: 'power3.out',
        delay: 0.3,
      });
      gsap.from(this.phone.rotation, {
        z: Math.PI,
        duration: 2,
        ease: 'power3.out',
        delay: 0.3,
      });
      gsap.from(this.phone.scale, {
        x: 0, y: 0, z: 0,
        duration: 1.8,
        ease: 'elastic.out(1, 0.5)',
        delay: 0.5,
      });
    }

    // Hero text animations
    const heroElements = [
      { selector: '#hero-badge', delay: 0.2 },
      { selector: '#hero-title', delay: 0.4 },
      { selector: '#hero-subtitle', delay: 0.6 },
      { selector: '#hero-cta', delay: 0.8 },
    ];

    heroElements.forEach(({ selector, delay }) => {
      const el = document.querySelector(selector);
      if (el) {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
          delay,
        });
      }
    });
  }

  // ========== CLEANUP ==========
  destroy() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.renderer) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

// ============================================================
// Initialize 3D Hero on DOM Ready
// ============================================================
function initHero3D() {
  const hero = new IHubHero3D('hero-3d-container');

  // Handle initial responsive sizing
  setTimeout(() => hero._onResize(), 100);

  return hero;
}

// Auto-init
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHero3D);
} else {
  initHero3D();
}

export { IHubHero3D };
export default initHero3D;
