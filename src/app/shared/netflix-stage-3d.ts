import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  DestroyRef,
  ElementRef,
  inject,
  input,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtCanvas, NgtCanvasContent } from 'angular-three/dom';
import * as THREE from 'three';

extend({
  Group: THREE.Group,
  Mesh: THREE.Mesh,
  Points: THREE.Points,
  BufferGeometry: THREE.BufferGeometry,
  BufferAttribute: THREE.BufferAttribute,
  IcosahedronGeometry: THREE.IcosahedronGeometry,
  OctahedronGeometry: THREE.OctahedronGeometry,
  SphereGeometry: THREE.SphereGeometry,
  TorusGeometry: THREE.TorusGeometry,
  MeshStandardMaterial: THREE.MeshStandardMaterial,
  MeshPhongMaterial: THREE.MeshPhongMaterial,
  MeshBasicMaterial: THREE.MeshBasicMaterial,
  PointsMaterial: THREE.PointsMaterial,
  AmbientLight: THREE.AmbientLight,
  PointLight: THREE.PointLight,
  DirectionalLight: THREE.DirectionalLight,
});

const SUN_DIRECTION = new THREE.Vector3(7.5, 3.8, 9.5).normalize();

@Component({
  selector: 'app-netflix-scene',
  imports: [NgtArgs],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (variant() === 'macos') {
      <ngt-ambient-light [intensity]="0.16" color="#8cb4ff" />
      <ngt-directional-light [position]="[7.5, 3.8, 9.5]" [intensity]="3.3" color="#fff9ee" />
      <ngt-point-light [position]="[-7, -2.5, -3]" [intensity]="1.8" color="#1e3a8a" />

      <ngt-group #rig [position]="[1.85, -0.35, -0.3]" [rotation]="[0.2, 0, -0.41]">
        <ngt-mesh #outer [rotation]="[0, -1.65, 0]">
          <ngt-sphere-geometry *args="[2.38, 72, 72]" />
          <ngt-mesh-phong-material
            [map]="earthMap"
            [normalMap]="earthNormalMap"
            [normalScale]="normalScale"
            [specularMap]="earthSpecularMap"
            [specular]="'#4c86c6'"
            [shininess]="26"
          />
        </ngt-mesh>

        <ngt-mesh #core [rotation]="[0, -1.65, 0]">
          <ngt-sphere-geometry *args="[2.415, 64, 64]" />
          <ngt-mesh-phong-material
            [map]="cloudsMap"
            [transparent]="true"
            [opacity]="0.82"
            [depthWrite]="false"
            [shininess]="4"
          />
        </ngt-mesh>

        @if (atmosphereInnerMat) {
          <ngt-mesh [material]="atmosphereInnerMat">
            <ngt-sphere-geometry *args="[2.44, 64, 64]" />
          </ngt-mesh>
        }

        @if (atmosphereOuterMat) {
          <ngt-mesh #ringA [material]="atmosphereOuterMat">
            <ngt-sphere-geometry *args="[2.62, 64, 64]" />
          </ngt-mesh>
        }

        <ngt-mesh #ringB [position]="[-5.1, 2.05, -3.4]">
          <ngt-sphere-geometry *args="[0.42, 48, 48]" />
          <ngt-mesh-standard-material [map]="moonMap" [roughness]="0.96" [metalness]="0.02" />
        </ngt-mesh>
      </ngt-group>

      <ngt-points #dust>
        <ngt-buffer-geometry>
          <ngt-buffer-attribute attach="attributes.position" *args="[starField.positions, 3]" />
          <ngt-buffer-attribute attach="attributes.color" *args="[starField.colors, 3]" />
        </ngt-buffer-geometry>
        <ngt-points-material
          [map]="starSprite"
          [size]="0.14"
          [vertexColors]="true"
          [transparent]="true"
          [opacity]="0.95"
          [alphaTest]="0.01"
          [depthWrite]="false"
          [blending]="additiveBlending"
          [sizeAttenuation]="true"
        />
      </ngt-points>

      <ngt-points #milkyWay>
        <ngt-buffer-geometry>
          <ngt-buffer-attribute attach="attributes.position" *args="[milkyWayField.positions, 3]" />
          <ngt-buffer-attribute attach="attributes.color" *args="[milkyWayField.colors, 3]" />
        </ngt-buffer-geometry>
        <ngt-points-material
          [map]="starSprite"
          [size]="0.09"
          [vertexColors]="true"
          [transparent]="true"
          [opacity]="0.62"
          [alphaTest]="0.01"
          [depthWrite]="false"
          [blending]="additiveBlending"
          [sizeAttenuation]="true"
        />
      </ngt-points>
    } @else {
      <ngt-ambient-light [intensity]="0.45" />
      <ngt-directional-light [position]="[6, 5, 6]" [intensity]="1.1" [color]="accent()" />
      <ngt-point-light [position]="[-5, -3, 4]" [intensity]="18" [color]="secondary()" />
      <ngt-point-light [position]="[4, 2, 3]" [intensity]="22" [color]="accent()" />

      <ngt-group #rig [position]="[2.1, 0.15, -0.4]">
        <ngt-mesh #outer>
          <ngt-icosahedron-geometry *args="[2.05, 1]" />
          <ngt-mesh-standard-material
            [color]="accent()"
            [emissive]="accent()"
            [emissiveIntensity]="0.38"
            [wireframe]="true"
            [transparent]="true"
            [opacity]="0.34"
          />
        </ngt-mesh>

        <ngt-mesh #core>
          <ngt-octahedron-geometry *args="[1.12, 0]" />
          <ngt-mesh-standard-material
            [color]="secondary()"
            [emissive]="accent()"
            [emissiveIntensity]="0.48"
            [roughness]="0.22"
            [metalness]="0.82"
            [transparent]="true"
            [opacity]="0.76"
          />
        </ngt-mesh>

        <ngt-mesh #ringA [rotation]="[1.15, 0.4, 0]">
          <ngt-torus-geometry *args="[2.65, 0.018, 12, 96]" />
          <ngt-mesh-basic-material [color]="accent()" [transparent]="true" [opacity]="0.42" />
        </ngt-mesh>

        <ngt-mesh #ringB [rotation]="[-0.75, 0.9, 0.3]">
          <ngt-torus-geometry *args="[3.2, 0.012, 12, 96]" />
          <ngt-mesh-basic-material [color]="secondary()" [transparent]="true" [opacity]="0.26" />
        </ngt-mesh>
      </ngt-group>

      <ngt-points #dust>
        <ngt-buffer-geometry>
          <ngt-buffer-attribute attach="attributes.position" *args="[particlePositions, 3]" />
        </ngt-buffer-geometry>
        <ngt-points-material
          [color]="accent()"
          [size]="0.042"
          [transparent]="true"
          [opacity]="0.55"
          [sizeAttenuation]="true"
        />
      </ngt-points>
    }
  `,
})
export class NetflixScene {
  readonly accent = input('#e50914');
  readonly secondary = input('#ff4d5a');
  readonly variant = input<'netflix' | 'macos'>('netflix');

  private readonly rigRef = viewChild<ElementRef<THREE.Group>>('rig');
  private readonly outerRef = viewChild<ElementRef<THREE.Mesh>>('outer');
  private readonly coreRef = viewChild<ElementRef<THREE.Mesh>>('core');
  private readonly ringARef = viewChild<ElementRef<THREE.Mesh>>('ringA');
  private readonly ringBRef = viewChild<ElementRef<THREE.Object3D>>('ringB');
  private readonly dustRef = viewChild<ElementRef<THREE.Points>>('dust');
  private readonly milkyWayRef = viewChild<ElementRef<THREE.Points>>('milkyWay');

  protected readonly additiveBlending = THREE.AdditiveBlending;
  protected readonly normalScale = new THREE.Vector2(0.85, 0.85);
  protected readonly particlePositions = createParticles(220, 16, 9, 8);
  protected readonly starField = createStarField(2200, false);
  protected readonly milkyWayField = createStarField(950, true);

  protected readonly earthMap: THREE.Texture | null;
  protected readonly earthNormalMap: THREE.Texture | null;
  protected readonly earthSpecularMap: THREE.Texture | null;
  protected readonly cloudsMap: THREE.Texture | null;
  protected readonly moonMap: THREE.Texture | null;
  protected readonly starSprite: THREE.CanvasTexture | null;
  protected readonly atmosphereOuterMat: THREE.ShaderMaterial | null;
  protected readonly atmosphereInnerMat: THREE.ShaderMaterial | null;

  private pointerX = 0;
  private pointerY = 0;
  private reducedMotion = false;

  constructor() {
    const platformId = inject(PLATFORM_ID);
    const destroyRef = inject(DestroyRef);

    if (isPlatformBrowser(platformId)) {
      const loader = new THREE.TextureLoader();

      const loadColor = (path: string, anisotropy: number) => {
        const tex = loader.load(path);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = anisotropy;
        return tex;
      };

      this.earthMap = loadColor('/textures/earth_atmos_2048.jpg', 8);
      this.earthNormalMap = loader.load('/textures/earth_normal_2048.jpg');
      this.earthSpecularMap = loader.load('/textures/earth_specular_2048.jpg');
      this.cloudsMap = loadColor('/textures/earth_clouds_1024.png', 4);
      this.moonMap = loadColor('/textures/moon_1024.jpg', 4);
      this.starSprite = createStarSprite();
      this.atmosphereOuterMat = createAtmosphereShader('outer');
      this.atmosphereInnerMat = createAtmosphereShader('inner');

      destroyRef.onDestroy(() => {
        this.earthMap?.dispose();
        this.earthNormalMap?.dispose();
        this.earthSpecularMap?.dispose();
        this.cloudsMap?.dispose();
        this.moonMap?.dispose();
        this.starSprite?.dispose();
        this.atmosphereOuterMat?.dispose();
        this.atmosphereInnerMat?.dispose();
      });

      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const onMove = (e: PointerEvent) => {
        this.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        this.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('pointermove', onMove));
    } else {
      this.earthMap = null;
      this.earthNormalMap = null;
      this.earthSpecularMap = null;
      this.cloudsMap = null;
      this.moonMap = null;
      this.starSprite = null;
      this.atmosphereOuterMat = null;
      this.atmosphereInnerMat = null;
    }

    beforeRender(({ clock, camera }) => {
      const t = clock.getElapsedTime();
      const speed = this.reducedMotion ? 0.1 : 1;

      if (this.variant() === 'macos') {
        const earth = this.outerRef()?.nativeElement;
        if (earth) {
          earth.rotation.y = -1.65 + t * 0.048 * speed;
        }
        const clouds = this.coreRef()?.nativeElement;
        if (clouds) {
          clouds.rotation.y = -1.65 + t * 0.068 * speed;
        }
        const moon = this.ringBRef()?.nativeElement;
        if (moon) {
          moon.rotation.y = 0.6 + t * 0.022 * speed;
        }
        const stars = this.dustRef()?.nativeElement;
        if (stars) {
          stars.rotation.y = t * 0.004 * speed;
          stars.rotation.x = t * 0.0015 * speed;
        }
        const mw = this.milkyWayRef()?.nativeElement;
        if (mw) {
          mw.rotation.y = t * 0.004 * speed;
          mw.rotation.x = t * 0.0015 * speed;
        }
      } else {
        const outer = this.outerRef()?.nativeElement;
        if (outer) {
          outer.rotation.y = t * 0.16 * speed;
          outer.rotation.x = Math.sin(t * 0.22 * speed) * 0.25;
        }
        const core = this.coreRef()?.nativeElement;
        if (core) {
          core.rotation.y = -t * 0.28 * speed;
          core.rotation.z = t * 0.18 * speed;
          core.position.y = Math.sin(t * 0.9 * speed) * 0.14;
        }
        const ringA = this.ringARef()?.nativeElement;
        if (ringA) {
          ringA.rotation.z = t * 0.2 * speed;
        }
        const ringB = this.ringBRef()?.nativeElement;
        if (ringB) {
          ringB.rotation.z = -t * 0.14 * speed;
        }
        const dust = this.dustRef()?.nativeElement;
        if (dust) {
          dust.rotation.y = t * 0.02 * speed;
        }
      }

      const rig = this.rigRef()?.nativeElement;
      if (rig && !this.reducedMotion) {
        const targetY = this.pointerX * (this.variant() === 'macos' ? 0.1 : 0.22);
        const targetX = (this.variant() === 'macos' ? 0.2 : 0) - this.pointerY * 0.08;
        rig.rotation.y += (targetY - rig.rotation.y) * 0.025;
        rig.rotation.x += (targetX - rig.rotation.x) * 0.025;
      }

      if (!this.reducedMotion) {
        camera.position.x += (this.pointerX * 0.32 - camera.position.x) * 0.025;
        camera.position.y += (this.pointerY * 0.2 - camera.position.y) * 0.025;
        camera.lookAt(0, 0, 0);
      }
    });
  }
}

@Component({
  selector: 'app-netflix-stage-3d',
  imports: [NgtCanvas, NgtCanvasContent, NetflixScene],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isBrowser()) {
      <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ngt-canvas
          class="block size-full"
          [dpr]="[1, 2]"
          [gl]="{ alpha: true, antialias: true, powerPreference: 'high-performance' }"
          [camera]="{ position: [0, 0, 7.2], fov: 46 }"
        >
          <app-netflix-scene *canvasContent [accent]="accent()" [secondary]="secondary()" [variant]="variant()" />
        </ngt-canvas>
      </div>
    }
  `,
})
export class NetflixStage3d {
  readonly accent = input('#e50914');
  readonly secondary = input('#ff4d5a');
  readonly variant = input<'netflix' | 'macos'>('netflix');
  protected readonly isBrowser = signal(isPlatformBrowser(inject(PLATFORM_ID)));
}

function createParticles(count: number, sx: number, sy: number, sz: number): Float32Array {
  const arr = new Float32Array(count * 3);
  let seed = 4205;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (next() - 0.5) * sx;
    arr[i * 3 + 1] = (next() - 0.5) * sy;
    arr[i * 3 + 2] = (next() - 0.5) * sz - 2.2;
  }
  return arr;
}

function createStarField(
  count: number,
  galacticBand: boolean,
): { positions: Float32Array; colors: Float32Array } {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  let seed = galacticBand ? 7331 : 2026;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Realistic O/B/A/F/G/K stellar color palette
  const palette: [number, number, number][] = [
    [0.76, 0.86, 1.0],
    [0.92, 0.96, 1.0],
    [1.0, 1.0, 1.0],
    [1.0, 0.95, 0.84],
    [1.0, 0.84, 0.66],
  ];

  for (let i = 0; i < count; i++) {
    const r = galacticBand ? 14 + next() * 14 : 11 + next() * 19;
    const theta = next() * Math.PI * 2;
    let x: number;
    let y: number;
    let z: number;

    if (galacticBand) {
      const spread = (next() - 0.5 + (next() - 0.5)) * 0.24;
      const gx = r * Math.cos(theta);
      const gy = r * spread;
      const gz = r * Math.sin(theta);
      const tilt = 0.52;
      x = gx;
      y = gy * Math.cos(tilt) - gz * Math.sin(tilt);
      z = gy * Math.sin(tilt) + gz * Math.cos(tilt) - 4;
    } else {
      const u = next() * 2 - 1;
      const s = Math.sqrt(1 - u * u);
      x = r * s * Math.cos(theta);
      y = r * s * Math.sin(theta);
      z = r * u - 3;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const c = palette[Math.floor(next() * palette.length)];
    const brightness = galacticBand ? 0.45 + next() * 0.5 : 0.55 + next() * 0.45;
    colors[i * 3] = c[0] * brightness;
    colors[i * 3 + 1] = c[1] * brightness;
    colors[i * 3 + 2] = c[2] * brightness;
  }

  return { positions, colors };
}

function createStarSprite(): THREE.CanvasTexture {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(235, 244, 255, 0.85)');
  grad.addColorStop(0.6, 'rgba(180, 210, 255, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAtmosphereShader(layer: 'outer' | 'inner'): THREE.ShaderMaterial {
  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vWorldNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader =
    layer === 'outer'
      ? `
    uniform vec3 uSunDir;
    varying vec3 vNormal;
    varying vec3 vWorldNormal;
    void main() {
      float fresnel = pow(max(0.0, 0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.4);
      float daySide = smoothstep(-0.35, 0.72, dot(vWorldNormal, uSunDir));
      vec3 glow = mix(vec3(0.08, 0.26, 0.68), vec3(0.32, 0.72, 1.0), daySide);
      float alpha = fresnel * (0.22 + 0.88 * daySide);
      gl_FragColor = vec4(glow, alpha);
    }
  `
      : `
    uniform vec3 uSunDir;
    varying vec3 vNormal;
    varying vec3 vWorldNormal;
    void main() {
      float rim = pow(1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0))), 4.2);
      float daySide = smoothstep(-0.2, 0.8, dot(vWorldNormal, uSunDir));
      vec3 haze = vec3(0.36, 0.74, 1.0);
      gl_FragColor = vec4(haze, rim * (0.14 + 0.48 * daySide));
    }
  `;

  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: SUN_DIRECTION },
    },
    vertexShader,
    fragmentShader,
    blending: THREE.AdditiveBlending,
    side: layer === 'outer' ? THREE.BackSide : THREE.FrontSide,
    transparent: true,
    depthWrite: false,
  });
}
