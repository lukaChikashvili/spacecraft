import React from 'react'

const Lighting = () => {
  return (
    <>
    <ambientLight intensity={0.5} />

    <directionalLight
    castShadow
    position={[5, 10, 5]}
    intensity={1.2}
    shadow-mapSize-width={2048}
    shadow-mapSize-height={2048}
    shadow-bias={-0.0001}
    color = {'blue'}
  />

   <pointLight
    intensity={0.4}
    position={[0, 5, -5]}
  />
  </>
  )
}

export default Lighting
