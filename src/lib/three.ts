// Single Three.js import point - centralized to avoid multiple bundle instances
// All components MUST import THREE from this file, never directly from 'three'
// 
// Note: Multiple WebGL contexts (one per ThreeBackground) are intentional for better
// isolation and performance. Each context is properly managed by threeRendererManager.

// Import warning suppression FIRST
import './suppressThreeWarnings';

import * as THREE from 'three';

export { THREE };
export default THREE;
