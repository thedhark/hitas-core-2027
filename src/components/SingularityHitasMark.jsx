import React, { useEffect, useRef } from 'react';

const HITAS_LOGO_MASK_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="white" d="M 128.64 359.32 A 164 164 0 0 1 359.32 128.64 L 320.83 167.13 A 110 110 0 0 0 167.13 320.83 Z"/><path fill="white" d="M 383.36 152.68 A 164 164 0 0 1 152.68 383.36 L 191.17 344.87 A 110 110 0 0 0 344.87 191.17 Z"/><path fill="white" d="M 84 428 C 172 320 321 171 428 84 C 340 192 191 341 84 428 Z"/></svg>`
)}")`;

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 uResolution;
  uniform float uTime;

  mat2 rot2D(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float hash13(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);

    float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash13(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, u.x);
    float nx10 = mix(n010, n110, u.x);
    float nx01 = mix(n001, n101, u.x);
    float nx11 = mix(n011, n111, u.x);

    float nxy0 = mix(nx00, nx10, u.y);
    float nxy1 = mix(nx01, nx11, u.y);

    return mix(nxy0, nxy1, u.z);
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise3D(p);
      p = p * 2.08 + vec3(17.1, 31.7, 11.3);
      amp *= 0.5;
    }
    return v;
  }

  vec2 sampleDiskPattern(vec3 p, float rad, float time) {
    float ang = atan(p.z, p.x);
    float omega = 1.35 / pow(max(rad, 1.2), 1.15);
    float swirlAng = ang + time * omega * 0.42;

    vec2 ringDir = vec2(cos(swirlAng), sin(swirlAng));
    vec2 fastDir = vec2(cos(swirlAng * 2.0 + rad * 1.4), sin(swirlAng * 2.0 + rad * 1.4));

    float ringNoise1 = noise2D(vec2(rad * 6.8, rad * 1.2) + ringDir * 0.85);
    float ringNoise2 = noise2D(vec2(rad * 14.5 + 4.0, rad * 2.4) + fastDir * 1.35);
    float concentricBands = pow(sin(rad * 11.0 + ringNoise1 * 4.5) * 0.5 + 0.5, 2.2);
    float fineThreads = pow(sin(rad * 26.0 - ringNoise2 * 5.2) * 0.5 + 0.5, 3.5);

    float streaks = mix(concentricBands, fineThreads, 0.48) * (0.45 + 0.85 * ringNoise1);

    vec3 turbCoord = vec3(ringDir * rad * 1.15, p.y * 5.0 + time * 0.08);
    float turbulence = fbm3(turbCoord);
    float foam = smoothstep(0.32, 0.82, turbulence);

    float grain = noise3D(vec3(ringDir * rad * 7.5, p.y * 18.0 + rad * 4.0));
    float sparks = pow(smoothstep(0.55, 0.94, grain), 2.5);

    float innerEdge = smoothstep(1.48, 1.88, rad);
    float outerFade = exp(-max(rad - 1.9, 0.0) * 0.34);
    float outerCutoff = smoothstep(9.2, 6.2, rad);

    float baseDensity = innerEdge * outerFade * outerCutoff;
    float totalStreak = baseDensity * (0.38 + 1.35 * streaks + 0.95 * foam);
    float totalSpark = baseDensity * sparks * (0.6 + 0.9 * foam);

    return vec2(totalStreak, totalSpark);
  }

  vec3 plasmaColorRamp(float energy, float sparkBoost) {
    vec3 deepIndigo = vec3(0.03, 0.09, 0.32);
    vec3 cobaltBlue = vec3(0.16, 0.38, 0.88);
    vec3 periwinkle = vec3(0.48, 0.71, 1.00);
    vec3 icyWhite   = vec3(0.95, 0.98, 1.00);

    vec3 col = mix(deepIndigo, cobaltBlue, smoothstep(0.0, 0.38, energy));
    col = mix(col, periwinkle, smoothstep(0.28, 0.95, energy));
    col = mix(col, icyWhite, smoothstep(0.85, 2.2, energy + sparkBoost * 0.7));
    return col * energy;
  }

  vec3 acesToneMap(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
    uv = rot2D(-0.585) * uv;

    float camDist = 11.4;
    float elevation = 0.032;

    vec3 ro = vec3(0.0, camDist * sin(elevation), camDist * cos(elevation));
    vec3 forward = normalize(-ro);
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
    vec3 up = cross(forward, right);

    float fov = 1.45;
    vec3 rd = normalize(forward * fov + right * uv.x + up * uv.y);

    vec3 hVec = cross(ro, rd);
    float h2 = dot(hVec, hVec);

    vec3 pos = ro;
    vec3 dir = rd;

    vec3 accumLight = vec3(0.0);
    float minDist = 100.0;
    bool hitHorizon = false;

    for (int i = 0; i < 96; i++) {
      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      minDist = min(minDist, r);

      if (r < 1.02) {
        hitHorizon = true;
        break;
      }
      if (r > 24.0) {
        break;
      }

      float distToPlane = abs(pos.y);
      float dt = clamp((r - 0.95) * 0.15, 0.035, 0.34);
      dt = min(dt, max(0.028, distToPlane * 0.42 + 0.024));

      vec3 prevPos = pos;
      float invR5 = 1.0 / (r2 * r2 * r);
      vec3 accel = -1.5 * h2 * pos * invR5;

      dir = normalize(dir + accel * dt);
      pos += dir * dt;

      if (prevPos.y * pos.y <= 0.0) {
        float tCross = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitPos = mix(prevPos, pos, tCross);
        float hitRad = length(hitPos.xz);

        if (hitRad > 1.46 && hitRad < 9.5) {
          vec2 pat = sampleDiskPattern(hitPos, hitRad, uTime);
          float doppler = 1.0 + 0.16 * clamp(-hitPos.x / (hitRad + 0.1), -1.0, 1.0);
          float coreIntensity = (pat.x * 0.72 + pat.y * 1.45) * doppler;
          float frontMask = smoothstep(-0.5, 2.5, dot(normalize(hitPos), normalize(ro)));
          float razorSpark = pat.y * (0.65 + 1.15 * frontMask) * smoothstep(8.5, 1.8, hitRad);

          accumLight += plasmaColorRamp(coreIntensity, razorSpark) * 0.95;
          accumLight += vec3(0.78, 0.90, 1.0) * razorSpark * 0.55;
        }
      }

      float rad = length(pos.xz);
      if (rad > 1.52 && rad < 9.2) {
        float diskHalfHeight = 0.055 + 0.055 * smoothstep(1.8, 5.2, rad);
        if (abs(pos.y) < diskHalfHeight * 3.2) {
          float verticalProfile = exp(-pow(pos.y / diskHalfHeight, 2.0));
          vec2 pat = sampleDiskPattern(pos, rad, uTime);
          float volDensity = (pat.x * 0.55 + pat.y * 0.45) * verticalProfile * dt;
          accumLight += plasmaColorRamp(volDensity * 2.35, pat.y * verticalProfile);
        }
      }
    }

    float photonHalo = exp(-pow((minDist - 1.50) * 6.5, 2.0)) * 0.24;
    if (!hitHorizon) {
      accumLight += vec3(0.28, 0.55, 1.0) * photonHalo;
    }

    vec3 color = acesToneMap(accumLight * 1.12);
    color = pow(color, vec3(0.95));
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color *= smoothstep(0.002, 0.02, luma);

    // Subtle deep-indigo floor inside the logo shape so the ring stays visible even in dark pockets
    color = max(color, vec3(0.02, 0.05, 0.14));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function SingularityHitasMark({ className = '', timeOffset = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl =
      canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) return undefined;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertShader || !fragShader) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return undefined;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    let isVisible = true;
    let rafId = 0;
    let simTime = timeOffset;
    let lastNow = performance.now();

    const renderFrame = (now) => {
      if (!isVisible) return;
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      simTime += dt;

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, simTime);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(renderFrame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible) {
          lastNow = performance.now();
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(renderFrame);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(positionBuffer);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      gl.deleteProgram(program);
    };
  }, [timeOffset]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        WebkitMaskImage: HITAS_LOGO_MASK_SVG,
        maskImage: HITAS_LOGO_MASK_SVG,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
}
