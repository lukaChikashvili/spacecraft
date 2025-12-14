import { useGLTF } from "@react-three/drei"




const Experience = () => {


    const cockpit = useGLTF('./cockpit.glb');

 

  return (
     <>
       <primitive object={cockpit.scene} />
     </>
  )
}

export default Experience
