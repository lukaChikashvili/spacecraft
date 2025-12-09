"use client"
import { Canvas } from '@react-three/fiber'


const CanvasComp = () => {
  return (
     <>
        <Canvas>
            <mesh>
                <boxGeometry />
            </mesh>
        </Canvas>
      </>
  )
}

export default CanvasComp
