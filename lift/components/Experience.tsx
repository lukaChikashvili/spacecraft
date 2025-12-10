import { Environment, useGLTF, useMatcapTexture, useTexture } from "@react-three/drei"
import { useEffect, useRef } from "react";

import * as THREE from 'three'
import gsap from 'gsap'
import { useThree } from "@react-three/fiber";


const Experience = () => {

    const { camera } = useThree();
    console.log(camera.position)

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

      const elevatorRef = useRef<THREE.Group>(null);

      // Door refs
      const leftDoorRef = useRef<THREE.Mesh>(null);
      const rightDoorRef = useRef<THREE.Mesh>(null);


      const openDoors = () => {
        if (leftDoorRef.current && rightDoorRef.current) {
          gsap.to(leftDoorRef.current.position, { x: leftDoorRef.current.position.x - 0.45, duration: 1.5, ease: "power2.inOut" })
          gsap.to(rightDoorRef.current.position, { x: rightDoorRef.current.position.x + 0.45, duration: 1.5, ease: "power2.inOut" })
        }
      }
    
      const closeDoors = () => {
        if (leftDoorRef.current && rightDoorRef.current) {
          gsap.to(leftDoorRef.current.position, { x: leftDoorRef.current.position.x + 0.347, duration: 1.5, ease: "power2.inOut" })
          gsap.to(rightDoorRef.current.position, { x: rightDoorRef.current.position.x - 0.347, duration: 1.5, ease: "power2.inOut" })
        }
      }

      useEffect(() => {
        const openTimeout = setTimeout(openDoors, 2000)
        const closeTimeout = setTimeout(closeDoors, 6000)
        return () => {
          clearTimeout(openTimeout)
          clearTimeout(closeTimeout)
        }
      }, [])
    


  return (
     <>
     <Environment preset="city"  />
     
     <group ref={elevatorRef}>
    
        <primitive object={elevator.scene} scale={0.8} position={[0, 0.2, -1.2]} />

      
        <mesh ref={leftDoorRef} position={[-0.225, 0.5, -0.3]}>
          <boxGeometry args={[0.65, 4, 0.05]} />
          <meshMatcapMaterial matcap={matcapTexture} flatShading={false} />
        </mesh>

    
        <mesh ref={rightDoorRef} position={[0.225, 0.5, -0.3]}>
          <boxGeometry args={[0.65, 4, 0.05]} />
          <meshMatcapMaterial matcap={matcapTexture} flatShading={false} />
        </mesh>
      </group>

     </>
  )
}

export default Experience
