'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

function BeeModel() {
  const bee = useRef<THREE.Group>(null)
  const leftWing = useRef<THREE.Mesh>(null)
  const rightWing = useRef<THREE.Mesh>(null)
  const leftWingBack = useRef<THREE.Mesh>(null)
  const rightWingBack = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (bee.current) {
      // A lively figure-eight flight path, with gentle swoops and depth changes.
      const x = Math.sin(t * 0.82) * 0.56
      const y = Math.sin(t * 1.64) * 0.19 + Math.sin(t * 3.2) * 0.035
      const z = Math.sin(t * 0.82 + 1.1) * 0.22
      const movingRight = Math.cos(t * 0.82) >= 0
      const targetYaw = movingRight ? 0.12 : Math.PI - 0.12
      bee.current.position.set(x, y, z)
      bee.current.rotation.z = Math.cos(t * 0.82) * 0.22 + Math.sin(t * 1.64) * 0.07
      bee.current.rotation.x = Math.sin(t * 1.64 + 0.5) * 0.11
      bee.current.rotation.y = THREE.MathUtils.lerp(
        bee.current.rotation.y,
        targetYaw + Math.sin(t * 2.1) * 0.08,
        0.055,
      )
    }
    const flap = Math.sin(t * 34) * 0.62
    if (leftWing.current) leftWing.current.rotation.z = 0.48 + flap
    if (rightWing.current) rightWing.current.rotation.z = -0.48 - flap
    if (leftWingBack.current) leftWingBack.current.rotation.z = 0.82 + flap * 0.82
    if (rightWingBack.current) rightWingBack.current.rotation.z = -0.82 - flap * 0.82
  })

  const dark = '#171719'
  const gold = '#F4B52E'
  const wingMaterial = new THREE.MeshPhysicalMaterial({
    color: '#D9E8E9', transparent: true, opacity: 0.48,
    roughness: 0.18, metalness: 0.08, transmission: 0.28,
    thickness: 0.12, side: THREE.DoubleSide,
  })

  return (
    <group ref={bee} rotation={[0.08, 0, -0.06]} scale={0.9}>
      {/* abdomen and its warm golden bands */}
      <mesh position={[-0.52, -0.015, 0]} scale={[0.57, 0.31, 0.3]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color={dark} roughness={0.48} metalness={0.16} />
      </mesh>
      {[-0.78, -0.47, -0.16].map((x, i) => (
        <mesh key={x} position={[x, -0.012, 0]} scale={[0.095, 0.285 - i * 0.018, 0.277 - i * 0.014]}>
          <sphereGeometry args={[1, 24, 18]} />
          <meshStandardMaterial color={i === 1 ? '#D99219' : gold} roughness={0.38} metalness={0.24} />
        </mesh>
      ))}
      {/* thorax */}
      <mesh position={[0.03, 0.015, 0]} scale={[0.34, 0.32, 0.3]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#242326" roughness={0.72} />
      </mesh>
      <mesh position={[0.02, 0.19, 0]} scale={[0.22, 0.09, 0.22]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#D89B29" roughness={0.68} />
      </mesh>
      {/* head */}
      <mesh position={[0.48, 0.055, 0]} scale={[0.255, 0.245, 0.24]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#171719" roughness={0.38} metalness={0.18} />
      </mesh>
      <mesh position={[0.63, -0.045, 0.19]} scale={[0.065, 0.075, 0.035]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshPhysicalMaterial color="#08090B" roughness={0.08} metalness={0.32} clearcoat={1} />
      </mesh>
      <mesh position={[0.63, -0.045, -0.19]} scale={[0.065, 0.075, 0.035]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshPhysicalMaterial color="#08090B" roughness={0.08} metalness={0.32} clearcoat={1} />
      </mesh>
      {/* antennae */}
      {[0.13, -0.13].map((z, i) => (
        <group key={i} position={[0.42, 0.24, z]}>
          <mesh rotation={[0, 0, 0.55]} position={[0.055, 0.12, 0]}>
            <capsuleGeometry args={[0.012, 0.19, 4, 8]} />
            <meshStandardMaterial color="#171719" />
          </mesh>
          <mesh position={[0.11, 0.22, 0]} scale={0.035}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color={gold} metalness={0.3} />
          </mesh>
        </group>
      ))}
      {/* translucent fast-moving wings */}
      <mesh ref={leftWing} position={[-0.02, 0.29, 0.14]} rotation={[0.2, 0.12, 0.48]} material={wingMaterial} scale={[0.36, 0.12, 0.018]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      <mesh ref={rightWing} position={[-0.02, 0.29, -0.14]} rotation={[-0.2, -0.12, -0.48]} material={wingMaterial} scale={[1, 1, 1]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      <mesh ref={leftWingBack} position={[-0.27, 0.22, 0.12]} rotation={[0.25, 0.12, 0.82]} material={wingMaterial} scale={[0.27, 0.09, 0.014]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      <mesh ref={rightWingBack} position={[-0.27, 0.22, -0.12]} rotation={[-0.25, -0.12, -0.82]} material={wingMaterial} scale={[0.72, 0.72, 0.8]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      {/* fine legs */}
      {[-0.12, 0.12].map((z, i) => [-0.02, 0.18, 0.32].map((x, j) => (
        <mesh key={`${i}-${j}`} position={[x, -0.29 - (j === 1 ? 0.03 : 0), z]} rotation={[0, 0, j === 2 ? -0.45 : 0.35]}>
          <cylinderGeometry args={[0.012, 0.009, 0.22, 7]} />
          <meshStandardMaterial color="#252326" roughness={0.72} />
        </mesh>
      )))}
      {/* soft golden thorax highlight */}
      <pointLight position={[0.05, 0.3, 0.65]} color="#F7B83B" intensity={0.55} distance={2.4} />
    </group>
  )
}

export default function HoneybeeFlight() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-76px] z-20 h-[112px] w-[184px] -translate-x-1/2 bg-transparent sm:top-[-88px] sm:h-[128px] sm:w-[210px]"
      style={{ background: "transparent", border: "0", outline: "0", boxShadow: "none" }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.12, 3.7], fov: 34 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        style={{ background: "transparent", display: "block" }}
        onCreated={({ gl }) => gl.setClearColor('#000000', 0)}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[2, 3, 4]} intensity={2.1} color="#FFF1D0" />
        <directionalLight position={[-3, 1, -2]} intensity={1.2} color="#E99A2B" />
        <BeeModel />
      </Canvas>
    </div>
  )
}
