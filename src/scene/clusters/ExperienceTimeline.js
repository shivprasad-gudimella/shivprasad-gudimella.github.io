import * as THREE from 'three';

/**
 * Depth-staged diagonal 3D timeline spine with 3 milestone relays
 * at Experience waypoint (6.5, -2, -17) for the 48-66% scroll band.
 */
export class ExperienceTimeline {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(6.5, -2, -17);
    this.scene.add(this.group);

    this._disposables = [];
    this.relays = [];

    this._buildSpine();
  }

  _buildSpine() {
    const points = [
      new THREE.Vector3(-2.4, 1.5, 1.8),
      new THREE.Vector3(0.0, 0.0, 0.0),
      new THREE.Vector3(2.4, -1.5, -1.8)
    ];

    const spineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const spineMat = new THREE.LineBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.55
    });
    const spineLine = new THREE.Line(spineGeo, spineMat);
    this.group.add(spineLine);
    this._disposables.push(spineGeo, spineMat);

    const relayGeo = new THREE.OctahedronGeometry(0.32, 0);
    const ringGeo = new THREE.RingGeometry(0.45, 0.52, 24);
    const relayMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45
    });

    this._disposables.push(relayGeo, ringGeo, relayMat, ringMat);

    points.forEach((pt, idx) => {
      const node = new THREE.Group();
      node.position.copy(pt);

      const core = new THREE.Mesh(relayGeo, relayMat);
      const halo = new THREE.Mesh(ringGeo, ringMat);
      halo.rotation.x = Math.PI * 0.35;

      node.add(core, halo);
      this.group.add(node);
      this.relays.push({ node, core, halo, phase: idx * 1.1 });
    });
  }

  update(elapsed) {
    this.relays.forEach((r) => {
      r.core.rotation.y = elapsed * 0.6 + r.phase;
      r.halo.rotation.z = -elapsed * 0.4 + r.phase;
    });
  }

  dispose() {
    this._disposables.forEach((d) => d.dispose());
  }
}
