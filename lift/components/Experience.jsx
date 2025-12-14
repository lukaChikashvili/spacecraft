import { Stars, useGLTF } from "@react-three/drei"
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from 'three'




const Experience = () => {


    const cockpit = useGLTF('./cockpit.glb');



   useEffect(() => {
          cockpit.scene.traverse((child) => {
            if((child ).isMesh) {
              if(child.name === "windows_glass_0") {
                const glassMaterial = new THREE.MeshPhysicalMaterial({
                  roughness: 0,
                  color: 0x223344,
                  metalness: 0.1,
                  transparent: true,
                  opacity: 0.2,
                  transmission: 0.8,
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
  <Stars radius={100} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />
       <primitive object={cockpit.scene} />
     </>
  )
}

export default Experience
