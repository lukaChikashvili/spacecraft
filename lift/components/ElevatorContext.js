import React, { createContext, useContext, useState, useCallback } from 'react';


const ElevatorContext = createContext();


const FLOOR_MAP = {
  HOME: 0,        
  ABOUT: 5,       
  CONTACT: 10,   
};

export const ElevatorProvider = ({ children }) => {
  const [currentFloor, setCurrentFloor] = useState('HOME');
  const [targetFloor, setTargetFloor] = useState(null);


  const goToFloor = useCallback((floorName) => {
    if (floorName === currentFloor) return; 

    console.log(`Elevator initiated: Moving from ${currentFloor} to ${floorName}`);
    setTargetFloor(floorName);
  
    setTimeout(() => {
        setCurrentFloor(floorName);
        setTargetFloor(null);
        console.log(`Elevator arrived at: ${floorName}`);
        
    }, 3000);

  }, [currentFloor]);

  return (
    <ElevatorContext.Provider value={{ currentFloor, targetFloor, goToFloor, FLOOR_MAP }}>
      {children}
    </ElevatorContext.Provider>
  );
};


export const useElevator = () => useContext(ElevatorContext);