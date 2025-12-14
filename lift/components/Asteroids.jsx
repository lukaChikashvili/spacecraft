import React, { useRef } from 'react'
import * as THREE from 'three'

const Asteroids = () => {

    const asteroid_count = 500;
    const field_depth = 300;
    const field_width = 200;
    const speed = 50;

  const instancedMeshRef = useRef();

  const { geometry, material } = useMemo(() => {
     const geo = new THREE.IcosahedronGeometry(0.5, 0);
     const mat = new THREE.MeshStandardMaterial({
        color: "red",
        flatShading: true
     });

     return { geometry: geo, material: mat };
  }, []);

  const instanceData = useMemo(() => {
    const temp = new THREE.Object3D();
    const data = [];

    for(let i = 0; i < asteroid_count; i++) {
        temp.position.set(
            (Math.random()  - 0.5) * field_width,
            (Math.random()  - 0.5) * field_width,
            Math.random() * field_depth,
        );

        const scale = Math.random() * 2 + 0.5;

        temp.scale.set(scale, scale, scale);

        temp.rotation.set(
            Math.random() * 2 * Math.PI,
            Math.random() * 2 * Math.PI, 
            Math.random() * 2 * Math.PI);

        temp.updateMatrix();
        data.push({ matrix: temp.matrix.clone(), initialZ: temp.position.z });
    }

    return data;
  });

  useFrame((state, delta) => {
    if (!instancedMeshRef.current) return;

    const temp = new THREE.Object3D();

    for (let i = 0; i < asteroid_count; i++) {
        const instance = instanceData[i];
        
      
        instance.matrix.decompose(temp.position, temp.rotation, temp.scale);
        
      
        temp.position.z += speed * delta;

       
        if (temp.position.z > 5) {
            temp.position.z = instance.initialZ - field_depth;
        }

        
        temp.updateMatrix();
        instancedMeshRef.current.setMatrixAt(i, temp.matrix);
    }


    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
});


  return (
    <>
      <instancedMesh 
            ref={instancedMeshRef} 
            args={[geometry, material,asteroid_count]} 
            castShadow 
            receiveShadow
        />
       
    </>
  )
}

export default Asteroids
