import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

interface SpaceSceneProps {
  height?: number
  unlockedCount: number // 0-9, counted from the OUTERMOST planet inward
  onPlanetClick: (index: number) => void
}

// index 0 = closest to the sun ... index 8 = farthest (Pluto).
// Unlocking proceeds from the LAST entry (index 8) toward index 0.
// Relative sizes/distances loosely follow real proportions (compressed for a readable scene).
const PLANETS = [
  { name: 'Меркури', radius: 0.16, orbit: 2.6, speed: 1.6, color: 0xa8a2a0 },
  { name: 'Сугар', radius: 0.3, orbit: 3.6, speed: 1.2, color: 0xe8cd8e },
  { name: 'Дэлхий', radius: 0.32, orbit: 4.8, speed: 1.0, color: 0x3d7cf7 },
  { name: 'Ангараг', radius: 0.2, orbit: 6.0, speed: 0.82, color: 0xc1440e },
  { name: 'Бархасбадь', radius: 1.15, orbit: 8.4, speed: 0.55, color: 0xd8ae70 },
  { name: 'Санчир', radius: 0.98, orbit: 11.0, speed: 0.42, color: 0xe8d6ab, ring: true },
  { name: 'Тэнгэрийн ван', radius: 0.62, orbit: 13.2, speed: 0.32, color: 0xa9e4ea },
  { name: 'Далайн ван', radius: 0.6, orbit: 15.0, speed: 0.26, color: 0x5a7ff0 },
  { name: 'Плутон', radius: 0.12, orbit: 16.6, speed: 0.2, color: 0xc4bab0 },
]

const LOCKED_COLOR = 0x4a4a58

export default function SpaceScene({ height = 420, unlockedCount, onPlanetClick }: SpaceSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const unlockedCountRef = useRef(unlockedCount)
  unlockedCountRef.current = unlockedCount

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const width = container.clientWidth
    const h = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / h, 0.1, 200)
    camera.position.set(0, 9, 20)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const sunLight = new THREE.PointLight(0xfff2d0, 4.2, 120)
    scene.add(sunLight)

    const starGeo = new THREE.BufferGeometry()
    const starCount = 900
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const r = 40 + Math.random() * 60
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, sizeAttenuation: true })
    scene.add(new THREE.Points(starGeo, starMat))

    const sunCanvas = document.createElement('canvas')
    sunCanvas.width = 256
    sunCanvas.height = 256
    const sunCtx = sunCanvas.getContext('2d')!
    const grad = sunCtx.createRadialGradient(128, 128, 10, 128, 128, 128)
    grad.addColorStop(0, '#fffbe6')
    grad.addColorStop(0.4, '#ffe07a')
    grad.addColorStop(0.75, '#ffb020')
    grad.addColorStop(1, '#ff8c1a')
    sunCtx.fillStyle = grad
    sunCtx.fillRect(0, 0, 256, 256)
    sunCtx.globalAlpha = 0.12
    sunCtx.fillStyle = '#ffffff'
    for (let i = 0; i < 40; i++) {
      const rx = Math.random() * 256
      const ry = Math.random() * 256
      const rr = 4 + Math.random() * 14
      sunCtx.beginPath()
      sunCtx.arc(rx, ry, rr, 0, Math.PI * 2)
      sunCtx.fill()
    }
    const sunTexture = new THREE.CanvasTexture(sunCanvas)

    const sunMat = new THREE.MeshStandardMaterial({
      map: sunTexture,
      emissive: 0xffb020,
      emissiveMap: sunTexture,
      emissiveIntensity: 1.6,
    })
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.3, 48, 48), sunMat)
    scene.add(sun)

    const coronaMat = new THREE.MeshBasicMaterial({ color: 0xffcf6b, transparent: true, opacity: 0.18, side: THREE.BackSide })
    const corona = new THREE.Mesh(new THREE.SphereGeometry(1.75, 32, 32), coronaMat)
    scene.add(corona)
    const corona2Mat = new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: 0.1, side: THREE.BackSide })
    const corona2 = new THREE.Mesh(new THREE.SphereGeometry(2.2, 32, 32), corona2Mat)
    scene.add(corona2)

    const planetGroup = new THREE.Group()
    scene.add(planetGroup)
    const planetMeshes: { mesh: THREE.Mesh; orbit: number; speed: number; angle: number; index: number; baseColor: number }[] = []

    PLANETS.forEach((p, i) => {
      const orbitCurve = new THREE.EllipseCurve(0, 0, p.orbit, p.orbit, 0, Math.PI * 2, false, 0)
      const orbitPoints = orbitCurve.getPoints(96).map((pt) => new THREE.Vector3(pt.x, 0, pt.y))
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints)
      const orbitMat = new THREE.LineBasicMaterial({ color: 0x3a3a55, transparent: true, opacity: 0.35 })
      planetGroup.add(new THREE.Line(orbitGeo, orbitMat))

      const mat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.7 })
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 24, 24), mat)
      const angle = (i / PLANETS.length) * Math.PI * 2
      mesh.position.set(Math.cos(angle) * p.orbit, 0, Math.sin(angle) * p.orbit)
      mesh.userData.index = i
      planetGroup.add(mesh)

      if (p.ring) {
        const ringGeo = new THREE.RingGeometry(p.radius * 1.4, p.radius * 2.1, 48)
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xd8c9a3, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.rotation.x = Math.PI / 2.3
        mesh.add(ring)
      }

      planetMeshes.push({ mesh, orbit: p.orbit, speed: p.speed, angle, index: i, baseColor: p.color })
    })

    function isUnlocked(index: number) {
      return PLANETS.length - 1 - index < unlockedCountRef.current
    }
    function isNextUp(index: number) {
      return PLANETS.length - 1 - index === unlockedCountRef.current
    }

    function refreshPlanetAppearance() {
      planetMeshes.forEach((p) => {
        const mat = p.mesh.material as THREE.MeshStandardMaterial
        if (isUnlocked(p.index)) {
          mat.color.set(p.baseColor)
          mat.emissive.set(0x000000)
          mat.emissiveIntensity = 0
        } else if (isNextUp(p.index)) {
          mat.color.set(p.baseColor)
          mat.emissive.set(0x9678ff)
          mat.emissiveIntensity = 0.5
        } else {
          mat.color.set(LOCKED_COLOR)
          mat.emissive.set(0x000000)
          mat.emissiveIntensity = 0
        }
      })
    }
    refreshPlanetAppearance()

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    function handleClick(event: MouseEvent) {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(planetMeshes.map((p) => p.mesh))
      if (hits.length > 0) {
        const idx = (hits[0].object as THREE.Mesh).userData.index as number
        if (isUnlocked(idx)) onPlanetClick(idx)
      }
    }
    renderer.domElement.addEventListener('click', handleClick)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.minDistance = 6
    controls.maxDistance = 45
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.35

    const clock = new THREE.Clock()
    let animationFrameId: number
    function animate() {
      animationFrameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      planetMeshes.forEach((p) => {
        const a = p.angle + t * p.speed * 0.25
        p.mesh.position.set(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit)
        p.mesh.rotation.y += 0.01
        if (isNextUp(p.index)) {
          const s = 1 + Math.sin(t * 3) * 0.08
          p.mesh.scale.setScalar(s)
        } else {
          p.mesh.scale.setScalar(1)
        }
      })
      sun.rotation.y += 0.0015
      corona.scale.setScalar(1 + Math.sin(t * 0.8) * 0.03)
      corona2.scale.setScalar(1 + Math.sin(t * 0.6 + 1) * 0.04)

      refreshPlanetAppearance()

      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    function handleResize() {
      if (!container) return
      const newWidth = container.clientWidth
      const newHeight = container.clientHeight
      camera.aspect = newWidth / newHeight
      camera.updateProjectionMatrix()
      renderer.setSize(newWidth, newHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('click', handleClick)
      cancelAnimationFrame(animationFrameId)
      controls.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height }}
      className="rounded-xl2 overflow-hidden cursor-grab active:cursor-grabbing"
    />
  )
}
