import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Hexagon from './Hexagon';

const Modal = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hexagons = gsap.utils.toArray<HTMLElement>('.hexagon-container');

      
      gsap.set(hexagons, {
        scale: 0.3,
        opacity: 0,
        rotation: -15,
        filter: 'blur(8px)',
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });


      tl.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power1.out' }
      );


      tl.to(
        hexagons,
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: 'blur(0px)',
          duration: 0.7,
          stagger: {
            each: 0.09,
            from: 'random', 
          },
        },
        '-=0.1'
      );


      tl.to(
        hexagons,
        {
          '--glow-strength': 1,
          duration: 0.4,
          stagger: { each: 0.09, from: 'random' },
        },
        '<0.15'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute w-[80%] h-[90%] mt-24 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
    >
      <div className="scan-sweep " />
      <Hexagon label="Home" className="ml-[460px] mt-[140px]" />
      <Hexagon label="About me" className="ml-[270px] -mt-[90px]" />
      <Hexagon label="Skills" className="ml-[270px] -mt-[690px]" />
      <Hexagon label="Projects" className="ml-[650px] -mt-[290px]" />
      <Hexagon label="Contact me" className="ml-[650px] mt-[115px]" />
    </div>
  );
};

export default Modal;