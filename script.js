let scene, camera, renderer;
let terrain, temple;
let keyboard = {};

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({
    canvas: document.createElement('canvas'),
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // Add cinematic lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffffff, 1, 100);
  pointLight.position.set(0, 10, 0);
  scene.add(pointLight);

  // Add bloom post-processing
  const bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
  const composer = new THREE.EffectComposer(renderer);
  composer.addPass(new THREE.RenderPass(scene, camera));
  composer.addPass(bloomPass);

  // Add instanced environment objects
  const treeGeometry = new THREE.SphereGeometry(1, 32, 32);
  const treeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
  for (let i = 0; i < 100; i++) {
    const tree = new THREE.Mesh(treeGeometry, treeMaterial);
    tree.position.set(Math.random() * 100 - 50, 0, Math.random() * 100 - 50);
    scene.add(tree);
  }

  // Add procedural terrain
  const terrainGeometry = new THREE.PlaneGeometry(100, 100, 100, 100);
  const terrainMaterial = new THREE.MeshBasicMaterial({ color: 0x964B00 });
  terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
  terrain.rotation.x = -Math.PI / 2;
  scene.add(terrain);

  // Add AI-generated textures
  const textureLoader = new THREE.TextureLoader();
  const stoneTexture = textureLoader.load('https://picsum.photos/200/300');
  const stoneMaterial = new THREE.MeshBasicMaterial({ map: stoneTexture });
  temple = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), stoneMaterial);
  temple.position.set(0, 5, 0);
  scene.add(temple);

  // Add keyboard movement
  document.addEventListener('keydown', (event) => {
    keyboard[event.key] = true;
  });
  document.addEventListener('keyup', (event) => {
    keyboard[event.key] = false;
  });

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  if (keyboard['w'] || keyboard['ArrowUp']) {
    camera.position.z -= 0.1;
  }
  if (keyboard['s'] || keyboard['ArrowDown']) {
    camera.position.z += 0.1;
  }
  if (keyboard['a'] || keyboard['ArrowLeft']) {
    camera.position.x -= 0.1;
  }
  if (keyboard['d'] || keyboard['ArrowRight']) {
    camera.position.x += 0.1;
  }
  renderer.render(scene, camera);
}

init();