import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  varying vec2 vUv;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
  }
`

const fragmentShader = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float smoothCircle(vec2 uv, vec2 center, float radius, float edgeWidth) {
    float d = distance(uv, center);
    float edge = edgeWidth * 0.5;
    return 1.0 - smoothstep(radius - edge, radius + edge, d);
  }

  void main() {
    vec2 uv = (vUv - 0.5) * uResolution / uResolution.y;
    float t = uTime * 0.05;
    vec2 center = vec2(0.0);
    float noiseCenter = noise(vec2(t * 0.3, t * 0.2)) * 0.15;
    center += vec2(noiseCenter, noise(noiseCenter + vec2(t * 0.1, -t * 0.15)) * 0.15);
    float radius = 0.4 + sin(t * 0.5) * 0.05;
    vec3 coreColor = vec3(0.78, 0.98, 0.46);
    vec3 midColor = vec3(0.46, 0.94, 0.98);
    float shape = smoothCircle(uv, center, radius, 0.15);
    float r = length(uv - center) + noise(uv * 3.0 + t * 0.1) * 0.1;
    float colorMix = smoothstep(0.0, radius, r);
    vec3 finalColor = mix(coreColor, midColor, colorMix);
    float breath = 0.5 + 0.5 * sin(t * 1.5);
    finalColor *= shape * (0.8 + breath * 0.2);
    gl_FragColor = vec4(finalColor, shape * 0.9);
  }
`

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    []
  )

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial
      material.uniforms.uTime.value = state.clock.elapsedTime
      material.uniforms.uResolution.value.set(size.width, size.height)
    }
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  )
}

export default function LuminousCore() {
  return (
    <div className="canvas-container h-full w-full">
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 1], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  )
}
