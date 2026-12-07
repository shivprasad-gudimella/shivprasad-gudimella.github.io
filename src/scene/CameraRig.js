import * as THREE from 'three';
import { WAYPOINTS } from '../data/portfolio.js';

/**
 * Drives the Three.js camera along a smooth CatmullRomCurve3 rail mapped to
 * scroll progress (0..1). Applies subtle mouse parallax on desktop and gentle
 * idle drift on mobile (<768px).
 */
export class CameraRig {
  constructor(camera, { isMobile = false } = {}) {
    this.camera = camera;
    this.isMobile = isMobile;

    this.posCurve = new THREE.CatmullRomCurve3(
      WAYPOINTS.map((w) => new THREE.Vector3(...w.cameraPos)),
      false,
      'catmullrom',
      0.35
    );

    this.lookCurve = new THREE.CatmullRomCurve3(
      WAYPOINTS.map((w) => new THREE.Vector3(...w.lookAt)),
      false,
      'catmullrom',
      0.35
    );

    this.pointer = new THREE.Vector2(0, 0);
    this.smoothedPointer = new THREE.Vector2(0, 0);
    this._currentPos = new THREE.Vector3();
    this._currentLook = new THREE.Vector3();
  }

  setPointer(nx, ny) {
    if (this.isMobile) return;
    this.pointer.set(nx, ny);
  }

  update(elapsed, scrollProgress) {
    const t = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    this.posCurve.getPointAt(t, this._currentPos);
    this.lookCurve.getPointAt(t, this._currentLook);

    if (this.isMobile) {
      // Gentle idle drift on mobile instead of mouse parallax
      this._currentPos.x += Math.sin(elapsed * 0.35) * 0.25;
      this._currentPos.y += Math.cos(elapsed * 0.28) * 0.18;
    } else {
      this.smoothedPointer.lerp(this.pointer, 0.06);
      this._currentPos.x += this.smoothedPointer.x * 0.75;
      this._currentPos.y += this.smoothedPointer.y * 0.45;
    }

    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLook);
  }
}
