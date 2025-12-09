"use client"
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
import { OrbitControls } from '@react-three/drei'
import Lighting from './Lighting'




const CanvasComp = () => {
    

  return (
     <>
        <Canvas  shadows
      camera={{ position: [0, 1.5, 2], fov: 35 }}>
       
          <Lighting />
           <Experience />
        </Canvas>
      </>
  )
}

export default CanvasComp
