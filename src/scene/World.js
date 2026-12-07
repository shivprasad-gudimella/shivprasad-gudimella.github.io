import * as THREE from 'three';
import { CameraRig } from './CameraRig.js';
import { NetworkGraph } from './NetworkGraph.js';
import { ProjectsCluster } from './clusters/ProjectsCluster.js';
import { ExperienceTimeline } from './clusters/ExperienceTimeline.js';
import { FocusCards } from './clusters/FocusCards.js';
import { ContactBeacon } from './clusters/ContactBeacon.js';

/**
 * Main WebGL orchestrator. Owns the renderer, scene, camera rig, spatial clusters,
 * throttled raycasting, and visibility-aware requestAnimationFrame loop.
 */
export class World {
  constructor(canvas, { onSelectProject } = {}) {
    this.canvas = canvas;
    this.onSelectProject = onSelectProject;
    this.contained = false;

    this.isMobile = window.innerWidth < 768;
    this.scrollProgress = 0;
    this._disposed = false;
    this._rafId = null;
    this._lastRaycastTime = 0;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0e1621);
    this.scene.fog = new THREE.FogExp2(0x0e1621, 0.018);

    this.camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      powerPreference: 'high-performance'
    });
    this._applyPixelRatio();
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);

    this.raycaster = new THREE.Raycaster();
    this.ndcPointer = new THREE.Vector2(-99, -99);
    this.hoveredProjectId = null;

    this.cameraRig = new CameraRig(this.camera, { isMobile: this.isMobile });
    this.networkGraph = new NetworkGraph(this.scene, { isMobile: this.isMobile });

    // Spatial clusters along the camera rail
    this.projectsCluster = new ProjectsCluster(this.scene);
    this.experienceTimeline = new ExperienceTimeline(this.scene);
    this.focusCards = new FocusCards(this.scene);
    this.educationLattice = this._buildEducationLattice();
    this.contactBeacon = new ContactBeacon(this.scene);

    this.clock = new THREE.Clock();

    this._onResize = this._handleResize.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onClick = this._handleClick.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);

    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.canvas.addEventListener('click', this._onClick);
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    this._startLoop();
  }

  _applyPixelRatio() {
    const cap = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  }

  _buildEducationLattice() {
    // Structured geometric lattice at Education waypoint (-5, -1.2, -39)
    const group = new THREE.Group();
    group.position.set(-5, -1.2, -39);

    const outerGeo = new THREE.BoxGeometry(2.6, 2.6, 2.6);
    const edges = new THREE.EdgesGeometry(outerGeo);
    outerGeo.dispose();

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x4fd1c0,
      transparent: true,
      opacity: 0.48
    });
    const cubeWire = new THREE.LineSegments(edges, lineMat);
    group.add(cubeWire);

    const innerGeo = new THREE.OctahedronGeometry(1.05, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x4fd1c0,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    this.scene.add(group);
    return {
      group,
      cubeWire,
      innerMesh,
      update: (elapsed) => {
        cubeWire.rotation.y = elapsed * 0.14;
        cubeWire.rotation.x = Math.sin(elapsed * 0.1) * 0.12;
        innerMesh.rotation.y = -elapsed * 0.22;
      },
      dispose: () => {
        edges.dispose();
        lineMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
      }
    };
  }

  setScrollProgress(progress) {
    this.scrollProgress = progress;
  }

  _handleResize() {
    if (this._disposed) return;
    this.isMobile = window.innerWidth < 768;
    this.cameraRig.isMobile = this.isMobile;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this._applyPixelRatio();
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  _handlePointerMove(event) {
    if (this._disposed) return;
    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = -(event.clientY / window.innerHeight) * 2 + 1;

    this.cameraRig.setPointer(nx, ny);
    this.ndcPointer.set(nx, ny);

    // Throttle raycasting to ~30Hz for 60fps budget
    const now = performance.now();
    if (now - this._lastRaycastTime < 33) return;
    this._lastRaycastTime = now;

    this.raycaster.setFromCamera(this.ndcPointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.projectsCluster.hitTargets, false);
    const hitId = hits.length > 0 ? hits[0].object.userData.projectId : null;

    if (hitId !== this.hoveredProjectId) {
      this.hoveredProjectId = hitId;
      this.projectsCluster.setHovered(hitId);
      document.body.style.cursor = hitId ? 'pointer' : '';
    }
  }

  _handleClick(event) {
    if (this._disposed) return;
    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = -(event.clientY / window.innerHeight) * 2 + 1;
    this.ndcPointer.set(nx, ny);
    this.raycaster.setFromCamera(this.ndcPointer, this.camera);

    const hits = this.raycaster.intersectObjects(this.projectsCluster.hitTargets, false);
    if (hits.length > 0 && this.onSelectProject) {
      this.onSelectProject(hits[0].object.userData.projectId);
    }
  }

  _handleVisibilityChange() {
    if (document.hidden) {
      this._stopLoop();
    } else if (!this._disposed) {
      this.clock.getDelta();
      this._startLoop();
    }
  }

  _startLoop() {
    if (this._rafId !== null || this._disposed) return;
    const tick = () => {
      if (this._disposed) return;
      this._rafId = requestAnimationFrame(tick);

      const elapsed = this.clock.getElapsedTime();
      this.cameraRig.update(elapsed, this.scrollProgress);
      this.networkGraph.update(elapsed, this.contained);
      this.projectsCluster.update(elapsed);
      this.experienceTimeline.update(elapsed);
      this.focusCards.update(elapsed);
      this.educationLattice.update(elapsed);
      this.contactBeacon.update(elapsed);

      this.renderer.render(this.scene, this.camera);
    };
    this._rafId = requestAnimationFrame(tick);
  }

  _stopLoop() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  dispose() {
    this._disposed = true;
    this._stopLoop();
    document.body.style.cursor = '';

    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('click', this._onClick);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);

    this.networkGraph.dispose();
    this.projectsCluster.dispose();
    this.experienceTimeline.dispose();
    this.focusCards.dispose();
    this.educationLattice.dispose();
    this.contactBeacon.dispose();
    this.renderer.dispose();
  }
}
