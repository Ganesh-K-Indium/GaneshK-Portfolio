import { useMemo, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

import { CLUSTERS } from '../data/clusters.js'

/* deterministic random so the "document" looks the same on every visit */
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}
const gauss = (r) => {
  const u = 1 - r()
  const v = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function buildTargets(dense) {
  const r = rng(7)
  const sx = dense ? 0.03 : 0.046
  const row = dense ? 0.072 : 0.09
  const page = []
  const para = []
  const order = []
  const W = 1.62
  const top = 1.18
  const bottom = -1.2
  let paraId = 0

  for (let p = 0; p < 3; p++) {
    const ox = (p - 1) * 0.32
    const oy = (1 - p) * 0.14
    const oz = -p * 0.42
    const rot = (p - 1) * 0.05
    const cos = Math.cos(rot)
    const sin = Math.sin(rot)
    let y = top
    let line = 0
    let paraLen = 0
    let paraMax = 3 + Math.floor(r() * 4)
    const push = (x, yy) => {
      const jx = x + (r() - 0.5) * 0.006
      const px = jx * cos - yy * sin + ox
      const py = jx * sin + yy * cos + oy
      page.push(px, py, oz)
      para.push(paraId)
      order.push((top - yy) / (top - bottom))
    }
    // heading: thicker, short
    const hLen = W * (0.45 + r() * 0.2)
    for (let x = -W / 2; x < -W / 2 + hLen; x += sx * 0.8) {
      push(x, y)
      push(x, y - 0.025)
    }
    y -= row * 2
    paraId++
    while (y > bottom) {
      const last = paraLen === paraMax - 1
      const indent = paraLen === 0 ? 0.12 : 0
      const len = last ? W * (0.25 + r() * 0.5) : W - indent - r() * 0.08
      // words: gaps every few points
      let x = -W / 2 + indent
      const end = -W / 2 + indent + len
      while (x < end) {
        const word = 2 + Math.floor(r() * 6)
        for (let i = 0; i < word && x < end; i++) {
          push(x, y)
          x += sx
        }
        x += sx * 1.1
      }
      y -= row
      line++
      paraLen++
      if (paraLen >= paraMax) {
        paraLen = 0
        paraMax = 3 + Math.floor(r() * 4)
        paraId++
        y -= row * 0.8
      }
    }
    paraId++
  }

  const n = page.length / 3
  // hubs on a squashed fibonacci sphere
  const hubs = CLUSTERS.map((_, i) => {
    const k = CLUSTERS.length
    const yy = 1 - (i / (k - 1)) * 2
    const rad = Math.sqrt(1 - yy * yy)
    const th = i * 2.399963
    return new THREE.Vector3(Math.cos(th) * rad * 2.0, yy * 1.25, Math.sin(th) * rad * 1.2)
  })
  const graph = new Float32Array(n * 3)
  const cluster = new Uint8Array(n)
  for (let i = 0; i < n; i++) {
    const c = para[i] % CLUSTERS.length
    cluster[i] = c
    const h = hubs[c]
    const d = 0.05 + Math.abs(gauss(r)) * 0.32
    const v = new THREE.Vector3(gauss(r), gauss(r), gauss(r)).normalize().multiplyScalar(d)
    graph[i * 3] = h.x + v.x
    graph[i * 3 + 1] = h.y + v.y
    graph[i * 3 + 2] = h.z + v.z
  }

  // edges: hub ring + cross links + spokes to a few members per cluster
  const edges = []
  for (let i = 0; i < hubs.length; i++) {
    edges.push([-1 - i, -1 - ((i + 1) % hubs.length)])
    if (i % 2 === 0) edges.push([-1 - i, -1 - ((i + 3) % hubs.length)])
  }
  const perCluster = new Array(CLUSTERS.length).fill(0)
  for (let i = 0; i < n; i += 7) {
    const c = cluster[i]
    if (perCluster[c] < 14) {
      edges.push([-1 - c, i])
      perCluster[c]++
    }
  }

  const seed = new Float32Array(n)
  for (let i = 0; i < n; i++) seed[i] = r()

  return { page: new Float32Array(page), graph, order: new Float32Array(order), seed, hubs, edges, n }
}

const vert = /* glsl */ `
  attribute float aHi;
  attribute float aSeed;
  uniform float uMorph;
  uniform float uPix;
  varying float vHi;
  varying float vSeed;
  void main() {
    vHi = aHi;
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float size = mix(2.6, 2.6 + aSeed * 2.2, uMorph) + aHi * 2.6;
    gl_PointSize = size * uPix * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const frag = /* glsl */ `
  uniform float uMorph;
  varying float vHi;
  varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.2, d);
    vec3 paper = vec3(0.925, 0.933, 0.902);
    vec3 fog = vec3(0.56, 0.64, 0.72);
    vec3 hi = vec3(0.949, 0.914, 0.306);
    vec3 col = mix(paper, mix(fog, paper, vSeed), uMorph * 0.7);
    col = mix(col, hi, clamp(vHi * 1.4, 0.0, 1.0));
    float a = (0.5 + vSeed * 0.3 + vHi * 0.5) * edge;
    gl_FragColor = vec4(col, a);
  }
`

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (v) => Math.min(1, Math.max(0, v))

function Field({ progressRef, labelRefs, reduced, dense }) {
  const T = useMemo(() => buildTargets(dense), [dense])
  const group = useRef()
  const points = useRef()
  const lines = useRef()
  const { camera, size, gl } = useThree()

  const pos = useMemo(() => new Float32Array(T.n * 3), [T])
  const hi = useMemo(() => new Float32Array(T.n), [T])
  const linePos = useMemo(() => new Float32Array(T.edges.length * 6), [T])
  const state = useRef({ m: 0, intro: reduced ? 1 : 0, mx: 0, my: 0, moved: false, rx: 0, ry: 0 })
  const ray = useMemo(() => new THREE.Raycaster(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const hubNow = useMemo(() => T.hubs.map(() => new THREE.Vector3()), [T])

  useEffect(() => {
    const onMove = (e) => {
      state.current.mx = (e.clientX / window.innerWidth) * 2 - 1
      state.current.my = -(e.clientY / window.innerHeight) * 2 + 1
      if (e.pointerType === 'mouse') state.current.moved = true
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const uniforms = useMemo(
    () => ({ uMorph: { value: 0 }, uPix: { value: Math.min(window.devicePixelRatio, 2) } }),
    [],
  )

  useFrame((three, dt) => {
    const s = state.current
    const t = three.clock.elapsedTime
    dt = Math.min(dt, 0.05)

    s.intro = Math.min(1, s.intro + dt / 2.2)
    const intro = ease(s.intro)
    s.m += (progressRef.current - s.m) * Math.min(1, dt * 5)
    const m = s.m
    uniforms.uMorph.value = m

    // a ghost highlighter sweeps the lines until a real mouse shows up
    let mx = s.mx
    let my = s.my
    if (!s.moved && !reduced) {
      const k = (t * 0.22) % 1
      mx = 0.1 + Math.sin(t * 1.3) * 0.55
      my = 0.55 - k * 1.2
    }

    // tilt the stack toward the cursor
    const tx = reduced ? 0 : -my * 0.22
    const ty = reduced ? 0 : mx * 0.38 + (1 - intro) * 0.6 + m * t * 0.0
    s.rx += (tx - s.rx) * Math.min(1, dt * 3)
    s.ry += (ty + m * 0.6 + (reduced ? 0 : Math.sin(t * 0.15) * 0.06) - s.ry) * Math.min(1, dt * 3)
    group.current.rotation.set(s.rx + m * 0.15, s.ry, 0)
    if (!dense) {
      // phones: small page above the headline, graph shrinks to fit the width
      group.current.scale.setScalar(0.5 - m * 0.1)
      group.current.position.y = 1.2 - m * 0.8
    }

    // cursor in the stack's local space
    ray.setFromCamera({ x: s.moved || reduced ? s.mx : mx, y: s.moved || reduced ? s.my : my }, camera)
    const hit = ray.ray.intersectPlane(plane, tmp)
    let lx = 99
    let ly = 99
    if (hit) {
      group.current.worldToLocal(hit)
      lx = hit.x
      ly = hit.y
    }
    const R = 0.34
    const decay = Math.pow(0.12, dt)

    const { page, graph, order, seed } = T
    for (let i = 0; i < T.n; i++) {
      const i3 = i * 3
      // intro: graph -> page ; scroll: page -> graph, swept top to bottom like reading
      const local = clamp01(m * 1.7 - order[i] * 0.7)
      const e = ease(local)
      const back = 1 - intro
      const w = clamp01(back + e)
      const wobble = reduced ? 0 : Math.sin(t * 0.8 + seed[i] * 40) * 0.03 * w
      let x = page[i3] + (graph[i3] - page[i3]) * w
      let y = page[i3 + 1] + (graph[i3 + 1] - page[i3 + 1]) * w + wobble
      let z = page[i3 + 2] + (graph[i3 + 2] - page[i3 + 2]) * w

      const dx = x - lx
      const dy = y - ly
      const d = Math.sqrt(dx * dx + dy * dy)
      let h = hi[i] * decay
      if (d < R) {
        const f = 1 - d / R
        h = Math.max(h, f)
        const push = f * f * 0.12 * (1 - w * 0.5)
        x += (dx / (d + 1e-4)) * push
        y += (dy / (d + 1e-4)) * push
        z += f * 0.08
      }
      hi[i] = h
      pos[i3] = x
      pos[i3 + 1] = y
      pos[i3 + 2] = z
    }
    const g = points.current.geometry
    g.attributes.position.needsUpdate = true
    g.attributes.aHi.needsUpdate = true

    // edges + hub labels fade in with the graph
    const gw = clamp01((m - 0.35) / 0.5) * intro
    for (let h = 0; h < T.hubs.length; h++) hubNow[h].copy(T.hubs[h])
    T.edges.forEach(([a, b], k) => {
      const A = a < 0 ? hubNow[-1 - a] : tmp.set(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2])
      linePos[k * 6] = A.x
      linePos[k * 6 + 1] = A.y
      linePos[k * 6 + 2] = A.z
      const B = b < 0 ? hubNow[-1 - b] : tmp.set(pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2])
      linePos[k * 6 + 3] = B.x
      linePos[k * 6 + 4] = B.y
      linePos[k * 6 + 5] = B.z
    })
    lines.current.geometry.attributes.position.needsUpdate = true
    lines.current.material.opacity = gw * 0.28

    const labels = labelRefs.current
    if (labels) {
      for (let h = 0; h < T.hubs.length; h++) {
        const el = labels[h]
        if (!el) continue
        tmp.copy(T.hubs[h]).applyMatrix4(group.current.matrixWorld).project(camera)
        const px = (tmp.x * 0.5 + 0.5) * size.width
        const py = (-tmp.y * 0.5 + 0.5) * size.height
        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -160%)`
        el.style.opacity = gw.toFixed(3)
      }
    }
  })

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
          <bufferAttribute attach="attributes-aHi" args={[hi, 1]} />
          <bufferAttribute attach="attributes-aSeed" args={[T.seed, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vert}
          fragmentShader={frag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={lines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#8FA3B8" transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

function Rig({ offsetX }) {
  const { camera } = useThree()
  useEffect(() => {
    camera.position.set(-offsetX, 0, 6)
    camera.lookAt(-offsetX, 0, 0)
  }, [camera, offsetX])
  return null
}

export default function PaperScene({ progressRef, labelRefs, reduced, compact }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 40, position: [0, 0, 6] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <Rig offsetX={compact ? 0 : 1.45} />
      <Field progressRef={progressRef} labelRefs={labelRefs} reduced={reduced} dense={!compact} />
    </Canvas>
  )
}
