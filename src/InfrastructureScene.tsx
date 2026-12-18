import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function InfrastructureScene() {
  const mount = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = mount.current
    if (!element) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    element.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 12)
    const group = new THREE.Group()
    scene.add(group)
    const green = 0x00ff88
    scene.add(new THREE.HemisphereLight(0xb7ffe1, 0x124230, 2))
    const keyLight = new THREE.DirectionalLight(0xd4ffec, 3)
    keyLight.position.set(-3, 5, 5)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x17ffa4, 2.5)
    rimLight.position.set(4, 1, -4)
    scene.add(rimLight)

    const wire = new THREE.MeshBasicMaterial({ color: green, wireframe: true, transparent: true, opacity: 0.5 })
    const coreMaterial = new THREE.MeshStandardMaterial({ color: 0x168557, roughness: 0.34, metalness: 0.35, flatShading: true, emissive: 0x073322 })
    const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x86ffd0, transparent: true, opacity: 0.55 })
    const coreGeometry = new THREE.IcosahedronGeometry(1.5, 1)
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    core.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeometry, 8), edgeMaterial))
    group.add(core)

    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x124131, roughness: 0.6, metalness: 0.25 })
    const platform = new THREE.Group()
    platform.rotation.x = 0.24
    platform.rotation.y = Math.PI / 6
    platform.position.y = -1.85
    group.add(platform)
    for (let tier = 0; tier < 2; tier++) {
      const radius = 2 - tier * 0.27
      const geometry = new THREE.CylinderGeometry(radius, radius + 0.12, 0.16, 6)
      const layer = new THREE.Mesh(geometry, baseMaterial)
      layer.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial))
      layer.position.y = tier * 0.23
      platform.add(layer)
    }
    const points = [
      new THREE.Vector3(-3.1, 1.65, -0.5), new THREE.Vector3(3.05, 1.6, -0.5),
      new THREE.Vector3(-3.25, -1.5, 0), new THREE.Vector3(3.15, -1.5, 0),
      new THREE.Vector3(0, 2.65, -1),
    ]
    const lineMaterial = new THREE.LineBasicMaterial({ color: green, transparent: true, opacity: 0.25 })
    const nodeGeometry = new THREE.OctahedronGeometry(0.32, 0)
    const packetGeometry = new THREE.SphereGeometry(0.045, 6, 6)
    const packetMaterial = new THREE.MeshBasicMaterial({ color: 0x9affcb })
    const packets: THREE.Mesh[] = []
    points.forEach((point) => {
      const node = new THREE.Mesh(nodeGeometry, wire)
      node.position.copy(point)
      group.add(node)
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), point]), lineMaterial))
      const packet = new THREE.Mesh(packetGeometry, packetMaterial)
      group.add(packet)
      packets.push(packet)
    })
    const orbit = new THREE.Group()
    orbit.rotation.set(1.19, -0.46, 0)
    orbit.position.y = 0.4
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.011, 4, 64), lineMaterial)
    const satellite = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), packetMaterial)
    orbit.add(ring, satellite)
    group.add(orbit)
    const starPositions = new Float32Array(150 * 3)
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 11
      starPositions[i + 1] = (Math.random() - 0.5) * 8
      starPositions[i + 2] = (Math.random() - 0.5) * 5 - 2
    }
    const starsGeometry = new THREE.BufferGeometry()
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starsMaterial = new THREE.PointsMaterial({ color: green, size: 0.025, transparent: true, opacity: 0.45 })
    group.add(new THREE.Points(starsGeometry, starsMaterial))

    const resize = () => {
      const { clientWidth, clientHeight } = element
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight)
      camera.aspect = clientWidth / clientHeight
      camera.position.z = Math.max(12, 10 / camera.aspect)
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    const mouse = { x: 0, y: 0 }
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.3
      mouse.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3
    }
    element.addEventListener('pointermove', onMove)
    let frame = 0
    const start = performance.now()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const time = (performance.now() - start) / 1000
      core.rotation.y = time * 0.35
      core.rotation.x = 0.18 + Math.sin(time * 0.75) * 0.15
      core.position.y = 0.46 + Math.sin(time * 1.6) * 0.16
      satellite.position.set(Math.cos(time * 0.95) * 2.2, Math.sin(time * 0.95) * 2.2, 0)
      group.rotation.y += (mouse.x - group.rotation.y) * 0.025
      group.rotation.x += (-mouse.y - group.rotation.x) * 0.025
      packets.forEach((packet, index) => packet.position.copy(points[index]).multiplyScalar((time * 0.18 + index / points.length) % 1))
      renderer.render(scene, camera)
    }
    animate()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      element.removeEventListener('pointermove', onMove)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) object.geometry.dispose()
      })
      for (const material of [wire, coreMaterial, edgeMaterial, baseMaterial, lineMaterial, packetMaterial, starsMaterial]) material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mount} className="scene-canvas" aria-hidden="true" />
}
