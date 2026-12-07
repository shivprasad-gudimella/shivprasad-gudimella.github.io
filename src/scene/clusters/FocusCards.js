import * as THREE from 'three';
import { createNodeGlowMaterial } from '../shaders/nodeGlow.js';

/**
 * Focus Areas Cluster at (0, 3.6, -29) for the 66-80% scroll band.
 * Four angled, slowly rotating 3D wire-framed cards orbiting a core node:
 * VAPT, Bug Bounty, ML in Security, Cloud Security (AWS).
 */
export class FocusCards {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(0, 3.6, -29);
    this.scene.add(this.group);

    this._disposables = [];
    this.cards = [];

    this._build();
  }

  _build() {
    const coreGeo = new THREE.IcosahedronGeometry(0.42, 1);
    this.coreMat = createNodeGlowMaterial({ color: 0x4fd1c0, intensity: 1.1 });
    const core = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(core);
    this._disposables.push(coreGeo, this.coreMat);

    const cardGeo = new THREE.PlaneGeometry(1.5, 1.05);
    const edgesGeo = new THREE.EdgesGeometry(cardGeo);
    cardGeo.dispose();

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.72
    });
    const fillGeo = new THREE.PlaneGeometry(1.5, 1.05);
    const fillMat = new THREE.MeshBasicMaterial({
      color: 0x0e1621,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55
    });

    this._disposables.push(edgesGeo, lineMat, fillGeo, fillMat);

    for (let i = 0; i < 4; i++) {
      const cardGroup = new THREE.Group();
      const angle = (i / 4) * Math.PI * 2;
      const radius = 2.35;

      const frame = new THREE.LineSegments(edgesGeo, lineMat);
      const fill = new THREE.Mesh(fillGeo, fillMat);
      cardGroup.add(fill, frame);

      cardGroup.position.set(
        Math.cos(angle) * radius,
        (i % 2 === 0 ? 0.35 : -0.35),
        Math.sin(angle) * radius
      );
      cardGroup.lookAt(0, 0, 0);

      this.group.add(cardGroup);
      this.cards.push({ cardGroup, angle, radius, yOffset: cardGroup.position.y });
    }
  }

  update(elapsed) {
    this.coreMat.uniforms.uTime.value = elapsed;

    this.cards.forEach((c, idx) => {
      const orbitAngle = c.angle + elapsed * 0.14;
      c.cardGroup.position.x = Math.cos(orbitAngle) * c.radius;
      c.cardGroup.position.z = Math.sin(orbitAngle) * c.radius;
      c.cardGroup.position.y = c.yOffset + Math.sin(elapsed * 0.7 + idx) * 0.12;
      c.cardGroup.lookAt(this.group.position);
      c.cardGroup.rotateY(Math.sin(elapsed * 0.4 + idx) * 0.12);
    });
  }

  dispose() {
    this._disposables.forEach((d) => d.dispose());
  }
}
