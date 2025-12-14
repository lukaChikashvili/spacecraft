"use client"
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
import Lighting from './Lighting'
import { OrbitControls } from '@react-three/drei'



const CanvasComp = () => {
   
   
  return (
     <>
       
        <Canvas  shadows
      camera={{ position: [-0.046, 1.691, -2.075], fov: 35 }}>
      <OrbitControls makeDefault target={[0, 0.5, 0]} />
          <Lighting />
           <Experience />
        </Canvas>
        
      </>
  )
}

export default CanvasComp
