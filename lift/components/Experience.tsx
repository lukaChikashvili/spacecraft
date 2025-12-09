import { Environment, useGLTF, useMatcapTexture, useTexture } from "@react-three/drei"
import { useEffect } from "react";

import * as THREE from 'three'
import gsap from 'gsap'
import { useThree } from "@react-three/fiber";


const Experience = () => {

    const [matcapTexture] = useMatcapTexture("C7C7D7_4C4E5A_818393_6C6C74", 256);
   
    // elevator model
    const elevator = useGLTF('./elevator.glb');
    const wallTexture = useTexture('./texture.jpg');
    wallTexture.colorSpace = THREE.SRGBColorSpace;


    useEffect(() => {
        elevator.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (child.name.includes("Object_4")) {
         
              child.material = new THREE.MeshMatcapMaterial({
                matcap: matcapTexture,
                flatShading: false,

                
              
              });

              
            }
          }
        });
      }, [elevator, matcapTexture]);

  
     


  return (
     <>
     <Environment preset="city"  />
       <primitive object={elevator.scene} scale = {0.8} position = {[0, 0.4, 0.5]} />
     </>
  )
}

export default Experience
