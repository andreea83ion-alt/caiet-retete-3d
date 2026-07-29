import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  OrbitControls,
  Scroll,
  ScrollControls,
  useGLTF,
  useScroll,
} from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'
import { MathUtils } from 'three'
import type { Group } from 'three'
import './App.css'

function Can() {
  const canRef = useRef<Group>(null)
  const { scene } = useGLTF('/models/andreea_can.glb')
  const scroll = useScroll()

  useFrame((state, delta) => {
    if (!canRef.current) return

    const progress = scroll.offset

    const targetX =
      progress < 0.33
        ? progress * 1.8
        : progress < 0.66
          ? 0.6 - (progress - 0.33) * 3.6
          : -0.6 + (progress - 0.66) * 1.8

    const targetRotationX = -0.08 + progress * 0.5
    const targetRotationZ = Math.sin(progress * Math.PI * 3) * 0.18

    canRef.current.position.x = MathUtils.damp(
      canRef.current.position.x,
      targetX,
      4,
      delta,
    )

    canRef.current.position.y =
      -0.25 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05

    canRef.current.rotation.x = MathUtils.damp(
      canRef.current.rotation.x,
      targetRotationX,
      4,
      delta,
    )

    canRef.current.rotation.y += delta * 0.18

    canRef.current.rotation.z = MathUtils.damp(
      canRef.current.rotation.z,
      targetRotationZ,
      4,
      delta,
    )
  })

  return (
    <group ref={canRef} scale={0.55}>
      <primitive object={scene} />
    </group>
  )
}

function Blueberry({
  position,
  scale = 1,
}: {
  position: [number, number, number]
  scale?: number
}) {
  return (
    <Float
      speed={1.2}
      rotationIntensity={0.35}
      floatIntensity={0.45}
    >
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial
          color="#35236e"
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>
    </Float>
  )
}

function Egg() {
  return (
    <Float
      speed={1}
      rotationIntensity={0.28}
      floatIntensity={0.5}
    >
      <mesh
        position={[-1.3, 0.5, -1.3]}
        scale={[0.38, 0.52, 0.38]}
      >
        <sphereGeometry args={[0.55, 48, 48]} />
        <meshStandardMaterial
          color="#D6B06A"
          roughness={0.38} 
          metalness={0.02}
        />
      </mesh>
    </Float>
  )
}

function Bowl() {
  return (
    <Float
      speed={0.85}
      rotationIntensity={0.4}
      floatIntensity={0.35}
    >
      <group position={[3.3, -1.6, -1.5]} scale={0.65}>
        <mesh rotation={[Math.PI, 0.3, 0.4]}>
          <sphereGeometry
            args={[0.8, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial
            color="#e8e2f7"
            roughness={0.3}
            metalness={0.08}
            side={2}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Spoon() {
  return (
    <Float
      speed={0.9}
      rotationIntensity={0.32}
      floatIntensity={0.4}
    >
      <group
        position={[3.2, 1.8, -1.2]}
        rotation={[0.5, -0.6, -0.8]}
        scale={0.7}
      >
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 1.25, 24]} />
          <meshStandardMaterial
            color="#d8d8de"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        <mesh position={[0, 0.18, 0]} scale={[0.42, 0.58, 0.14]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            color="#d8d8de"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>
    </Float>
  )
}

function FloatingFoods() {
  const foodsRef = useRef<Group>(null)
  const scroll = useScroll()

  useFrame((_, delta) => {
    if (!foodsRef.current) return

    // Secțiunea 1 „Mic dejun” ocupă al doilea sfert al paginii:
    // 0.00–0.25 = pagina de început
    // 0.25–0.50 = Mic dejun
    const visible = scroll.curve(0.25, 0.25)

    const targetScale = visible

    foodsRef.current.scale.setScalar(
      MathUtils.damp(
        foodsRef.current.scale.x,
        targetScale,
        6,
        delta,
      ),
    )

    foodsRef.current.position.z = MathUtils.damp(
      foodsRef.current.position.z,
      visible > 0.02 ? -1.5 : -5,
      5,
      delta,
    )
  })

  return (
    <group
      ref={foodsRef}
      position={[0, 0, -1.5]}
      scale={0}
    >
      <Blueberry position={[-2.7, 1.3, -0.8]} scale={0.45} />
      <Blueberry position={[2.9, 0.8, -0.5]} scale={0.38} />
      <Blueberry position={[-1.8, -1.5, 0.3]} scale={0.32} />
      <Blueberry position={[1.6, -1.7, -1]} scale={0.28} />

      <Egg />
      <Bowl />
      <Spoon />
    </group>
  )
}

function PageContent() {
  return (
    <Scroll html>
      <section className="content-section hero-section">
        <div className="section-copy centered">
          <p className="eyebrow">CAIET DE REȚETE • ANDREEA</p>
          <h1>Prima noastră doză 3D</h1>
          <p className="scroll-hint">Derulează pentru a continua</p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-copy left">
          <p className="eyebrow">01 • MIC DEJUN</p>
          <h2>Ingrediente care plutesc în jurul rețetelor</h2>
          <p>
            Afine, ouă, boluri și ustensile transformă fiecare secțiune
            într-o mică scenă culinară.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-copy right">
          <p className="eyebrow">02 • REȚETE</p>
          <h2>Fiecare scroll schimbă povestea</h2>
          <p>
            Mai târziu vom schimba și alimentele în funcție de categoria
            rețetei.
          </p>
        </div>
      </section>

      <section className="content-section final-section">
        <div className="section-copy centered">
          <p className="eyebrow">03 • CAIETUL ANDREEI</p>
          <h2>Un univers 3D pentru rețetele tale</h2>
        </div>
      </section>
    </Scroll>
  )
}
function ResponsiveOrbitControls() {
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: coarse)')

    const updateDeviceType = () => {
      setIsTouchDevice(mediaQuery.matches)
    }

    updateDeviceType()

    mediaQuery.addEventListener('change', updateDeviceType)

    return () => {
      mediaQuery.removeEventListener('change', updateDeviceType)
    }
  }, [])

  if (isTouchDevice) return null

  return (
    <OrbitControls
      makeDefault
      enablePan={false}
      enableZoom={false}
      rotateSpeed={0.6}
    />
  )
}
function App() {
  return (
    <main className="scene">
      <Canvas 
      camera={{ position: [0, 0, 7], fov: 42 }}
      style={{ touchAction: 'pan-y' }} >
        <ambientLight intensity={1.6} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={4}
        />

        <directionalLight
          position={[-4, 1, 3]}
          intensity={2}
        />

        <pointLight
          position={[0, 1.5, -3]}
          color="#8b3dff"
          intensity={18}
        />

        <pointLight
          position={[3, 2, 4]}
          intensity={8}
        />

        <ScrollControls
          pages={4}
          damping={0.18}
        >
          <Can />

          <FloatingFoods />

          <ResponsiveOrbitControls />

          <PageContent />
        </ScrollControls>
      </Canvas>
    </main>
  )
}

useGLTF.preload('/models/andreea_can.glb')

export default App