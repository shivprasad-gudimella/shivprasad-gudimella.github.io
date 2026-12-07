/**
 * Manages clean transition into and out of 2D fallback mode when WebGL is
 * unavailable, prefers-reduced-motion is active, or the user clicks "Skip animation".
 */
export class Fallback2D {
  constructor(toggleBtn, { onEnable3D, onDisable3D } = {}) {
    this.toggleBtn = toggleBtn;
    this.onEnable3D = onEnable3D;
    this.onDisable3D = onDisable3D;
    this.is2D = false;

    this.toggleBtn.addEventListener('click', () => {
      if (this.is2D) {
        this.exit2D();
      } else {
        this.enter2D();
      }
    });
  }

  enter2D({ lockToggle = false, reasonLabel = 'Enable 3D' } = {}) {
    this.is2D = true;
    document.body.classList.add('mode-2d');
    this.toggleBtn.setAttribute('aria-pressed', 'true');
    this.toggleBtn.textContent = lockToggle ? '2D mode active' : reasonLabel;
    this.toggleBtn.disabled = lockToggle;

    if (this.onDisable3D) {
      this.onDisable3D();
    }
  }

  exit2D() {
    if (this.toggleBtn.disabled) return;
    this.is2D = false;
    document.body.classList.remove('mode-2d');
    this.toggleBtn.setAttribute('aria-pressed', 'false');
    this.toggleBtn.textContent = 'Skip animation';

    if (this.onEnable3D) {
      this.onEnable3D();
    }
  }
}
