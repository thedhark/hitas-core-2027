import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three-stdlib';
import { RenderPass } from 'three-stdlib';
import { UnrealBloomPass } from 'three-stdlib';

const TriangleBrowserLayout = () => {
    const mountRef = useRef(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let scene, camera, renderer, clock;
        let composer, bloomPass;
        let shardMesh, shardGeo, shardMat;
        let dustMesh, dustUniforms;
        let uniforms;
        let isSequencing = false;
        let animationFrameId;
        const container = mountRef.current;

        // Constants
        const isMobile = window.innerWidth < 768;
        const CONFIG = {
            shardCount: isMobile ? 25000 : 60000,
            shardSize: isMobile ? 6.5 : 3.8,
            dustCount: isMobile ? 1000 : 4000
        };

        const STATE = {
            text: "",
            subText: "",
            progress: 0
        };

        // Initialize
        const init = () => {
            const width = container.clientWidth || 100;
            const height = container.clientHeight || 100;

            // Scene Setup
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x000000);
            scene.fog = new THREE.FogExp2(0x000000, 0.0008);

            camera = new THREE.PerspectiveCamera(45, width / height, 10, 5000);
            // Camera distance - closer for smaller containers
            const baseZ = 420; // Zoomed out 20%
            camera.position.set(0, 0, baseZ);

            renderer = new THREE.WebGLRenderer({
                antialias: false,
                powerPreference: "high-performance",
                precision: isMobile ? "mediump" : "highp"
            });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
            container.appendChild(renderer.domElement);

            // Post Processing
            const renderScene = new RenderPass(scene, camera);
            bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 1.5, 0.4, 0.85);
            bloomPass.threshold = 0.2;
            bloomPass.strength = 1.5;
            bloomPass.radius = 0.4;

            composer = new EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);

            clock = new THREE.Clock();

            // Lights
            const ambient = new THREE.AmbientLight(0xffffff, 0.2);
            scene.add(ambient);

            const light1 = new THREE.PointLight(0xffffff, 1, 1200);
            light1.position.set(300, 300, 300);
            scene.add(light1);

            // Objects
            createBackgroundDust();
            createShards();

            // Initial State
            updateText("NEW INTERNET", "");

            setIsLoading(false);

            // Resize Observer
            const resizeObserver = new ResizeObserver(() => onResize());
            resizeObserver.observe(container);

            animate();
            startSequence();

            // Cleanup function for observer
            return () => resizeObserver.disconnect();
        };

        // ... (Background Dust, updateText, createShards functions remain same) ...

        // Inserted helper for clarity, though not strictly needed if we just replaced init
        // BUT for `replace_file_content` to match correctly without context issues, let's look at the implementation.

        // ... 





        // Background Dust
        const createBackgroundDust = () => {
            const geo = new THREE.BufferGeometry();
            const pos = new Float32Array(CONFIG.dustCount * 3);
            const randoms = new Float32Array(CONFIG.dustCount);

            for (let i = 0; i < CONFIG.dustCount * 3; i += 3) {
                pos[i] = (Math.random() - 0.5) * 2500;
                pos[i + 1] = (Math.random() - 0.5) * 1200;
                pos[i + 2] = (Math.random() - 0.5) * 3000 - 500;
            }

            for (let i = 0; i < CONFIG.dustCount; i++) {
                randoms[i] = Math.random();
            }

            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));

            dustUniforms = {
                uTime: { value: 0 }
            };

            const mat = new THREE.ShaderMaterial({
                uniforms: dustUniforms,
                vertexShader: `
                    uniform float uTime;
                    attribute float aRandom;
                    varying float vAlpha;
                    void main() {
                        vec3 pos = position;
                        pos.z += uTime * 20.0;
                        pos.z = mod(pos.z + 1500.0, 3000.0) - 1500.0;
                        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                        gl_Position = projectionMatrix * mvPosition;
                        gl_PointSize = (120.0 / -mvPosition.z) * (0.8 + aRandom * 0.5);
                        vAlpha = 0.4 + 0.3 * sin(uTime + aRandom * 20.0);
                    }
                `,
                fragmentShader: `
                    varying float vAlpha;
                    void main() {
                        vec2 uv = gl_PointCoord - 0.5;
                        float dist = length(uv);
                        if(dist > 0.5) discard;
                        gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha * 0.2);
                    }
                `,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            });

            dustMesh = new THREE.Points(geo, mat);
            scene.add(dustMesh);
        };

        const updateText = (text, subText = "") => {
            STATE.text = text;
            STATE.subText = subText;
            generatePositions();
        };

        const createShards = () => {
            shardGeo = new THREE.TetrahedronGeometry(CONFIG.shardSize, 0);

            uniforms = {
                uTime: { value: 0 },
                uProgress: { value: 0 },
                uColorA: { value: new THREE.Color(0x00ffaa) },
                uColorB: { value: new THREE.Color(0x0088ff) }
            };

            const vs = `
                uniform float uTime;
                uniform float uProgress;
                attribute vec3 aTarget;
                attribute vec3 aRandom;
                varying vec3 vNormal;
                varying vec3 vViewPosition;
                varying vec3 vWorldPos;
                varying float vSparkle;

                mat4 rotationMatrix(vec3 axis, float angle) {
                    axis = normalize(axis);
                    float s = sin(angle);
                    float c = cos(angle);
                    float oc = 1.0 - c;
                    return mat4(oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
                                oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,  0.0,
                                oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,           0.0,
                                0.0,                                0.0,                                0.0,                                1.0);
                }

                void main() {
                    float stagger = aRandom.x * 0.3;
                    float t = clamp((uProgress - stagger) / (1.0 - 0.3), 0.0, 1.0);
                    float p = smoothstep(0.0, 1.0, t);
                    float invP = 1.0 - p;
                    
                    vec3 currentPos = aTarget;
                    vec3 flowPos = vec3(0.0);
                    float radius = 400.0 + sin(uTime * 0.5 + aRandom.y * 10.0) * 100.0;
                    float angle = uTime * 0.2 + aRandom.x * 6.28;
                    
                    flowPos.x = cos(angle) * radius;
                    flowPos.y = sin(angle * 0.8) * (radius * 0.5);
                    flowPos.z = (aRandom.z - 0.5) * 500.0;
                    flowPos.x += sin(uTime + aRandom.y * 5.0) * 50.0;
                    
                    vec3 finalPos = mix(flowPos, aTarget, p);
                    float scale = 1.0 - (4.0 * (p - 0.5) * (p - 0.5));
                    scale = clamp(0.2 + 0.8 * scale, 0.0, 1.0);
                    float rotSpeed = 0.2 + invP * 5.0;
                    mat4 rot = rotationMatrix(normalize(vec3(aRandom.x, aRandom.y, 1.0)), uTime * rotSpeed);
                    
                    vec3 transformed = (rot * vec4(position * scale, 1.0)).xyz;
                    transformed += finalPos;

                    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
                    gl_Position = projectionMatrix * mvPosition;
                    vViewPosition = -mvPosition.xyz;
                    vNormal = normalMatrix * (rot * vec4(normal, 0.0)).xyz;
                    vWorldPos = transformed;
                    vSparkle = aRandom.z;
                }
            `;

            const fs = `
                varying vec3 vNormal;
                varying vec3 vViewPosition;
                varying vec3 vWorldPos;
                varying float vSparkle;
                uniform vec3 uColorA;
                uniform vec3 uColorB;
                uniform float uTime;

                void main() {
                    vec3 normal = normalize(vNormal);
                    vec3 viewDir = normalize(vViewPosition);
                    float fresnel = pow(1.0 - dot(viewDir, normal), 4.0);
                    float wave = sin(vWorldPos.x * 0.005 + uTime) * 0.5 + 0.5;
                    vec3 col = mix(uColorA, uColorB, wave);
                    col.r += sin(vWorldPos.y * 0.01 + uTime) * 0.1;
                    col.b += cos(vWorldPos.z * 0.01 + uTime) * 0.1;
                    col *= 2.0;
                    float spec = pow(max(dot(viewDir, normal), 0.0), 32.0);
                    float blink = sin(uTime * 3.0 + vSparkle * 10.0) * 0.5 + 0.5;
                    spec *= (0.6 + 0.4 * blink);
                    gl_FragColor = vec4(col * fresnel + vec3(spec), 1.0);
                }
            `;

            shardMat = new THREE.ShaderMaterial({
                uniforms: uniforms,
                vertexShader: vs,
                fragmentShader: fs,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });

            shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, CONFIG.shardCount);

            const targets = new Float32Array(CONFIG.shardCount * 3);
            const randoms = new Float32Array(CONFIG.shardCount * 3);

            for (let i = 0; i < CONFIG.shardCount; i++) {
                randoms[i * 3 + 0] = Math.random();
                randoms[i * 3 + 1] = Math.random();
                randoms[i * 3 + 2] = Math.random();
            }

            shardMesh.geometry.setAttribute('aTarget', new THREE.InstancedBufferAttribute(targets, 3));
            shardMesh.geometry.setAttribute('aRandom', new THREE.InstancedBufferAttribute(randoms, 3));

            scene.add(shardMesh);
        };

        const generatePositions = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const w = 2048; const h = 1024;
            canvas.width = w; canvas.height = h;

            ctx.fillStyle = "#000000";
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            if (STATE.subText !== "") {
                ctx.font = "900 350px Arial";
                ctx.fillText(STATE.text, w / 2, h * 0.35);
                ctx.font = "900 120px Arial";
                const spacedText = STATE.subText.split('').join(String.fromCharCode(8202));
                ctx.fillText(spacedText, w / 2, h * 0.75);
            } else {
                // Adjust font size based on length to prevent clipping/overflow
                const fontSize = STATE.text.length > 12 ? 150 : 220;
                ctx.font = `900 ${fontSize}px Arial`;
                ctx.fillText(STATE.text, w / 2, h / 2);
            }

            const data = ctx.getImageData(0, 0, w, h).data;
            const step = 4;
            const points = [];

            const aspectRatio = container.clientWidth / container.clientHeight;
            let finalScale = 0.4;
            if (aspectRatio < 1.0) finalScale = 0.2;
            else if (STATE.text.length > 8 && STATE.subText === "") finalScale = 0.3;

            for (let y = 0; y < h; y += step) {
                for (let x = 0; x < w; x += step) {
                    if (data[(y * w + x) * 4] > 128) {
                        points.push({
                            x: (x - w / 2) * finalScale,
                            y: -(y - h / 2) * finalScale,
                            z: 0
                        });
                    }
                }
            }

            const targetAttr = shardMesh.geometry.attributes.aTarget;
            for (let i = 0; i < CONFIG.shardCount; i++) {
                if (i < points.length) {
                    const p = points[Math.floor(Math.random() * points.length)];
                    targetAttr.setXYZ(i, p.x + (Math.random() - 0.5) * 2, p.y + (Math.random() - 0.5) * 2, p.z);
                } else {
                    targetAttr.setXYZ(i, 0, 0, -5000);
                }
            }
            targetAttr.needsUpdate = true;
        };

        const tween = (target, duration) => {
            return new Promise(resolve => {
                const start = uniforms.uProgress.value;
                const startTime = performance.now();
                const loop = (time) => {
                    let p = (time - startTime) / duration;
                    if (p > 1) p = 1;
                    const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
                    uniforms.uProgress.value = start + (target - start) * eased;
                    if (p < 1) requestAnimationFrame(loop);
                    else resolve();
                };
                requestAnimationFrame(loop);
            });
        };

        const wait = (ms) => new Promise(r => setTimeout(r, ms));

        const morphTo = async (text, sub, colA, colB) => {
            await tween(0, 1000);
            updateText(text, sub);
            uniforms.uColorA.value.setHex(colA);
            uniforms.uColorB.value.setHex(colB);
            await tween(1, 1400);
            await wait(2000);
        };

        const startSequence = async () => {
            if (isSequencing) return;
            isSequencing = true;

            // 1. NEW INTERNET
            uniforms.uProgress.value = 0;
            updateText("NEW INTERNET", "");
            uniforms.uColorA.value.setHex(0x00ff44);
            uniforms.uColorB.value.setHex(0x003300);
            await wait(500);
            await tween(1, 1600);
            await wait(2200);

            // 2. JUST PAGES
            if (container) await morphTo("JUST PAGES.", "", 0xff3333, 0x550000);

            // 3. CHAOS
            if (container) await morphTo("CHAOS.", "", 0xff0000, 0x880000);

            // 4. REBORN
            if (container) await morphTo("REBORN PURE", "", 0xffffff, 0xcccccc);

            // 5. VIRTUAL ID
            if (container) await morphTo("VIRTUAL ID.", "", 0x00ff88, 0x0088ff);

            // 6. ALIGNED
            if (container) await morphTo("ALIGNED.", "", 0xffaa00, 0xffddaa);

            // 7. TRIANGLE BROWSER
            if (container) {
                await tween(0, 1000);
                updateText("TRIANGLE BROWSER", "");
                uniforms.uColorA.value.setHex(0xffffff);
                uniforms.uColorB.value.setHex(0x111111);
                bloomPass.strength = 3.5;
                await tween(1, 1800);

                const startBloom = 3.5;
                const startT = performance.now();
                const fadeBloom = setInterval(() => {
                    const p = Math.min((performance.now() - startT) / 2500, 1);
                    bloomPass.strength = startBloom + (1.0 - startBloom) * p;
                    if (p >= 1) clearInterval(fadeBloom);
                }, 16);
                await wait(4000);
            }

            // 8. HITAS CORE
            if (container) {
                await tween(0, 1000);
                updateText("HITAS CORE", "");
                uniforms.uColorA.value.setHex(0xffffff);
                uniforms.uColorB.value.setHex(0x0044aa);
                bloomPass.strength = 2.5;
                await tween(1, 1800);
                setTimeout(() => { bloomPass.strength = 1.0; }, 500);
                await wait(5000);
            }

            // Loop Sequence
            if (container) {
                // Fade out/reset effect if desired or just restart
                await tween(0, 1000);
                startSequence();
            }
        };

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();
            if (uniforms) uniforms.uTime.value = elapsed;
            if (dustUniforms) dustUniforms.uTime.value = elapsed;

            // Dynamic camera base distance based on container size
            // Fixed camera distance - zoomed out 20%
            const baseZ = 420;

            if (isSequencing) {
                camera.position.x = Math.sin(elapsed * 0.1) * 20;
                camera.position.y = Math.cos(elapsed * 0.08) * 15;
                camera.position.z = baseZ - Math.sin(elapsed * 0.2) * 30;
                camera.lookAt(0, 0, 0);
            } else {
                camera.position.x = Math.sin(elapsed * 0.1) * 50;
                camera.position.z = baseZ + Math.cos(elapsed * 0.1) * 50;
                camera.lookAt(0, 0, 0);
            }

            composer.render();
        };

        const onResize = () => {
            if (!camera || !renderer) return;
            // Use container dimensions
            const width = container.clientWidth;
            const height = container.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
            composer.setSize(width, height);
        };

        init();




        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', onResize);
            if (renderer && container && renderer.domElement && container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            if (renderer) renderer.dispose();
            isSequencing = false;
        };
    }, []);

    return (
        <section className="relative w-full h-full bg-black overflow-hidden">
            <div ref={mountRef} className="absolute inset-0 w-full h-full" />
            {isLoading && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-neutral-400 text-xs tracking-[0.2em] pointer-events-none z-10">
                    LOADING ENGINE...
                </div>
            )}
        </section>
    );
};

export default TriangleBrowserLayout;
