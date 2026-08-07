'use client'

import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

function Clouds(){
  const ref = React.useRef<any>()
  useFrame((state)=>{
    if(ref.current) ref.current.rotation.y += 0.0005
  })
  return (
    <mesh ref={ref} position={[0,0,-30]}>
      <sphereGeometry args={[40, 32, 32]} />
      <meshStandardMaterial color="#0b1220" transparent opacity={0.12} />
    </mesh>
  )
}

function Aircraft(){
  const ref = React.useRef<any>()
  useFrame((s, dt)=>{
    if(ref.current) ref.current.position.x = Math.sin(s.clock.elapsedTime*0.2)*18
    if(ref.current) ref.current.rotation.z = Math.sin(s.clock.elapsedTime*0.2)*0.2
  })
  return (
    <mesh ref={ref} position={[0,2,-10]}>
      <boxGeometry args={[6,0.2,1]} />
      <meshStandardMaterial color={'#00D9FF'} emissive={'#00D9FF'} emissiveIntensity={0.6} />
    </mesh>
  )
}

function Particles(){
  const points:any = React.useRef()
  useFrame((s)=>{
    if(points.current) points.current.rotation.y += 0.0003
  })
  const positions = new Float32Array(500*3)
  for(let i=0;i<500;i++){
    positions[i*3+0]=(Math.random()-0.5)*120
    positions[i*3+1]=(Math.random()-0.5)*40
    positions[i*3+2]=(Math.random()-0.5)*120
  }
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length/3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.5} color={'#29F0FF'} transparent opacity={0.9} />
    </points>
  )
}

export default function ThreeScene(){
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{position:[0,0,30], fov:50}}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5,10,5]} intensity={0.6} />
        <Suspense fallback={null}>
          <Clouds />
          <Aircraft />
          <Particles />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  )
}
