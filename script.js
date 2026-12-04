
import * as THREE from 'three';

import {
    OrbitControls
} from 'three/addons/controls/OrbitControls.js';


// SCENE
const mount = document.querySelector('#scene');
const loading = document.querySelector('#loading');

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x071020, 0.025);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    42,
    innerWidth / innerHeight,
    0.1,
    100
);

camera.position.set(7.8, 5.1, 11.8);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

mount.appendChild(renderer.domElement);

// CAMERA CONTROL
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.045;
controls.enablePan = false;

controls.minDistance = 7;
controls.maxDistance = 19;
controls.maxPolarAngle = Math.PI * 0.49;

controls.target.set(0, 2.45, 0);

// LIGHTING
scene.add(
    new THREE.HemisphereLight(
        0xb7d4ff,
        0x182313,
        1.55
    )
);

const key = new THREE.DirectionalLight(0xffe2ae, 3.1);

key.position.set(-4, 9, 6);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);

scene.add(key);

const blueFill = new THREE.PointLight(0x5c9dff, 35, 16);

blueFill.position.set(4, 4, 4);
scene.add(blueFill);

const warm = new THREE.PointLight(0xffc65c, 45, 12);

warm.position.set(-3, 3, -3);
scene.add(warm);

// CHRISTMAS TREE
const tree = new THREE.Group();

scene.add(tree);

const greenMaterials = [
    new THREE.MeshStandardMaterial({
        color: 0x0d542e,
        roughness: 0.82,
        metalness: 0.04
    }),

    new THREE.MeshStandardMaterial({
        color: 0x11683a,
        roughness: 0.78,
        metalness: 0.03
    }),

    new THREE.MeshStandardMaterial({
        color: 0x0b4729,
        roughness: 0.85,
        metalness: 0.02
    })
];

// TREE LAYERS
for (let i = 0; i < 6; i++) {

    const radius = 2.05 - i * 0.265;
    const height = 1.75;

    const geo = new THREE.ConeGeometry(
        radius,
        height,
        12,
        1
    );

    const mesh = new THREE.Mesh(
        geo,
        greenMaterials[i % 3]
    );

    mesh.position.y = 0.95 + i * 0.78;

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    tree.add(mesh);
}

// TREE TRUNK
const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.38, 1.15, 10),
    new THREE.MeshStandardMaterial({
        color: 0x68401f,
        roughness: 1
    })
);

trunk.position.y = 0.25;
trunk.castShadow = true;

tree.add(trunk);

// CHRISTMAS LIGHTS
const bulbColors = [
    0xff334f,
    0xffd45c,
    0x54c8ff,
    0xfff1d0,
    0xb77aff
];

const bulbs = [];
const spiralPoints = [];

const turns = 5.5;
const count = 430;

for (let i = 0; i < count; i++) {

    const t = i / (count - 1);

    const y = 0.35 + t * 5.05;
    const r = 1.95 * (1 - t) + 0.12;

    const a = t * Math.PI * 2 * turns;

    spiralPoints.push(
        new THREE.Vector3(
            Math.cos(a) * r,
            y,
            Math.sin(a) * r
        )
    );

    if (i % 5 === 0) {

        const color = bulbColors[
            Math.floor(Math.random() * bulbColors.length)
        ];

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.052, 10, 10),
            new THREE.MeshStandardMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 2.4,
                roughness: 0.25
            })
        );

        bulb.position.copy(spiralPoints[i]);

        tree.add(bulb);

        bulbs.push({
            mesh: bulb,
            phase: Math.random() * Math.PI * 2,
            base: color
        });
    }
}

// GOLDEN LIGHT WIRE
const wire = new THREE.Mesh(
    new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(spiralPoints),
        500,
        0.018,
        5,
        false
    ),

    new THREE.MeshStandardMaterial({
        color: 0xd4a84e,
        metalness: 0.8,
        roughness: 0.3
    })
);

tree.add(wire);

// TOP STAR
const starGroup = new THREE.Group();

starGroup.position.y = 6.05;

tree.add(starGroup);

const starShape = new THREE.Shape();

for (let i = 0; i < 10; i++) {

    const a = Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 === 0 ? 0.48 : 0.21;

    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;

    if (i === 0) {
        starShape.moveTo(x, y);
    } else {
        starShape.lineTo(x, y);
    }
}

starShape.closePath();

const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.035,
        bevelThickness: 0.035
    }),

    new THREE.MeshStandardMaterial({
        color: 0xffd66e,
        emissive: 0xffb52e,
        emissiveIntensity: 2.8,
        metalness: 0.5,
        roughness: 0.25
    })
);

starGroup.add(star);

const starLight = new THREE.PointLight(
    0xffd16b,
    18,
    7
);

starLight.position.set(0, 6.1, 0);

tree.add(starLight);

// CHRISTMAS ORNAMENTS
for (let i = 0; i < 34; i++) {

    const t = 0.12 + Math.random() * 0.78;

    const y = 0.55 + t * 5.0;
    const r = 1.92 * (1 - t) + 0.12;

    const a = Math.random() * Math.PI * 2;

    const color = bulbColors[i % bulbColors.length];

    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.105 + Math.random() * 0.055,
            16,
            16
        ),

        new THREE.MeshStandardMaterial({
            color: color,
            metalness: 0.65,
            roughness: 0.2,
            emissive: color,
            emissiveIntensity: 0.22
        })
    );

    ornament.position.set(
        Math.cos(a) * r,
        y,
        Math.sin(a) * r
    );

    ornament.castShadow = true;

    tree.add(ornament);
}

// CHRISTMAS GIFTS
const giftColors = [
    0x9d1835,
    0x173f76,
    0xc49a3d,
    0x286044
];

for (let i = 0; i < 5; i++) {

    const size = 0.72 + Math.random() * 0.32;

    const angle = i * Math.PI * 2 / 5;
    const radius = 1.5 + Math.random() * 0.35;

    const g = new THREE.Group();

    g.position.set(
        Math.cos(angle) * radius,
        0.05,
        Math.sin(angle) * radius
    );

    const box = new THREE.Mesh(
        new THREE.BoxGeometry(
            size,
            size * 0.78,
            size
        ),

        new THREE.MeshStandardMaterial({
            color: giftColors[i % 4],
            roughness: 0.42,
            metalness: 0.12
        })
    );

    box.position.y = size * 0.39;
    box.castShadow = true;
    box.receiveShadow = true;

    g.add(box);

    const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0xe9cf83,
        metalness: 0.7,
        roughness: 0.25
    });

    const ribbon1 = new THREE.Mesh(
        new THREE.BoxGeometry(
            size * 0.13,
            size * 0.8,
            size * 1.015
        ),
        ribbonMat
    );

    ribbon1.position.y = size * 0.39;
    g.add(ribbon1);

    const ribbon2 = new THREE.Mesh(
        new THREE.BoxGeometry(
            size * 1.015,
            size * 0.8,
            size * 0.13
        ),
        ribbonMat
    );

    ribbon2.position.y = size * 0.39;
    g.add(ribbon2);

    const bow1 = new THREE.Mesh(
        new THREE.TorusGeometry(size * 0.16, 0.035, 8, 20),
        ribbonMat
    );

    bow1.position.set(-size * 0.12, size * 0.85, 0);
    bow1.rotation.y = 0.5;

    g.add(bow1);

    const bow2 = bow1.clone();

    bow2.position.x = size * 0.12;
    bow2.rotation.y = -0.5;

    g.add(bow2);

    tree.add(g);
}

// FUTURISTIC PLATFORM
const platform = new THREE.Group();

scene.add(platform);

function ring(radius, tube, color, y) {

    const m = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 10, 100),

        new THREE.MeshStandardMaterial({
            color: color,
            metalness: 0.8,
            roughness: 0.25,
            emissive: color,
            emissiveIntensity: 0.5
        })
    );

    m.rotation.x = Math.PI / 2;
    m.position.y = y;

    platform.add(m);

    return m;
}

// PLATFORM BASE
const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 2.85, 0.24, 64),

    new THREE.MeshStandardMaterial({
        color: 0x172337,
        metalness: 0.72,
        roughness: 0.3
    })
);

disc.position.y = -0.1;
disc.receiveShadow = true;

platform.add(disc);

ring(2.78, 0.035, 0xc69b4d, 0.035);
ring(2.35, 0.018, 0x5e9acb, 0.045);
ring(1.95, 0.012, 0xd6b56d, 0.04);

// PLATFORM LIGHT SEGMENTS
const segments = new THREE.Group();

platform.add(segments);

for (let i = 0; i < 36; i++) {

    const a = i * Math.PI * 2 / 36;

    const gem = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.035, 0.22),

        new THREE.MeshStandardMaterial({
            color: i % 3 === 0 ? 0xffd16b : 0x4b91c7,
            emissive: i % 3 === 0 ? 0x9b641b : 0x123b70,
            emissiveIntensity: 1
        })
    );

    gem.position.set(
        Math.cos(a) * 2.55,
        0.06,
        Math.sin(a) * 2.55
    );

    gem.rotation.y = -a;

    segments.add(gem);
}

// GROUND
const ground = new THREE.Mesh(
    new THREE.CircleGeometry(200, 64),

    new THREE.MeshStandardMaterial({
        color: 0x07101c,
        roughness: 1
    })
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.24;
ground.receiveShadow = true;

scene.add(ground);

// BACKGROUND STARS
const starPositions = [];

for (let i = 0; i < 900; i++) {

    const radius = 18 + Math.random() * 65;
    const a = Math.random() * Math.PI * 2;
    const y = Math.random() * 30 - 2;

    starPositions.push(
        Math.cos(a) * radius,
        y,
        Math.sin(a) * radius
    );
}

const starGeo = new THREE.BufferGeometry();

starGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starField = new THREE.Points(
    starGeo,

    new THREE.PointsMaterial({
        color: 0xb9cce8,
        size: 0.055,
        transparent: true,
        opacity: 0.8
    })
);

scene.add(starField);

// FALLING SNOW
const snowCount = 700;

const snowPositions = new Float32Array(snowCount * 3);
const snowSpeeds = [];

for (let i = 0; i < snowCount; i++) {

    snowPositions[i * 3] = (Math.random() - 0.5) * 22;
    snowPositions[i * 3 + 1] = Math.random() * 14;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 18;

    snowSpeeds.push(0.006 + Math.random() * 0.018);
}

const snowGeo = new THREE.BufferGeometry();

snowGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(snowPositions, 3)
);

const snow = new THREE.Points(
    snowGeo,

    new THREE.PointsMaterial({
        color: 0xe5efff,
        size: 0.045,
        transparent: true,
        opacity: 0.8
    })
);

scene.add(snow);

// BUTTON CONTROLS
let snowOn = true;
let spinOn = true;

document.querySelector('#toggleSnow').addEventListener('click', e => {

    snowOn = !snowOn;
    snow.visible = snowOn;

    e.currentTarget.textContent =
        `❄ Salju: ${snowOn ? 'ON' : 'OFF'}`;
});

document.querySelector('#toggleSpin').addEventListener('click', e => {

    spinOn = !spinOn;

    e.currentTarget.textContent =
        `⟳ Putaran: ${spinOn ? 'ON' : 'OFF'}`;
});

// ANIMATION
const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const t = clock.getElapsedTime();

    // Tree and platform rotation
    if (spinOn) {

        tree.rotation.y = t * 0.12;
        platform.rotation.y = -t * 0.08;
    }

    // Star animation
    starGroup.rotation.y = Math.sin(t * 0.8) * 0.18;

    star.scale.setScalar(
        1 + Math.sin(t * 2.5) * 0.045
    );

    // Christmas lights blinking
    bulbs.forEach((b, i) => {

        b.mesh.material.emissiveIntensity =
            1.3 + Math.abs(
                Math.sin(t * 2.8 + b.phase)
            ) * 2.4;
    });

    // Snow movement
    if (snowOn) {

        const p = snowGeo.attributes.position.array;

        for (let i = 0; i < snowCount; i++) {

            p[i * 3 + 1] -= snowSpeeds[i];

            p[i * 3] += 0.004 * Math.sin(t + i);

            if (p[i * 3 + 1] < -0.2) {

                p[i * 3 + 1] = 14;

                p[i * 3] = (Math.random() - 0.5) * 22;
            }
        }

        snowGeo.attributes.position.needsUpdate = true;
    }

    controls.update();

    renderer.render(scene, camera);
}

animate();

// HIDE LOADING SCREEN
loading.classList.add('done');

setTimeout(() => {
    loading.remove();
}, 650);

// RESPONSIVE WINDOW
addEventListener('resize', () => {

    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(innerWidth, innerHeight);
});


// CHRISTMAS TREE CLICK SURPRISE

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const canvas = renderer.domElement;

let pointerStart = null;

canvas.addEventListener('pointerdown', (event) => {
    pointerStart = {
        x: event.clientX,
        y: event.clientY
    };
});

canvas.addEventListener('pointerup', (event) => {

    if (!pointerStart) return;

    const moved = Math.hypot(
        event.clientX - pointerStart.x,
        event.clientY - pointerStart.y
    );

    pointerStart = null;

    // Jangan aktifkan popup ketika kamera sedang diputar
    if (moved > 6) return;

    const rect = canvas.getBoundingClientRect();

    mouse.x = (
        (event.clientX - rect.left) / rect.width
    ) * 2 - 1;

    mouse.y = -(
        (event.clientY - rect.top) / rect.height
    ) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObject(tree, true);

    if (hits.length > 0) {
        document
            .getElementById('lovePopup')
            .classList.add('show');
    }
});

// TOMBOL TUTUP
document.getElementById('closePopup')
    .addEventListener('click', () => {
        document
            .getElementById('lovePopup')
            .classList.remove('show');
    });


// ===================================
// VIONA CHRISTMAS TREE CLICK SURPRISE
// ===================================

// Buat area klik transparan yang menutupi pohon
const treeHitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(
        0.15, 2.3, 6.5, 32
    ),
    new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide
    })
);

treeHitbox.position.y = 3.0;
tree.add(treeHitbox);

// Raycaster
const clickRaycaster = new THREE.Raycaster();
const clickMouse = new THREE.Vector2();

let startX = 0;
let startY = 0;
let pointerDown = false;

const canvas = renderer.domElement;

// Catat posisi awal
canvas.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
    startY = event.clientY;
    pointerDown = true;
});

// Deteksi ketika klik dilepaskan
window.addEventListener('pointerup', (event) => {

    if (!pointerDown) return;

    pointerDown = false;

    const distance = Math.hypot(
        event.clientX - startX,
        event.clientY - startY
    );

    // Abaikan jika kamera sedang diputar
    if (distance > 8) return;

    const rect = canvas.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) return;

    clickMouse.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    clickMouse.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    clickRaycaster.setFromCamera(clickMouse, camera);

    const hits = clickRaycaster.intersectObject(
        treeHitbox,
        false
    );

    if (hits.length > 0) {
        document
            .getElementById('lovePopup')
            .classList.add('show');
    }
});

// Tombol tutup
document
    .getElementById('closePopup')
    .addEventListener('click', () => {
        document
            .getElementById('lovePopup')
            .classList.remove('show');
    });
