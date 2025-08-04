
import gsap from 'gsap';

import { useState,useEffect } from 'react';




export default function Nav() {

     const [state,setstate]=useState(0)
  // var tl=gsap.timeline()
 

    
  useEffect(() => {
   
   if(state)
   {
     
 var tl=gsap.timeline()
    tl.to(".full",{
      right:0,
      duration:0.6
    })
    tl.from(".full button",{
      x:100,
      duration:0.5,
      stagger:0.1,
      opacity:0
    })
    tl.from(".full i",{
      opacity:0
    })
    console.log("second part")
    
    
    
   }
   else{
     var tl=gsap.timeline()
    tl.to(".full",{
      right:-200,
      duration:0.8
    })
    
    
    
    
   }
   
    
  }, [state]);

  return (
<>

      
    <div className='w-[200px] h-[500px]   top-0 right-[-200px] z-1000 fixed backdrop-blur-md bg-[#050e37]/60 flex flex-col gap-5 justify-center px-8 overflow-hidden full'>
          <a href="#home" >
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Home</button>
                    </a>
                    <a href="#about">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >About</button>
                    </a>
                    <a href="#protfolio">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Protfolio</button>
                    </a>
                    <a href="#contact">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Contact</button>
                    </a>
        <div><i className="ri-close-large-line absolute top-10 right-8 bg-white rounded-[50%] px-[6px] py-[0.5px] font-bold text-[20px] cursor-pointer" onClick={()=>setstate(0)} ></i></div>

      </div>







    <nav className="fixed top-0 left-0 w-full h-[80px]  backdrop-blur-md bg-[#050e37]/60 text-white z-50 shadow-md">
      <div className="sm:flex sm:justify-end sm:items-center h-full px-6 sm:gap-6 hidden sm:block">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#protfolio" className="hover:underline">Portfolio</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </div>
       <div className=' sm:hidden   fixed top-5 right-8 sm:px-10 items-center'>
       <i className="ri-menu-2-line text-white text-2xl font-bold cursor-pointer" onClick={()=>setstate(1)}></i>
       </div>
    </nav>
    </>
  )
}