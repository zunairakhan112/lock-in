// Singleton Three.js renderer manager to properly handle multiple renderers
// Each renderer is tracked and disposed properly to avoid memory leaks
import { THREE } from './three';

class ThreeRendererManager {
  private static instance: ThreeRendererManager;
  private renderers: Map<string, THREE.WebGLRenderer> = new Map();
  private contexts: Map<string, { scene: THREE.Scene; camera: THREE.Camera }> = new Map();

  private constructor() {
    // Cleanup on page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.disposeAll();
      });
    }
  }

  static getInstance(): ThreeRendererManager {
    if (!ThreeRendererManager.instance) {
      ThreeRendererManager.instance = new ThreeRendererManager();
    }
    return ThreeRendererManager.instance;
  }

  createRenderer(id: string, container: HTMLElement): THREE.WebGLRenderer {
    // Dispose old renderer if exists
    if (this.renderers.has(id)) {
      this.disposeRenderer(id);
    }

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true
    });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    
    this.renderers.set(id, renderer);
    return renderer;
  }

  registerContext(id: string, scene: THREE.Scene, camera: THREE.Camera) {
    this.contexts.set(id, { scene, camera });
  }

  disposeRenderer(id: string) {
    const renderer = this.renderers.get(id);
    if (renderer) {
      // Properly dispose of WebGL context
      renderer.dispose();
      renderer.forceContextLoss();
      this.renderers.delete(id);
    }
    
    // Clean up context reference
    this.contexts.delete(id);
  }

  disposeAll() {
    this.renderers.forEach((renderer, id) => {
      renderer.dispose();
      renderer.forceContextLoss();
    });
    this.renderers.clear();
    this.contexts.clear();
  }

  getRendererCount(): number {
    return this.renderers.size;
  }
}

export const threeRendererManager = ThreeRendererManager.getInstance();
