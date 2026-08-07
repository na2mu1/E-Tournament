'use client'

import React, { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'

// Simple aurora shader
const vertex = `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
}
`

const fragment = `
precision highp float;
varying vec2 vUv;
uniform float time;

float hash(float n){return fract(sin(n)*43758.5453123);}

void main(){
  float y = vUv.y;
  float a = 0.0;
  a += sin((vUv.x*6.0 + time*0.25) ) * 0.25;
  a += sin((vUv.x*3.0 - time*0.2)) * 0.15 * (1.0 - y);
  float glow = smoothstep(0.2, 0.9, 0.6 - abs(y - 0.5) + a*0.25);

  vec3 c1 = vec3(0.0, 0.85, 1.0);
  vec3 c2 = vec3(1.0, 0.23, 0.36);
  vec3 col = mix(c1, c2, vUv.x);
  gl_FragColor = vec4(col * glow, glow*0.8);
}
`

function Aurora({ time }:{time:number}){
  const ref = useRef<any>()
  useFrame(()=>{
    if(ref.current) ref.current.material.uniforms.time.value = time
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI/2,0,0]} position={[0,-8,-40]}>
      <planeGeometry args={[220, 60, 32, 1]} />
      <shaderMaterial transparent depthWrite={false} vertexShader={vertex} fragmentShader={fragment} uniforms={{time:{value:0}}} blending={2} />
    </mesh>
  )
}

function RefinedClouds(){
  const ref = useRef<any>()
  useFrame((s)=>{
    if(ref.current) ref.current.rotation.z += 0.0006
  })
  return (
    <group ref={ref} position={[0,2,-20]}>
      {[...Array(4)].map((_,i)=> (
        <mesh key={i} position={[i*12-18, Math.sin(i)*2, -i*6]} rotation={[0,0, i*0.1]}>
          <sphereGeometry args={[18 - i*2, 32, 32]} />
          <meshStandardMaterial color={'#0d1624'} transparent opacity={0.08 - i*0.01} />
        </mesh>
      ))}
    </group>
  )
}

function AircraftSilhouette(){
  const ref = useRef<any>()
  useFrame((s)=>{
    const t = s.clock.elapsedTime
    if(ref.current){
      ref.current.position.x = Math.sin(t*0.18)*28
      ref.current.position.y = 6 + Math.sin(t*0.4)*1.2
      ref.current.rotation.z = Math.sin(t*0.18)*0.12
    }
  })
  return (
    <group ref={ref} position={[0,8,-10]}>
      <mesh position={[0,0,0]}>
        <boxGeometry args={[8,0.25,1.6]} />
        <meshStandardMaterial color={'#00D9FF'} emissive={'#00D9FF'} emissiveIntensity={0.9} transparent opacity={0.95} />
      </mesh>
      <mesh position={[3.2,0,0]} rotation={[0,0.2,0]}>
        <coneGeometry args={[0.6,2,16]} />
        <meshStandardMaterial color={'#29F0FF'} emissive={'#29F0FF'} emissiveIntensity={0.7} transparent opacity={0.95} />
      </mesh>
    </group>
  )
}

function Particles({ count=800 }:{count?:number}){
  const ref:any = useRef()
  useFrame((s)=>{
    if(ref.current) ref.current.rotation.y += 0.00025
    if(ref.current) ref.current.material.size = 0.6 + Math.sin(s.clock.elapsedTime*0.9)*0.15
  })
  const positions = new Float32Array(count*3)
  for(let i=0;i<count;i++){
    const r = Math.random()*120
    positions[i*3+0] = (Math.random()-0.5)*120
    positions[i*3+1] = (Math.random()-0.4)*40
    positions[i*3+2] = (Math.random()-0.5)*120
  }
  return (
    <points ref={ref} rotation={[0,0,0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length/3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.6} color={'#29F0FF'} transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}

function CameraController(){
  const { camera, gl } = useThree()
  const mouse = useRef([0,0])
  useEffect(()=>{
    const handle = (e:MouseEvent)=>{
      mouse.current = [ (e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1 ]
    }
    window.addEventListener('mousemove', handle)
    return ()=> window.removeEventListener('mousemove', handle)
  },[])
  useFrame(()=>{
    camera.position.x += (mouse.current[0]*6 - camera.position.x) * 0.04
    camera.position.y += (mouse.current[1]*-3 - camera.position.y) * 0.04
    camera.lookAt(0,0,0)
  })
  return null
}

export default function ThreeScene(){
  const start = React.useRef(true)
  const tRef = React.useRef(0)
  useEffect(()=>{
    start.current = false
  },[])

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{position:[0,0,40], fov:50}} gl={{antialias:true, toneMappingExposure:1}}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10,20,10]} intensity={0.6} />
        <Suspense fallback={null}>
          <CameraController />
          <Aurora time={tRef.current} />
          <RefinedClouds />
          <AircraftSilhouette />
          <Particles count={900} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  )
}
