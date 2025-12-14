import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from 'three'
import gsap from 'gsap'

const Lighting = () => {
   
  const colors = ['#3B4953', 'orange', 'black', '#DE1A58'];

  const ambientLightRef = useRef(null);

  
  const colorTweenRef = useRef(new THREE.Color(colors[0]));
  
  
  const [colorIndex, setColorIndex] = useState(0);




  useEffect(() => {
     
      const intervalId = setInterval(() => {
      
          const nextIndex = (colorIndex + 1) % colors.length;
          const nextColor = colors[nextIndex];

          
          gsap.to(colorTweenRef.current, {
        
              r: new THREE.Color(nextColor).r,
              g: new THREE.Color(nextColor).g,
              b: new THREE.Color(nextColor).b,
              duration: 10.5,
              ease: "power1.inOut", 

              onComplete: () => {
                 
                  setColorIndex(nextIndex);
              }
          });
      }, 10000); 

      return () => clearInterval(intervalId);
  }, [colorIndex]); 

  
  useFrame(() => {
      if (ambientLightRef.current) {
         
          ambientLightRef.current.color.copy(colorTweenRef.current);
      }
  });

  return (
    <>
    <ambientLight ref={ambientLightRef} intensity={0.5}  />

    <directionalLight
    castShadow
    position={[5, 10, 5]}
    intensity={1.2}
    shadow-mapSize-width={2048}
    shadow-mapSize-height={2048}
    shadow-bias={-0.0001}
    
  />

   <pointLight
    intensity={0.4}
    position={[0, 5, -5]}
  />
  </>
  )
}

export default Lighting
