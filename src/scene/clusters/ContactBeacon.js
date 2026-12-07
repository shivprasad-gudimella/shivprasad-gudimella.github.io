import * as THREE from 'three';
import { createNodeGlowMaterial } from '../shaders/nodeGlow.js';

/**
 * Contact Beacon at (0, 0, -52) for the 90-100% scroll band.
 * Frames the fully patched network with a calm, steady teal beacon.
 */
export class ContactBeacon {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(0, 0, -52);
    this.scene.add(this.group);

    this._disposables = [];
    this._build();
  }

  _build() {
    const coreGeo = new THREE.IcosahedronGeometry(0.65, 1);
    this.coreMat = createNodeGlowMaterial({
      color: 0x4fd1c0,
      rimPower: 2.2,
      pulseSpeed: 1.4,
      intensity: 1.25
    });
    const core = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(core);

    const ringGeo1 = new THREE.TorusGeometry(1.4, 0.02, 8, 48);
    const ringGeo2 = new THREE.TorusGeometry(1.95, 0.015, 8, 56);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.48
    });

    this.ring1 = new THREE.Mesh(ringGeo1, ringMat);
    this.ring2 = new THREE.Mesh(ringGeo2, ringMat);
    this.ring1.rotation.x = Math.PI * 0.42;
    this.ring2.rotation.y = Math.PI * 0.35;

    this.group.add(this.ring1, this.ring2);
    this._disposables.push(coreGeo, this.coreMat, ringGeo1, ringGeo2, ringMat);
  }

  update(elapsed) {
    this.coreMat.uniforms.uTime.value = elapsed;
    this.ring1.rotation.z = elapsed * 0.25;
    this.ring2.rotation.z = -elapsed * 0.18;
  }

  dispose() {
    this._disposables.forEach((d) => d.dispose());
  }
}
