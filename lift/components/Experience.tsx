import { PerspectiveCamera, Stars, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import Asteroids from "./Asteroids";
import { applyDissolve, DissolveUniforms } from "./dissolveMaterial";
import { useTransition } from "./TransitionContext";

type ObjectWithMaterial = THREE.Mesh | THREE.Group | THREE.Object3D;

const FLIGHT_SPEED = 8;

const EARTH_START_Z = 800;
const EARTH_APPROACH_SPEED = 1;
const EARTH_MIN_Z = 100;
const EARTH_ROTATION_SPEED = 0.03;

const Experience = () => {
  const { scene } = useGLTF("./cockpit.glb");
  const { scene: earthScene } = useGLTF("./earth.glb");

  const starRef = useRef<THREE.Points>(null);
  const asteroidsRef = useRef<THREE.Group>(null);
  const shipRig = useRef<THREE.Group>(null);
  const earthGroup = useRef<THREE.Group>(null);
  const earthMesh = useRef<THREE.Object3D>(null);
  const revealedRef = useRef(false);
  const clock = useRef(0);

  const { warpSpeed, cameraFov } = useTransition();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useEffect(() => {
    if (!earthScene) return;
    const box = new THREE.Box3().setFromObject(earthScene);
    const size = box.getSize(new THREE.Vector3());
    console.log("Earth bounds:", { min: box.min, max: box.max, size });
  }, [earthScene]);

  useFrame((state, delta) => {
    // warpSpeed.current drives star streak speed — normal flight vs warp punch.
    // this replaces the old flat "0.5 * delta" — only one star update block now.
    if (starRef.current) {
      starRef.current.position.z += warpSpeed.current * delta;
      if (starRef.current.position.z > 50) {
        starRef.current.position.z = 0;
      }
    }

    // apply fov each frame — cheap, avoids needing a separate effect/ref sync
    if (cameraRef.current && cameraRef.current.fov !== cameraFov.current) {
      cameraRef.current.fov = cameraFov.current;
      cameraRef.current.updateProjectionMatrix();
    }

    if (!revealedRef.current) return;

    if (asteroidsRef.current) {
      asteroidsRef.current.position.z += FLIGHT_SPEED * delta;
    }

    if (earthGroup.current) {
      const currentZ = earthGroup.current.position.z;
      const distanceRemaining = currentZ - EARTH_MIN_Z;
      const acceleration = Math.max(0, distanceRemaining * 0.01);
      const speed = EARTH_APPROACH_SPEED + acceleration;
      const nextZ = currentZ - speed * delta;
      earthGroup.current.position.z = Math.max(nextZ, EARTH_MIN_Z);
    }

    if (earthMesh.current) {
      earthMesh.current.rotation.y += EARTH_ROTATION_SPEED * delta;
    }

    if (shipRig.current) {
      clock.current += delta;
      shipRig.current.rotation.z = Math.sin(clock.current * 0.4) * 0.015;
      shipRig.current.rotation.x = Math.sin(clock.current * 0.6) * 0.01;
      shipRig.current.position.y = Math.sin(clock.current * 0.5) * 0.02;
    }
  });

  useEffect(() => {
    if (!scene) return;

    const dissolveUniforms: DissolveUniforms[] = [];
    const glassMaterials: THREE.MeshPhysicalMaterial[] = [];

    scene.traverse((child: ObjectWithMaterial) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const meshChild = child as THREE.Mesh;
      if (!meshChild.material) return;

      if (meshChild.name === "windows_glass_0") {
        if (!Array.isArray(meshChild.material)) {
          const glassMaterial = new THREE.MeshPhysicalMaterial({
            roughness: 0.05,
            metalness: 0.0,
            color: new THREE.Color(0x556677),
            transparent: true,
            opacity: 0,
            transmission: 1.0,
            ior: 1.5,
            reflectivity: 1.0,
            depthWrite: false,
          });
          meshChild.material = glassMaterial;
          glassMaterials.push(glassMaterial);
        }
      } else {
        const mat = Array.isArray(meshChild.material)
          ? meshChild.material[0]
          : meshChild.material;
        const uniforms = applyDissolve(mat);
        dissolveUniforms.push(uniforms);
      }
    });

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      onComplete: () => {
        revealedRef.current = true;
      },
    });

    if (shipRig.current) {
      shipRig.current.position.z = 1.5;
      tl.to(shipRig.current.position, { z: 0, duration: 1.8, ease: "power3.out" }, 0);
    }

    dissolveUniforms.forEach((u, i) => {
      tl.to(u.uProgress, { value: 1, duration: 1.4, ease: "power1.inOut" }, 0.3 + i * 0.06);
    });

    glassMaterials.forEach((mat) => {
      tl.to(mat, { opacity: 0.2, duration: 0.8, ease: "power2.out" }, "-=0.6");
    });

    return () => {
      tl.kill();
    };
  }, [scene]);

  return (
    <>
      <directionalLight position={[300, 150, -400]} intensity={2.5} color={0xfff4e0} />
      <ambientLight intensity={0.3} />

      <group ref={shipRig}>
        <PerspectiveCamera
          ref={cameraRef}
          makeDefault
          position={[0, 0, -0.1]}
          rotation={[0, 3.15, 0]}
          fov={70}
          near={0.01}
          far={5000}
        />
        <primitive object={scene} position={[0, 0, 0]} />
      </group>

      <group ref={asteroidsRef}>
        <Asteroids />
      </group>

      <group ref={earthGroup} position={[300, 0, EARTH_START_Z]}>
        <primitive ref={earthMesh} object={earthScene} scale={100} />
      </group>

      <Stars ref={starRef} radius={200} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />
    </>
  );
};

export default Experience;