"use client"
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
import Lighting from './Lighting'
import { OrbitControls } from '@react-three/drei'



const CanvasComp = () => {
   
   
  return (
     <>
       
        <Canvas  shadows
      camera={{ position: [0.01730093689642824, 0.051869603096769204, 
        -0.6365422384981327], fov: 35 }}>
     <OrbitControls />
          <Lighting />
        
           <Experience />
        </Canvas>
        
      </>
  )
}

export default CanvasComp
