// Animação de fundo do banner "Filosofia de Desenvolvimento" (segue o cursor)
(function initBannerCanvas() {
  const canvas = document.getElementById('bannerCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const parent = canvas.parentElement;
  let width = parent.clientWidth;
  let height = parent.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
  camera.position.z = 25;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particle geometries for Sakura Petals
  const particleCount = 140;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const scales = new Float32Array(particleCount);
  const rotSpeed = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    scales[i] = Math.random() * 0.8 + 0.3;
    rotSpeed[i] = (Math.random() - 0.5) * 0.02;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  // Glowing Sakura Particle Material
  const pMaterial = new THREE.PointsMaterial({
    color: 0xffb0cb,
    size: 0.7,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(geometry, pMaterial);
  scene.add(particleSystem);

  // Decorative floating wireframe Icosahedron (Cyber Core)
  const icoGeo = new THREE.IcosahedronGeometry(4.5, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x5bd6f1,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const icoMesh = new THREE.Mesh(icoGeo, icoMat);
  icoMesh.position.set(18, 0, -2);
  scene.add(icoMesh);

  // Subtle Cyan Secondary Core
  const ringGeo = new THREE.TorusGeometry(3.5, 0.06, 16, 50);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xff469d,
    transparent: true,
    opacity: 0.28
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.set(18, 0, -2);
  scene.add(ringMesh);

  // Mouse Interaction
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  parent.addEventListener('mousemove', (e) => {
    const rect = parent.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / width - 0.5) * 2;
    mouseY = -((e.clientY - rect.top) / height - 0.5) * 2;
  });

  // Resize Handler
  function handleResize() {
    if (!parent) return;
    width = parent.clientWidth;
    height = parent.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  window.addEventListener('resize', handleResize);

  // Animation Loop
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Smooth camera parallax
    targetX += (mouseX * 4 - targetX) * 0.05;
    targetY += (mouseY * 2 - targetY) * 0.05;
    camera.position.x = targetX;
    camera.position.y = targetY;
    camera.lookAt(scene.position);

    // Rotate geometric HUD cores
    icoMesh.rotation.x = elapsedTime * 0.15;
    icoMesh.rotation.y = elapsedTime * 0.25;
    ringMesh.rotation.x = elapsedTime * -0.2;
    ringMesh.rotation.y = elapsedTime * 0.1;

    // Drift particles with wind physics
    const pos = particleSystem.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3 + 1] -= 0.04; // downward fall
      pos[i * 3] += Math.sin(elapsedTime + i) * 0.015; // horizontal oscillation

      // Reset if offscreen
      if (pos[i * 3 + 1] < -12) {
        pos[i * 3 + 1] = 12;
        pos[i * 3] = (Math.random() - 0.5) * 60;
      }
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animate();
})();
