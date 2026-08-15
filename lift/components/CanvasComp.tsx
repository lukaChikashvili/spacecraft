"use client"
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
import Lighting from './Lighting'
import { OrbitControls } from '@react-three/drei'
import Header from './Header'
import { TransitionProvider } from './TransitionContext'

const CanvasComp = () => {
  return (
    <TransitionProvider>
      <Canvas
        shadows
        camera={{
          position: [0.01730093689642824, 0.051869603096769204, -0.6365422384981327],
          fov: 35,
        }}
      >
        <OrbitControls />
        <Lighting />
        <Experience />
      </Canvas>

      <div className='absolute top-0 left-0 w-full h-[80%]'>
        <Header />
      </div>
    </TransitionProvider>
  )
}

export default CanvasComp