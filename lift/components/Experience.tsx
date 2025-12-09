import { useGLTF, useTexture } from "@react-three/drei"
import { useEffect } from "react";

import * as THREE from 'three'


const Experience = () => {
   
    // elevator model
    const elevator = useGLTF('./elevator.glb');
    const wallTexture = useTexture('./texture.jpg');
    wallTexture.colorSpace = THREE.SRGBColorSpace;


    useEffect(() => {
        elevator.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (child.name === "Object_4") {
              child.material = new THREE.MeshStandardMaterial({
                map: wallTexture,
                roughness: 0,
                metalness: 30
              });
      
              child.material.needsUpdate = true;
            }
          }
        });
      }, [elevator, wallTexture]);

  
    


  return (
     <>
       <primitive object={elevator.scene} scale = {1} position = {[0, -0.3, 0.5]} />
     </>
  )
}

export default Experience
