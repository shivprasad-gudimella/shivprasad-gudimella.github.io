import * as THREE from 'three';
import { createNodeGlowMaterial, createRadialGlowTexture } from './shaders/nodeGlow.js';

const TEAL_COLOR = new THREE.Color(0x4fd1c0);
const RED_COLOR = new THREE.Color(0xef4444);

/**
 * Deterministic pseudo-random generator so the topology layout is reproducible
 * across reloads and devices.
 */
function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Renders the ambient 3D network defense topology using:
 * - A single InstancedMesh for all background nodes (~140 desktop / ~55 mobile)
 * - A single batched LineSegments geometry for all links
 * - The Signature Moment ("The Patch") at the 15-28% band: a compromised red node
 *   with jittering severed links that smoothly heals to teal as a containment ring sweeps over it.
 */
export class NetworkGraph {
  constructor(scene, { isMobile = false } = {}) {
    this.scene = scene;
    this.isMobile = isMobile;
    this.nodeCount = isMobile ? 55 : 140;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.patchOrigin = new THREE.Vector3(1.5, -0.8, 2.2);
    this.patchProgress = 0; // 0 = compromised, 1 = fully patched

    this._dummy = new THREE.Object3D();
    this._buildTopology();
    this._buildPatchNode();
  }

  _buildTopology() {
    const rng = createRng(4207);
    this.nodes = [];

    // Distribute nodes along the Z corridor (-50 to +14) with lateral spread
    for (let i = 0; i < this.nodeCount; i++) {
      const z = 14 - (i / this.nodeCount) * 64 + (rng() - 0.5) * 4;
      const angle = rng() * Math.PI * 2;
      const radius = 3.2 + rng() * 14.5;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.65;

      this.nodes.push({
        basePos: new THREE.Vector3(x, y, z),
        phase: rng() * Math.PI * 2,
        scale: 0.06 + rng() * 0.075
      });
    }

    const nodeGeo = new THREE.OctahedronGeometry(1, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.78
    });

    this.instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, this.nodeCount);
    this.instancedNodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.instancedNodes);

    // Build a single batched LineSegments geometry connecting nearby nodes
    const maxDist = this.isMobile ? 9.5 : 7.8;
    const linkPositions = [];
    for (let i = 0; i < this.nodeCount; i++) {
      let connections = 0;
      for (let j = i + 1; j < this.nodeCount && connections < 3; j++) {
        const d = this.nodes[i].basePos.distanceTo(this.nodes[j].basePos);
        if (d < maxDist) {
          const a = this.nodes[i].basePos;
          const b = this.nodes[j].basePos;
          linkPositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
          connections++;
        }
      }
    }

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.16
    });

    this.networkLinks = new THREE.LineSegments(linkGeo, linkMat);
    this.group.add(this.networkLinks);
  }

  _buildPatchNode() {
    this.patchGroup = new THREE.Group();
    this.patchGroup.position.copy(this.patchOrigin);
    this.group.add(this.patchGroup);

    // Core vulnerable node (red -> teal on containment)
    const coreGeo = new THREE.IcosahedronGeometry(0.46, 1);
    this.patchCoreMat = createNodeGlowMaterial({
      color: 0xef4444,
      rimPower: 2.0,
      pulseSpeed: 4.5,
      intensity: 1.4
    });
    this.patchCore = new THREE.Mesh(coreGeo, this.patchCoreMat);
    this.patchGroup.add(this.patchCore);

    // Inner wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(0.56, 0);
    this.patchCageMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    this.patchCage = new THREE.Mesh(cageGeo, this.patchCageMat);
    this.patchGroup.add(this.patchCage);

    // Additive radial glow sprite (replaces UnrealBloomPass)
    this.glowTexRed = createRadialGlowTexture('#ef4444');
    this.glowTexTeal = createRadialGlowTexture('#4fd1c0');
    this.patchSpriteMat = new THREE.SpriteMaterial({
      map: this.glowTexRed,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.patchSprite = new THREE.Sprite(this.patchSpriteMat);
    this.patchSprite.scale.set(2.8, 2.8, 1);
    this.patchGroup.add(this.patchSprite);

    // Teal containment ring that sweeps across the node during 15% -> 28% scroll
    const ringGeo = new THREE.TorusGeometry(1.15, 0.025, 8, 48);
    this.containmentRingMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.0
    });
    this.containmentRing = new THREE.Mesh(ringGeo, this.containmentRingMat);
    this.containmentRing.rotation.x = Math.PI * 0.35;
    this.patchGroup.add(this.containmentRing);

    // 6 severed/jittering links radiating from the vulnerable node
    this.patchSpokeTargets = [
      new THREE.Vector3(2.4, 1.3, -1.2),
      new THREE.Vector3(-2.1, 1.5, 0.9),
      new THREE.Vector3(1.8, -1.8, 1.4),
      new THREE.Vector3(-2.3, -1.2, -1.5),
      new THREE.Vector3(0.4, 2.3, -1.8),
      new THREE.Vector3(-0.7, -2.2, 1.8)
    ];

    const spokePositions = new Float32Array(this.patchSpokeTargets.length * 6);
    const spokeGeo = new THREE.BufferGeometry();
    spokeGeo.setAttribute('position', new THREE.BufferAttribute(spokePositions, 3));
    this.patchSpokeMat = new THREE.LineBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.85
    });
    this.patchSpokes = new THREE.LineSegments(spokeGeo, this.patchSpokeMat);
    this.patchGroup.add(this.patchSpokes);
  }

  update(elapsed, contained) {
    // 1. Gentle ambient float for instanced network nodes
    for (let i = 0; i < this.nodeCount; i++) {
      const n = this.nodes[i];
      const bob = Math.sin(elapsed * 0.6 + n.phase) * 0.14;
      this._dummy.position.set(n.basePos.x, n.basePos.y + bob, n.basePos.z);
      this._dummy.rotation.set(elapsed * 0.2 + n.phase, elapsed * 0.15, 0);
      this._dummy.scale.setScalar(n.scale);
      this._dummy.updateMatrix();
      this.instancedNodes.setMatrixAt(i, this._dummy.matrix);
    }
    this.instancedNodes.instanceMatrix.needsUpdate = true;

    this.patchProgress = contained ? 1 : 0;

    // Smoothstep containment transition
    const t = this.patchProgress * this.patchProgress * (3 - 2 * this.patchProgress);
    const jitterAmp = (1 - t) * 0.12;

    this.patchCoreMat.uniforms.uTime.value = elapsed;
    this.patchCoreMat.uniforms.uColor.value.copy(RED_COLOR).lerp(TEAL_COLOR, t);
    this.patchCoreMat.uniforms.uPulseSpeed.value = THREE.MathUtils.lerp(4.8, 1.6, t);

    this.patchCageMat.color.copy(RED_COLOR).lerp(TEAL_COLOR, t);
    this.patchCage.rotation.y = elapsed * (0.9 - t * 0.55);
    this.patchCage.rotation.x = elapsed * 0.35;

    // Switch sprite glow map once containment crosses 55%
    const isContainmentLocked = t > 0.55;
    if (this.patchSpriteMat.map !== (isContainmentLocked ? this.glowTexTeal : this.glowTexRed)) {
      this.patchSpriteMat.map = isContainmentLocked ? this.glowTexTeal : this.glowTexRed;
      this.patchSpriteMat.needsUpdate = true;
    }

    // Containment ring sweeps across Y and scales cleanly
    const sweepY = THREE.MathUtils.lerp(-1.4, 0.0, t);
    this.containmentRing.position.y = sweepY;
    this.containmentRing.rotation.z = elapsed * 0.8;
    this.containmentRingMat.opacity = Math.sin(t * Math.PI) * 0.85 + (t > 0.9 ? 0.55 : 0);

    // Severed links: at t=0 they are broken with a gap and jittering; at t=1 they reconnect cleanly
    const posAttr = this.patchSpokes.geometry.getAttribute('position');
    const arr = posAttr.array;
    const connectRatio = THREE.MathUtils.lerp(0.45, 1.0, t);

    for (let i = 0; i < this.patchSpokeTargets.length; i++) {
      const target = this.patchSpokeTargets[i];
      const jx = Math.sin(elapsed * 22 + i * 3.1) * jitterAmp;
      const jy = Math.cos(elapsed * 19 + i * 2.3) * jitterAmp;
      const jz = Math.sin(elapsed * 17 + i * 1.7) * jitterAmp;

      const idx = i * 6;
      arr[idx] = jx * 0.4;
      arr[idx + 1] = jy * 0.4;
      arr[idx + 2] = jz * 0.4;
      arr[idx + 3] = target.x * connectRatio + jx;
      arr[idx + 4] = target.y * connectRatio + jy;
      arr[idx + 5] = target.z * connectRatio + jz;
    }
    posAttr.needsUpdate = true;
    this.patchSpokeMat.color.copy(RED_COLOR).lerp(TEAL_COLOR, t);
    this.patchSpokeMat.opacity = THREE.MathUtils.lerp(0.85, 0.55, t);
  }

  dispose() {
    this.instancedNodes.geometry.dispose();
    this.instancedNodes.material.dispose();
    this.networkLinks.geometry.dispose();
    this.networkLinks.material.dispose();
    this.patchCore.geometry.dispose();
    this.patchCoreMat.dispose();
    this.patchCage.geometry.dispose();
    this.patchCageMat.dispose();
    this.glowTexRed.dispose();
    this.glowTexTeal.dispose();
    this.patchSpriteMat.dispose();
    this.containmentRing.geometry.dispose();
    this.containmentRingMat.dispose();
    this.patchSpokes.geometry.dispose();
    this.patchSpokeMat.dispose();
  }
}
