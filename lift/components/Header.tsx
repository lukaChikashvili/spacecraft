import { Menu } from 'lucide-react'
import React, { useState } from 'react'
import Modal from './Modal';

const Header = () => {
     
    const [isOpen, setIsOpen] = useState(false);


    const openModal = () => {
     setIsOpen(!isOpen);
    }
  return (
    <div className='relative w-full px-12 py-4  bg-transparent flex items-center justify-between'>
         <div>


         </div>

         <div>
            <button onClick = {openModal}><Menu color = "white" /> </button>
         </div>

         {isOpen && <Modal />}
    </div>
  )
}

export default Header