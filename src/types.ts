import type * as THREE from 'three';

export interface ColliderBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface ColliderCylinder {
  x: number;
  z: number;
  radius: number;
  minY: number;
  maxY: number;
}

export interface WalkableSurface {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  priority?: number;
  getHeight: (x: number, z: number) => number | null;
}

export interface AnimatedUpdatable {
  update: (elapsed: number, delta: number, sunElevation: number) => void;
}

export interface TorchPoint {
  position: THREE.Vector3;
  intensity?: number;
  color?: number;
  radius?: number;
}

export type LandmarkId =
  | 'overview'
  | 'fountain'
  | 'agora'
  | 'odeion'
  | 'stadium'
  | 'theater'
  | 'street'
  | 'bath'
  | 'basilica'
  | 'necropolis';

export interface LandmarkInfo {
  id: LandmarkId;
  name: string;
  shortLabel: string;
  subtitle: string;
  period: string;
  dimensions: string;
  description: string;
  highlights: string[];
  mapPos: [number, number];
  walkPos: [number, number, number];
  walkLookAt: [number, number, number];
  orbitPos: [number, number, number];
  orbitTarget: [number, number, number];
  pinPos: [number, number, number];
}

export type QualityLevel = 'low' | 'medium' | 'high';
export type ExplorationMode = 'walk' | 'orbit' | 'tour';

export interface WorldRegistry {
  collidersBox: ColliderBox[];
  collidersCyl: ColliderCylinder[];
  walkableSurfaces: WalkableSurface[];
  updatables: AnimatedUpdatable[];
  torches: TorchPoint[];
  waterMaterials: THREE.ShaderMaterial[];
  flameMaterials: THREE.ShaderMaterial[];
  landmarkPins: Partial<Record<LandmarkId, THREE.Vector3>>;
  toggles: {
    setMedusaCover?: (covered: boolean) => void;
    getMedusaCover?: () => boolean;
  };
  addBoxCollider: (
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
    minZ: number,
    maxZ: number
  ) => void;
  addCenteredBoxCollider: (
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number
  ) => void;
  addCylCollider: (
    x: number,
    z: number,
    radius: number,
    minY: number,
    maxY: number
  ) => void;
  addWalkable: (surface: WalkableSurface) => void;
  addFlatWalkable: (
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number,
    y: number,
    priority?: number
  ) => void;
  addUpdatable: (updatable: AnimatedUpdatable) => void;
  addTorch: (torch: TorchPoint) => void;
}

export function createWorldRegistry(): WorldRegistry {
  const registry: WorldRegistry = {
    collidersBox: [],
    collidersCyl: [],
    walkableSurfaces: [],
    updatables: [],
    torches: [],
    waterMaterials: [],
    flameMaterials: [],
    landmarkPins: {},
    toggles: {},
    addBoxCollider(minX, maxX, minY, maxY, minZ, maxZ) {
      registry.collidersBox.push({ minX, maxX, minY, maxY, minZ, maxZ });
    },
    addCenteredBoxCollider(cx, cy, cz, w, h, d) {
      registry.collidersBox.push({
        minX: cx - w * 0.5,
        maxX: cx + w * 0.5,
        minY: cy - h * 0.5,
        maxY: cy + h * 0.5,
        minZ: cz - d * 0.5,
        maxZ: cz + d * 0.5,
      });
    },
    addCylCollider(x, z, radius, minY, maxY) {
      registry.collidersCyl.push({ x, z, radius, minY, maxY });
    },
    addWalkable(surface) {
      registry.walkableSurfaces.push(surface);
    },
    addFlatWalkable(minX, maxX, minZ, maxZ, y, priority = 1) {
      registry.walkableSurfaces.push({
        minX,
        maxX,
        minZ,
        maxZ,
        priority,
        getHeight: () => y,
      });
    },
    addUpdatable(updatable) {
      registry.updatables.push(updatable);
    },
    addTorch(torch) {
      registry.torches.push(torch);
    },
  };
  return registry;
}
