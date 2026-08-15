
import * as THREE from 'three';

const noiseGLSL =  `
float hash(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float noise3d(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float n000 = hash(i + vec3(0,0,0));
  float n100 = hash(i + vec3(1,0,0));
  float n010 = hash(i + vec3(0,1,0));
  float n110 = hash(i + vec3(1,1,0));
  float n001 = hash(i + vec3(0,0,1));
  float n101 = hash(i + vec3(1,0,1));
  float n011 = hash(i + vec3(0,1,1));
  float n111 = hash(i + vec3(1,1,1));

  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}
`;

export interface DissolveUniforms {
  uProgress: { value: number };
  uEdgeWidth: { value: number };
  uEdgeColor: { value: THREE.Color };
  uEdgeIntensity: { value: number };
  uNoiseScale: { value: number };
}

export function applyDissolve(material: THREE.Material): DissolveUniforms {
  const uniforms: DissolveUniforms = {
    uProgress: { value: 0 },
    uEdgeWidth: { value: 0.08 },
    uEdgeColor: { value: new THREE.Color(0x00e0ff) }, 
    uEdgeIntensity: { value: 3.0 },
    uNoiseScale: { value: 3.5 },
  };

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 vDissolvePos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\nvDissolvePos = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vDissolvePos;
        uniform float uProgress;
        uniform float uEdgeWidth;
        uniform vec3 uEdgeColor;
        uniform float uEdgeIntensity;
        uniform float uNoiseScale;
        ${noiseGLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `#include <dithering_fragment>
        float n = noise3d(vDissolvePos * uNoiseScale);
float diff = uProgress - n;       
if (diff < 0.0) discard;          
float edge = 1.0 - smoothstep(0.0, uEdgeWidth, diff);
gl_FragColor.rgb += uEdgeColor * edge * uEdgeIntensity;
        `
      );
  };

  material.needsUpdate = true;
  return uniforms;
}