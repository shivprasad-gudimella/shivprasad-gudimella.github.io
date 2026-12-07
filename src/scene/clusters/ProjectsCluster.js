import * as THREE from 'three';
import { createNodeGlowMaterial } from '../shaders/nodeGlow.js';

/**
 * Projects Cluster at (-8, 1.5, -5) for the 28-48% scroll band.
 * Two distinct clickable 3D artifacts:
 *   1. Web Vulnerability Scanner — 3D scanning ring
 *   2. StockSage — 3D ascending wireframe candlestick/signal lattice
 */
export class ProjectsCluster {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(-8, 1.5, -5);
    this.scene.add(this.group);

    this.artifacts = [];
    this.hitTargets = [];
    this.hoveredId = null;
    this._disposables = [];

    this._buildScannerArtifact();
    this._buildStockSageArtifact();
  }

  _registerArtifact(id, root, hitRadius = 1.35) {
    const hitGeo = new THREE.SphereGeometry(hitRadius, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData.projectId = id;
    root.add(hitMesh);

    this.hitTargets.push(hitMesh);
    this.artifacts.push({ id, root, basePos: root.position.clone() });
    this._disposables.push(hitGeo, hitMat);
  }

  _buildScannerArtifact() {
    const root = new THREE.Group();
    root.position.set(-2.6, 0.8, 0.6);
    this.group.add(root);

    const outerGeo = new THREE.TorusGeometry(0.95, 0.03, 10, 48);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.72
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);

    const innerGeo = new THREE.TorusGeometry(0.62, 0.025, 8, 36);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.55
    });
    const innerRing = new THREE.Mesh(innerGeo, innerMat);
    innerRing.rotation.x = Math.PI * 0.45;

    const coreGeo = new THREE.OctahedronGeometry(0.24, 0);
    const coreMat = createNodeGlowMaterial({ color: 0x4fd1c0, intensity: 1.2 });
    const core = new THREE.Mesh(coreGeo, coreMat);

    root.add(outerRing, innerRing, core);
    this._scannerParts = { outerRing, innerRing, coreMat };
    this._disposables.push(outerGeo, outerMat, innerGeo, innerMat, coreGeo, coreMat);

    this._registerArtifact('web-vuln-scanner', root, 1.3);
  }

  _buildStockSageArtifact() {
    const root = new THREE.Group();
    root.position.set(0.3, -0.35, -0.8);
    this.group.add(root);

    const barMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      wireframe: true,
      transparent: true,
      opacity: 0.68
    });
    this._disposables.push(barMat);

    const heights = [0.45, 0.72, 0.58, 0.98, 1.32];
    const linePts = [];

    heights.forEach((h, idx) => {
      const barGeo = new THREE.BoxGeometry(0.22, h, 0.22);
      const bar = new THREE.Mesh(barGeo, barMat);
      const x = (idx - 2) * 0.34;
      bar.position.set(x, h * 0.5 - 0.55, 0);
      root.add(bar);
      this._disposables.push(barGeo);
      linePts.push(new THREE.Vector3(x, h - 0.42, 0.18));
    });

    const signalGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const signalMat = new THREE.LineBasicMaterial({
      color: 0xe6edf3,
      transparent: true,
      opacity: 0.9
    });
    const signalLine = new THREE.Line(signalGeo, signalMat);
    root.add(signalLine);
    this._disposables.push(signalGeo, signalMat);

    this._stockMat = barMat;
    this._registerArtifact('stocksage', root, 1.35);
  }

  setHovered(projectId) {
    this.hoveredId = projectId;
  }

  update(elapsed) {
    this.artifacts.forEach((art, idx) => {
      const isHovered = art.id === this.hoveredId;
      const targetScale = isHovered ? 1.16 : 1.0;
      art.root.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );
      art.root.position.y = art.basePos.y + Math.sin(elapsed * 0.9 + idx * 1.4) * 0.08;
      art.root.rotation.y = Math.sin(elapsed * 0.45 + idx) * 0.28;
    });

    if (this._scannerParts) {
      this._scannerParts.outerRing.rotation.z = elapsed * 0.55;
      this._scannerParts.innerRing.rotation.y = elapsed * 0.85;
      this._scannerParts.coreMat.uniforms.uTime.value = elapsed;
    }

    if (this._stockMat) {
      this._stockMat.opacity = this.hoveredId === 'stocksage' ? 0.95 : 0.68;
    }

  }

  dispose() {
    this._disposables.forEach((d) => d.dispose());
  }
}
