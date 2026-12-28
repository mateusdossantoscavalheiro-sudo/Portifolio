/* ================= PRAXIS ON-DEMAND 3D WEBGL DIGITAL TWIN (THREE.JS LAZY LOAD) ================= */
let praxisViewMode = "2d"; // "2d" | "3d"
let threeLoadPromise = null;
let p3d = null; // holds { renderer, scene, camera, rafId, robotBase, arm1, arm2, wristPart, beltPart, machineWindowMat, laserMat, orbitTheta, orbitPhi, orbitRadius, dragging, lastX, lastY }

function loadThreeJsLazy() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threeLoadPromise) return threeLoadPromise;

    threeLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://unpkg.com/three@0.160.0/build/three.min.js";
        script.async = true;
        script.onload = () => {
            if (window.THREE) resolve(window.THREE);
            else reject(new Error("Three.js missing after load"));
        };
        script.onerror = () => reject(new Error("Failed to load Three.js CDN"));
        document.head.appendChild(script);
    });
    return threeLoadPromise;
}

function setPraxisViewMode(mode) {
    if (mode !== "2d" && mode !== "3d") return;
    praxisViewMode = mode;
    playSfx("view3dToggle", mode);

    const btn2d = document.getElementById("praxis-view-2d");
    const btn3d = document.getElementById("praxis-view-3d");
    const wrap2d = document.getElementById("praxis-2d-wrap");
    const wrap3d = document.getElementById("praxis-3d-wrap");
    if (btn2d) btn2d.classList.toggle("active", mode === "2d");
    if (btn3d) btn3d.classList.toggle("active", mode === "3d");
    if (wrap2d) wrap2d.hidden = mode !== "2d";
    if (wrap3d) wrap3d.hidden = mode !== "3d";

    if (mode === "3d") {
        bootPraxis3D();
    } else {
        disposePraxis3D();
        drawPraxisCellFrame();
    }
}

function setPraxisCameraPreset(preset) {
    if (!p3d) return;
    playSfx("camPreset", preset);
    document.querySelectorAll(".praxis-cam-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-pcam") === preset);
    });
    if (preset === "orbit") {
        p3d.targetTheta = 0.65; p3d.targetPhi = 1.05; p3d.targetRadius = 9.5;
        p3d.lookAt.set(0.3, 0.9, 0);
    } else if (preset === "top") {
        p3d.targetTheta = 0.0; p3d.targetPhi = 0.28; p3d.targetRadius = 11.2;
        p3d.lookAt.set(0.2, 0.4, 0);
    } else if (preset === "cam4") {
        p3d.targetTheta = 1.38; p3d.targetPhi = 1.12; p3d.targetRadius = 5.4;
        p3d.lookAt.set(2.3, 0.9, 0);
    }
}

function disposePraxis3D() {
    if (!p3d) return;
    cancelAnimationFrame(p3d.rafId);
    try {
        p3d.renderer.dispose();
        if (p3d.renderer.domElement && p3d.renderer.domElement.parentNode) {
            p3d.renderer.domElement.parentNode.removeChild(p3d.renderer.domElement);
        }
    } catch (e) {}
    p3d = null;
}

async function bootPraxis3D() {
    const mount = document.getElementById("praxis-3d-mount");
    const status = document.getElementById("praxis-3d-status");
    if (!mount) return;
    if (p3d) return;

    if (status) {
        status.hidden = false;
        status.textContent = "INITIALIZING SINGLE-WEBGL ENGINE...";
    }

    let THREE;
    try {
        THREE = await loadThreeJsLazy();
    } catch (err) {
        if (status) status.textContent = "OFFLINE / CDN BLOQUEADO — Use o modo 2D Canvas.";
        return;
    }

    if (praxisViewMode !== "3d") return;
    if (status) status.hidden = true;

    const w = mount.clientWidth || 560;
    const h = mount.clientHeight || 220;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a10);
    scene.fog = new THREE.FogExp2(0x070a10, 0.045);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    // Studio Lighting (high-contrast industrial rim + key)
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.85);
    key.position.set(6, 10, 7);
    scene.add(key);
    const rim = new THREE.PointLight(0x22d3ee, 2.6, 22);
    rim.position.set(-5, 4.5, -3.5);
    scene.add(rim);
    const warmFill = new THREE.PointLight(0xf97316, 1.2, 16);
    warmFill.position.set(3, 3.5, 5);
    scene.add(warmFill);

    // Technical floor grid
    const grid = new THREE.GridHelper(18, 22, 0x334155, 0x162032);
    grid.position.y = 0;
    scene.add(grid);

    const metalDark = new THREE.MeshStandardMaterial({ color: 0x1e2532, metalness: 0.65, roughness: 0.35 });
    const metalSteel = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.22 });
    const robotOrange = new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.35, roughness: 0.42 });
    const partMat = new THREE.MeshStandardMaterial({ color: 0xc8ff00, metalness: 0.5, roughness: 0.28, emissive: 0x2a3b00, emissiveIntensity: 0.35 });

    // 1. CNC / Press Machine (left: x = -2.8)
    const machineGroup = new THREE.Group();
    machineGroup.position.set(-2.8, 0, 0);
    const mBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.2, 1.8), metalDark);
    mBody.position.y = 1.1;
    machineGroup.add(mBody);
    const machineWindowMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.25, transparent: true, opacity: 0.8 });
    const mWin = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.85, 0.08), machineWindowMat);
    mWin.position.set(0, 1.32, 0.91);
    machineGroup.add(mWin);
    const mCrown = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.2, 1.95), metalSteel);
    mCrown.position.y = 2.25;
    machineGroup.add(mCrown);
    scene.add(machineGroup);

    // 2. Articulated 6-Axis Orange Robot Arm (center-left: x = -0.5)
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.35, 20), metalDark);
    pedestal.position.set(-0.5, 0.175, 0);
    scene.add(pedestal);

    const robotBase = new THREE.Group();
    robotBase.position.set(-0.5, 0.35, 0);
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.45, 16), robotOrange);
    turret.position.y = 0.22;
    robotBase.add(turret);

    const arm1 = new THREE.Group();
    arm1.position.y = 0.45;
    const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 0.24), robotOrange);
    seg1.position.y = 0.675;
    arm1.add(seg1);
    const joint1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 14), metalDark);
    joint1.rotation.x = Math.PI / 2;
    arm1.add(joint1);

    const arm2 = new THREE.Group();
    arm2.position.y = 1.35;
    const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 0.18), robotOrange);
    seg2.position.y = 0.575;
    arm2.add(seg2);
    const joint2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.28, 14), metalDark);
    joint2.rotation.x = Math.PI / 2;
    arm2.add(joint2);

    const wristRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 10, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    wristRing.position.y = 1.16;
    wristRing.rotation.x = Math.PI / 2;
    arm2.add(wristRing);

    const wristPart = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.34), partMat.clone());
    wristPart.position.y = 1.32;
    wristPart.visible = false;
    arm2.add(wristPart);

    arm1.add(arm2);
    robotBase.add(arm1);
    scene.add(robotBase);

    // 3. Conveyor Belt (right: x = 0.8 to 4.4)
    const beltFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 1.05), metalDark);
    beltFrame.position.set(2.5, 0.8, 0);
    scene.add(beltFrame);
    [1.0, 4.0].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.9), metalSteel);
        leg.position.set(lx, 0.36, 0);
        scene.add(leg);
    });

    // Moving stamped workpiece on belt
    const beltPart = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.42), partMat.clone());
    beltPart.position.set(1.0, 1.02, 0);
    beltPart.visible = false;
    scene.add(beltPart);

    // 4. OpenCV Optical Laser Scanner Gantry (Cam 4 at x = 2.6)
    [-0.56, 0.56].forEach(gz => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.55, 0.1), metalSteel);
        post.position.set(2.6, 1.58, gz);
        scene.add(post);
    });
    const gantryTop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 1.28), metalDark);
    gantryTop.position.set(2.6, 2.38, 0);
    scene.add(gantryTop);

    const laserMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
    const laserCone = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 1.38), laserMat);
    laserCone.position.set(2.6, 1.62, 0);
    const laserSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.35), laserMat);
    laserSheet.rotation.y = Math.PI / 2;
    laserSheet.position.set(2.6, 1.62, 0);
    scene.add(laserCone);
    scene.add(laserSheet);

    p3d = {
        renderer, scene, camera, rafId: 0,
        robotBase, arm1, arm2, wristPart, beltPart, machineWindowMat, laserMat,
        theta: 0.65, phi: 1.05, radius: 9.5,
        targetTheta: 0.65, targetPhi: 1.05, targetRadius: 9.5,
        lookAt: new THREE.Vector3(0.3, 0.9, 0),
        dragging: false, lastX: 0, lastY: 0
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", e => {
        if (!p3d) return;
        p3d.dragging = true;
        p3d.lastX = e.clientX;
        p3d.lastY = e.clientY;
        dom.style.cursor = "grabbing";
    });
    window.addEventListener("pointermove", e => {
        if (!p3d || !p3d.dragging) return;
        const dx = e.clientX - p3d.lastX;
        const dy = e.clientY - p3d.lastY;
        p3d.lastX = e.clientX;
        p3d.lastY = e.clientY;
        p3d.targetTheta -= dx * 0.008;
        p3d.targetPhi = Math.max(0.24, Math.min(1.42, p3d.targetPhi - dy * 0.008));
    });
    window.addEventListener("pointerup", () => {
        if (!p3d) return;
        p3d.dragging = false;
        dom.style.cursor = "grab";
    });
    dom.addEventListener("wheel", e => {
        if (!p3d) return;
        e.preventDefault();
        p3d.targetRadius = Math.max(4.5, Math.min(15.0, p3d.targetRadius + e.deltaY * 0.006));
    }, { passive: false });

    let lastW = w;
    let lastH = h;
    const animate = now => {
        if (!p3d) return;
        p3d.rafId = requestAnimationFrame(animate);

        // Resize only when CSS container dimensions actually change (prevents HiDPI thrashing!)
        const cw = mount.clientWidth;
        const ch = mount.clientHeight;
        if (cw > 0 && ch > 0 && (cw !== lastW || ch !== lastH)) {
            lastW = cw;
            lastH = ch;
            camera.aspect = cw / ch;
            camera.updateProjectionMatrix();
            renderer.setSize(cw, ch);
        }

        // Smooth camera damping
        p3d.theta += (p3d.targetTheta - p3d.theta) * 0.1;
        p3d.phi += (p3d.targetPhi - p3d.phi) * 0.1;
        p3d.radius += (p3d.targetRadius - p3d.radius) * 0.1;
        camera.position.set(
            p3d.lookAt.x + p3d.radius * Math.sin(p3d.phi) * Math.sin(p3d.theta),
            p3d.lookAt.y + p3d.radius * Math.cos(p3d.phi),
            p3d.lookAt.z + p3d.radius * Math.sin(p3d.phi) * Math.cos(p3d.theta)
        );
        camera.lookAt(p3d.lookAt);

        // Sync directly with PRAXIS simulation state!
        let baseYaw = 0;
        let a1 = 0.45;
        let a2 = 0.95;
        let hold = false;

        if (praxisStep === "LOAD") {
            const p = Math.min(1, praxisPhaseT / 0.75);
            baseYaw = Math.PI * (0.2 + p * 0.8);
            a1 = 0.35 + p * 0.45;
            a2 = 0.9 + p * 0.25;
            hold = true;
        } else if (praxisStep === "PROCESS") {
            baseYaw = Math.PI * 0.9;
            a1 = 0.3 + Math.sin(now * 0.008) * 0.06;
            a2 = 0.85;
        } else if (praxisStep === "UNLOAD") {
            const p = Math.min(1, praxisPhaseT / 0.75);
            baseYaw = Math.PI * (1 - p);
            a1 = 0.75 - p * 0.18;
            a2 = 0.95;
            hold = true;
        } else if (praxisStep === "CONVEY") {
            baseYaw = 0.12 * Math.sin(now * 0.003);
            a1 = 0.45;
            a2 = 1.05;
        } else {
            baseYaw = Math.sin(now * 0.0007) * 0.18;
            a1 = 0.42 + Math.sin(now * 0.0012) * 0.05;
        }

        p3d.robotBase.rotation.y += (baseYaw - p3d.robotBase.rotation.y) * 0.14;
        p3d.arm1.rotation.z += (a1 - p3d.arm1.rotation.z) * 0.14;
        p3d.arm2.rotation.z += (a2 - p3d.arm2.rotation.z) * 0.14;
        p3d.wristPart.visible = hold;

        // CNC/Press window glow during machining
        const procGlow = praxisStep === "PROCESS" ? 0.9 + Math.sin(now * 0.025) * 0.35 : 0.22;
        p3d.machineWindowMat.emissiveIntensity = procGlow;

        // Sync workpiece along belt from 2D x(278..522) -> 3D x(0.9..4.2)
        p3d.beltPart.visible = praxisPartVisible;
        if (praxisPartVisible) {
            const t = Math.max(0, Math.min(1, (praxisPartX - 278) / (522 - 278)));
            p3d.beltPart.position.x = 0.9 + t * 3.3;
            p3d.beltPart.material.color.set(praxisPartCounted ? praxisSensorColor : cachedAccentColor);
            p3d.beltPart.material.emissive.set(praxisPartCounted ? praxisSensorColor : cachedAccentColor);
            p3d.beltPart.material.emissiveIntensity = praxisPartCounted ? 0.55 : 0.2;
        }

        // OpenCV laser flash on inspection
        if (praxisSensorFlash > 0.08) {
            p3d.laserMat.color.set(praxisSensorColor);
            p3d.laserMat.opacity = 0.35 + praxisSensorFlash * 0.5;
        } else {
            p3d.laserMat.color.set(0x22d3ee);
            p3d.laserMat.opacity = 0.22;
        }

        renderer.render(scene, camera);
    };
    p3d.rafId = requestAnimationFrame(animate);
}
