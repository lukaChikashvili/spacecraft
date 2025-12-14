import { Stars, useGLTF } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber";
import { TurborepoAccessTraceResult } from "next/dist/build/turborepo-access-trace";
import { useEffect, useRef } from "react";
import * as THREE from 'three'
import Asteroids from "./Asteroids";





const Experience = () => {


    const cockpit = useGLTF('./cockpit.glb');

  // moving simulation
  const starRef = useRef(null);

  useFrame((state, delta) => {
     if(starRef.current) {
      starRef.current.position.z += 0.5 * delta;
     }
  })
  


   useEffect(() => {
          cockpit.scene.traverse((child) => {
            if((child as THREE.Mesh).isMesh) {
              if(child.name === "windows_glass_0") {
                const glassMaterial = new THREE.MeshPhysicalMaterial({
                  roughness: 0.05,
                  metalness: 0.0,
                  color: new THREE.Color(0x556677),
                  transparent: true,
                  opacity: 0.2, 
                  transmission: 1.0, 
                  ior: 1.5, 
                  reflectivity: 1.0, 
                  depthWrite: false,
                });

                child.material = glassMaterial;

              }
              console.log(child.name)
            }
          })
   }, [cockpit])

  return (
     <>
    
  <Asteroids />
  <Stars ref = {starRef} radius={100} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />
       <primitive object={cockpit.scene} />

       
     </>
  )
}

export default Experience
