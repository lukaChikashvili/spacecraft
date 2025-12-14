import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { InstancedMesh } from 'three'; 
import { gsap } from 'gsap';


interface AsteroidInstance {
    matrix: THREE.Matrix4;
    initialZ: number;
}


const ASTEROID_COUNT: number = 200;
const FIELD_DEPTH: number = 1000;
const FIELD_WIDTH: number = 500;
const SPEED: number = 10; 
const FIELD_LENGTH = FIELD_DEPTH + 10; 

const Asteroids: React.FC = () => {
    
    const instancedMeshRef = useRef<InstancedMesh>(null);
    const tempObject = useMemo(() => new THREE.Object3D(), []);
    
 
    const animationProxy = useRef({ z: 0 });

    
    const { geometry, material } = useMemo(() => {
        const geo = new THREE.IcosahedronGeometry(3, 0);
        const mat = new THREE.MeshStandardMaterial({
            color: 'white', 
            flatShading: true
        });

        return { geometry: geo, material: mat };
    }, []); 
    
    const instanceData = useMemo<AsteroidInstance[]>(() => {
        const temp = new THREE.Object3D();
        const data: AsteroidInstance[] = [];

        for (let i = 0; i < ASTEROID_COUNT; i++) {
            
            temp.position.set(
                (Math.random() - 0.5) * FIELD_WIDTH,
                (Math.random() - 0.5) * FIELD_WIDTH,
                (Math.random() * FIELD_DEPTH) 
            );

            const scale = Math.random() * 2 + 0.5;
            temp.scale.set(scale, scale, scale);

            temp.rotation.set(
                Math.random() * 2 * Math.PI,
                Math.random() * 2 * Math.PI,
                Math.random() * 2 * Math.PI
            );

            temp.updateMatrix();
            data.push({ matrix: temp.matrix.clone(), initialZ: temp.position.z });
        }

        return data;
    }, []);

  
    useEffect(() => {
      
        const duration = FIELD_LENGTH / SPEED;

        gsap.to(animationProxy.current, {
            z: -FIELD_LENGTH, 
            duration: duration,
            repeat: -1, 
            ease: 'linear', 
            onRepeat: () => {
              
                animationProxy.current.z = 0; 
            }
        });

        return () => {
            gsap.killTweensOf(animationProxy.current);
        };
    }, []);

    
    useFrame(() => {
        const mesh = instancedMeshRef.current;
        if (!mesh) return;

        const temp = tempObject;
        const currentZ = animationProxy.current.z; 

        for (let i = 0; i < ASTEROID_COUNT; i++) {
            const instance = instanceData[i];

            instance.matrix.decompose(temp.position, temp.quaternion, temp.scale);

           
            temp.position.z = instance.initialZ + currentZ;
   

            temp.updateMatrix();
            mesh.setMatrixAt(i, temp.matrix);
        }

        mesh.instanceMatrix.needsUpdate = true;
    });

    return (
        
        <instancedMesh
            ref={instancedMeshRef}
            args={[geometry, material, ASTEROID_COUNT]} 
            castShadow
            receiveShadow
        />
    );
};

export default Asteroids;