/* ==========================================================================
   Shiva Sai Enterprises — Three.js 3D Hero & Interactive Product Showcase
   ========================================================================== */

(function () {
  if (typeof THREE === "undefined") return;

  const PRODUCT_META = {
    foil: {
      id: "purewrap-foil-72m",
      name: "PureWrap Aluminium Foil (72-Metre Pack)",
      category: "Aluminium Foils",
      title: "PureWrap Aluminium Foil Roll",
      desc: "Metallic aluminium foil roll visualization inspired by PureWrap packaging (including the 72-metre foil pack example).",
    },
    printedSeal: {
      id: "printed-circular-seals",
      name: "Printed Circular Seals",
      category: "Printed Seals",
      title: "Printed Circular Seal",
      desc: "Precision-cut circular foil seal with custom concentric printed markings for clean brand presentation.",
    },
    plainSeal: {
      id: "plain-circular-seals",
      name: "Plain Circular Seals",
      category: "Plain Seals",
      title: "Plain Circular Seal & Release Liner",
      desc: "Unprinted metallic circular seal paired with a smooth release liner backing for reliable application.",
    },
    chocolateWrap: {
      id: "inner-chocolate-wraps",
      name: "Inner Chocolate Wraps",
      category: "Inner Chocolate Wraps",
      title: "Inner Chocolate Foil Wrap",
      desc: "Embossed metallic inner packaging wrap engineered to protect chocolate products cleanly.",
    },
  };

  function createPrintedSealTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, "#f2f5f9");
    grad.addColorStop(0.65, "#c5ccd6");
    grad.addColorStop(1, "#8e96a3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "#141821";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 192, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#11151d";
    ctx.font = "700 32px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SHIVA SAI", 256, 238);
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText("ENTERPRISES", 256, 272);
    ctx.font = "500 15px Inter, sans-serif";
    ctx.fillStyle = "#2b3240";
    ctx.fillText("PRINTED PACKAGING SEAL", 256, 308);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    return texture;
  }

  function createFoilBumpTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 8) {
      for (let x = 0; x < 256; x += 8) {
        const shade = ((x + y) / 8) % 2 === 0 ? 155 : 105;
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillRect(x, y, 7, 7);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  function buildFoilRollModel() {
    const group = new THREE.Group();

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xdde3ec,
      metalness: 0.92,
      roughness: 0.18,
    });

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x6e5a47,
      metalness: 0.08,
      roughness: 0.85,
    });

    // Main foil cylinder
    const outerRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 3.2, 64, 1, false), silverMat);
    outerRoll.rotation.z = Math.PI / 2;
    group.add(outerRoll);

    // Inner cardboard core protruding slightly
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 3.45, 40), coreMat);
    core.rotation.z = Math.PI / 2;
    group.add(core);

    // Unrolled foil sheet trailing from the roll
    const sheetGeo = new THREE.PlaneGeometry(3.18, 1.8, 24, 12);
    const pos = sheetGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(y * 2.2) * 0.1);
    }
    sheetGeo.computeVertexNormals();

    const sheetMat = new THREE.MeshStandardMaterial({
      color: 0xe6ecf5,
      metalness: 0.94,
      roughness: 0.16,
      side: THREE.DoubleSide,
    });
    const sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.position.set(0, -0.94, 0.9);
    sheet.rotation.x = -Math.PI / 2 + 0.1;
    group.add(sheet);

    group.rotation.set(0.28, -0.45, 0.08);
    return group;
  }

  function buildPrintedSealModel() {
    const group = new THREE.Group();
    const topTexture = createPrintedSealTexture();

    const sideMat = new THREE.MeshStandardMaterial({
      color: 0xc2c9d4,
      metalness: 0.9,
      roughness: 0.22,
    });
    const topMat = new THREE.MeshStandardMaterial({
      map: topTexture,
      metalness: 0.55,
      roughness: 0.28,
    });

    const seal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.55, 0.12, 64),
      [sideMat, topMat, sideMat]
    );
    seal.rotation.x = Math.PI / 2 - 0.32;
    group.add(seal);

    // Rim highlight ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.03, 16, 64),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.95, roughness: 0.12 })
    );
    ring.rotation.x = -0.32;
    group.add(ring);

    return group;
  }

  function buildPlainSealModel() {
    const group = new THREE.Group();

    const linerMat = new THREE.MeshStandardMaterial({
      color: 0x2b303b,
      metalness: 0.15,
      roughness: 0.72,
    });
    const liner = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 2.5), linerMat);
    liner.position.y = -0.25;
    group.add(liner);

    const plainSealMat = new THREE.MeshStandardMaterial({
      color: 0xe3e8f0,
      metalness: 0.95,
      roughness: 0.14,
    });

    const sealA = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.09, 64), plainSealMat);
    sealA.position.set(-0.35, -0.14, 0);
    group.add(sealA);

    // Second seal slightly lifted to illustrate release liner separation
    const sealB = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.09, 64), plainSealMat);
    sealB.position.set(0.55, 0.35, 0.15);
    sealB.rotation.z = -0.22;
    sealB.rotation.x = 0.16;
    group.add(sealB);

    group.rotation.set(0.35, -0.45, 0);
    return group;
  }

  function buildChocolateWrapModel() {
    const group = new THREE.Group();
    const bumpTex = createFoilBumpTexture();

    const foilWrapMat = new THREE.MeshStandardMaterial({
      color: 0xd8dfe8,
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: bumpTex,
      bumpScale: 0.035,
    });

    // Wrapped rectangular chocolate bar profile
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.42, 1.55), foilWrapMat);
    group.add(bar);

    // Folded side flaps
    const flapGeo = new THREE.BoxGeometry(0.14, 0.36, 1.48);
    const leftFlap = new THREE.Mesh(flapGeo, foilWrapMat);
    leftFlap.position.set(-1.43, 0, 0);
    group.add(leftFlap);

    const rightFlap = new THREE.Mesh(flapGeo, foilWrapMat);
    rightFlap.position.set(1.43, 0, 0);
    group.add(rightFlap);

    // Top folded seam
    const seam = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.05, 0.22), foilWrapMat);
    seam.position.set(0, 0.22, 0);
    group.add(seam);

    group.rotation.set(0.42, -0.5, 0.1);
    return group;
  }

  function addStudioLights(scene) {
    scene.add(new THREE.AmbientLight(0xd8e0ec, 0.75));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa9bddb, 1.4);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const underLight = new THREE.PointLight(0x8899bb, 0.9, 20);
    underLight.position.set(0, -4, 3);
    scene.add(underLight);
  }

  /* ------------------------------------------------------------------------
     Hero Background 3D Scene
     ------------------------------------------------------------------------ */
  function initHeroScene() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    addStudioLights(scene);

    const heroGroup = new THREE.Group();
    const foilRoll = buildFoilRollModel();
    foilRoll.scale.setScalar(1.05);
    foilRoll.position.set(1.65, 0.1, 0);
    heroGroup.add(foilRoll);

    // Floating metallic precision ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.022, 16, 100),
      new THREE.MeshStandardMaterial({ color: 0xcfd6e2, metalness: 0.95, roughness: 0.15 })
    );
    ring.position.set(1.65, 0.1, -0.3);
    ring.rotation.x = 1.15;
    ring.rotation.y = 0.35;
    heroGroup.add(ring);

    scene.add(heroGroup);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    });

    function resize() {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      foilRoll.position.x = w < 900 ? 0 : 1.65;
      ring.position.x = w < 900 ? 0 : 1.65;
    }

    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      foilRoll.rotation.y += 0.0045;
      foilRoll.position.y = 0.1 + Math.sin(t * 1.1) * 0.12;
      ring.rotation.z = t * 0.18;

      heroGroup.rotation.y += (mouseX - heroGroup.rotation.y) * 0.04;
      heroGroup.rotation.x += (mouseY - heroGroup.rotation.x) * 0.04;

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     Interactive 3D Product Showcase
     ------------------------------------------------------------------------ */
  function initShowcaseScene() {
    const canvas = document.getElementById("showcaseCanvas");
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    let targetZ = 5.4;
    camera.position.set(0, 0.4, targetZ);

    addStudioLights(scene);

    const builders = {
      foil: buildFoilRollModel,
      printedSeal: buildPrintedSealModel,
      plainSeal: buildPlainSealModel,
      chocolateWrap: buildChocolateWrapModel,
    };

    let currentKey = "foil";
    let currentMesh = builders.foil();
    scene.add(currentMesh);

    let autoRotate = true;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    function loadModel(key) {
      if (!builders[key]) return;
      currentKey = key;
      scene.remove(currentMesh);
      currentMesh = builders[key]();
      scene.add(currentMesh);

      const meta = PRODUCT_META[key];
      document.getElementById("showcaseCategory").textContent = meta.category;
      document.getElementById("showcaseTitle").textContent = meta.title;
      document.getElementById("showcaseDesc").textContent = meta.desc;
    }

    // Model selector buttons
    document.querySelectorAll(".model-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".model-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        loadModel(btn.dataset.model);
      });
    });

    // Add displayed 3D product to cart
    const addBtn = document.getElementById("showcaseAddToCart");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const meta = PRODUCT_META[currentKey];
        if (window.SSECart) {
          window.SSECart.addItem({
            id: meta.id,
            name: meta.name,
            category: meta.category,
            quantity: 1,
          });
        }
      });
    }

    // Pointer drag rotation
    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      currentMesh.rotation.y += dx * 0.01;
      currentMesh.rotation.x += dy * 0.01;
    });

    canvas.addEventListener("pointerup", () => {
      isDragging = false;
    });

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      targetZ = Math.min(8.5, Math.max(3.2, targetZ + e.deltaY * 0.004));
    }, { passive: false });

    // HUD buttons
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const autoRotateBtn = document.getElementById("autoRotateBtn");
    const resetViewBtn = document.getElementById("resetViewBtn");

    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { targetZ = Math.max(3.2, targetZ - 0.6); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { targetZ = Math.min(8.5, targetZ + 0.6); });
    if (autoRotateBtn) {
      autoRotateBtn.addEventListener("click", () => {
        autoRotate = !autoRotate;
        autoRotateBtn.classList.toggle("active", autoRotate);
      });
    }
    if (resetViewBtn) {
      resetViewBtn.addEventListener("click", () => {
        targetZ = 5.4;
        loadModel(currentKey);
      });
    }

    function resize() {
      const parent = canvas.parentElement;
      const w = parent.clientWidth || 600;
      const h = parent.clientHeight || 460;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener("resize", resize);

    function animate() {
      requestAnimationFrame(animate);
      if (autoRotate && !isDragging) {
        currentMesh.rotation.y += 0.007;
      }
      camera.position.z += (targetZ - camera.position.z) * 0.08;
      renderer.render(scene, camera);
    }
    animate();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroScene();
    initShowcaseScene();
  });
})();
