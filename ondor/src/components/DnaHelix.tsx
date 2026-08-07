import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

interface DnaHelixProps {
  height?: number
  className?: string
}

/** Interactive, mouse-draggable 3D DNA helix. Purely decorative/thematic (genetics
 *  narrative) — not a scientifically precise molecular model. */
export default function DnaHelix({ height = 320, className = '' }: DnaHelixProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const width = container.clientWidth
    const h = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / h, 0.1, 100)
    camera.position.set(0, 0, 9)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.8))
    const dirLight = new THREE.DirectionalLight(0xffffff, 1)
    dirLight.position.set(4, 6, 5)
    scene.add(dirLight)
    const rimLight = new THREE.DirectionalLight(0x9678ff, 0.6)
    rimLight.position.set(-4, -3, -4)
    scene.add(rimLight)

    const group = new THREE.Group()
    scene.add(group)

    const materialA = new THREE.MeshStandardMaterial({ color: 0x7b5cf0, roughness: 0.35, metalness: 0.15 })
    const materialB = new THREE.MeshStandardMaterial({ color: 0x3d7cf7, roughness: 0.35, metalness: 0.15 })
    const rungMaterial = new THREE.MeshStandardMaterial({ color: 0xd3c9ff, roughness: 0.6, metalness: 0.05 })

    const sphereGeo = new THREE.SphereGeometry(0.22, 20, 20)
    const turns = 4
    const pointsPerTurn = 10
    const totalPoints = turns * pointsPerTurn
    const radius = 1.6
    const verticalSpan = 7

    const strandA: THREE.Vector3[] = []
    const strandB: THREE.Vector3[] = []

    for (let i = 0; i <= totalPoints; i++) {
      const t = i / totalPoints
      const angle = t * turns * Math.PI * 2
      const y = verticalSpan / 2 - t * verticalSpan

      const ax = Math.cos(angle) * radius
      const az = Math.sin(angle) * radius
      const bx = Math.cos(angle + Math.PI) * radius
      const bz = Math.sin(angle + Math.PI) * radius

      const pointA = new THREE.Vector3(ax, y, az)
      const pointB = new THREE.Vector3(bx, y, bz)
      strandA.push(pointA)
      strandB.push(pointB)

      const nodeA = new THREE.Mesh(sphereGeo, materialA)
      nodeA.position.copy(pointA)
      group.add(nodeA)

      const nodeB = new THREE.Mesh(sphereGeo, materialB)
      nodeB.position.copy(pointB)
      group.add(nodeB)

      if (i % 2 === 0) {
        const distance = pointA.distanceTo(pointB)
        const rungGeo = new THREE.CylinderGeometry(0.05, 0.05, distance, 8)
        const rung = new THREE.Mesh(rungGeo, rungMaterial)
        const mid = pointA.clone().lerp(pointB, 0.5)
        rung.position.copy(mid)
        rung.lookAt(pointB)
        rung.rotateX(Math.PI / 2)
        group.add(rung)
      }
    }

    // connect strand spheres with thin tubes for a continuous backbone look
    const tubeMaterial = new THREE.MeshStandardMaterial({ color: 0x9678ff, roughness: 0.4 })
    function buildBackbone(points: THREE.Vector3[], material: THREE.Material) {
      const curve = new THREE.CatmullRomCurve3(points)
      const tubeGeo = new THREE.TubeGeometry(curve, 120, 0.06, 8, false)
      const tube = new THREE.Mesh(tubeGeo, material)
      group.add(tube)
    }
    buildBackbone(strandA, tubeMaterial)
    buildBackbone(strandB, tubeMaterial)

    group.rotation.z = 0.15

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.2
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.rotateSpeed = 0.6

    let animationFrameId: number
    function animate() {
      animationFrameId = requestAnimationFrame(animate)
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
      cancelAnimationFrame(animationFrameId)
      controls.dispose()
      renderer.dispose()
      sphereGeo.dispose()
      materialA.dispose()
      materialB.dispose()
      rungMaterial.dispose()
      tubeMaterial.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height }} className={className} />
}
