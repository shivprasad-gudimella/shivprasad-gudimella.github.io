import * as THREE from 'three';

/**
 * Lightweight custom Fresnel + pulse ShaderMaterial for hero/beacon/vulnerable nodes.
 * Replaces expensive multi-pass post-processing (UnrealBloomPass) with a single-pass
 * view-dependent rim glow.
 */
export function createNodeGlowMaterial({
  color = 0x4fd1c0,
  rimPower = 2.4,
  pulseSpeed = 2.2,
  intensity = 1.15
} = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uRimPower: { value: rimPower },
      uPulseSpeed: { value: pulseSpeed },
      uIntensity: { value: intensity }
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uRimPower;
      uniform float uPulseSpeed;
      uniform float uIntensity;

      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, uRimPower);
        float pulse = 0.85 + 0.15 * sin(uTime * uPulseSpeed);
        vec3 col = uColor * (0.45 + fresnel * uIntensity) * pulse;
        float alpha = clamp(0.35 + fresnel * 0.65, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
}

/**
 * Generates a small offscreen radial gradient CanvasTexture for additive-blended
 * glow sprites around key nodes without any post-processing overhead.
 */
export function createRadialGlowTexture(hexColor = '#4fd1c0') {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, hexColor);
  grad.addColorStop(0.35, hexColor + '66');
  grad.addColorStop(1.0, 'rgba(14, 22, 33, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
